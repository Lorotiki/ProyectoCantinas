package remito

import (
	"errors"

	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"gorm.io/gorm"
)

func ListarRemitos() ([]models.RemitoHead, error) {
	var remitos []models.RemitoHead
	err := data.DB.
		Preload("Empleado").
		Preload("Cantina").
		Preload("Items").
		Preload("Items.Articulo").
		Order("fecha DESC").
		Find(&remitos).Error
	if err != nil {
		return remitos, err
	}
	// Calcular SubTotal en memoria (no persistido)
	for i := range remitos {
		for j := range remitos[i].Items {
			remitos[i].Items[j].SubTotal = float64(remitos[i].Items[j].Cantidad) * remitos[i].Items[j].Precio
		}
	}
	return remitos, nil
}

func CrearRemito(head *models.RemitoHead) error {
	return data.DB.Transaction(func(tx *gorm.DB) error {
		var total float64
		//Calculo Total
		for i := range head.Items {
			precio := head.Items[i].Precio
			// Si precio viene en 0 y el artículo existe, tomar precio del artículo
			if precio == 0 && head.Items[i].Articulo != nil && head.Items[i].Articulo.Precio > 0 {
				precio = head.Items[i].Articulo.Precio
			}
			subTotal := float64(head.Items[i].Cantidad) * precio
			total += subTotal
		}
		head.Total = total

		if err := tx.Create(head).Error; err != nil {
			return err
		}
		for i := range head.Items {
			head.Items[i].RemitoID = head.ID
		}
		if len(head.Items) > 0 {
			if err := tx.Create(&head.Items).Error; err != nil {
				return err
			}
		}

		return nil
	})
}

func ModificarRemito(id uint, update models.RemitoHead) error {
	return data.DB.Transaction(func(tx *gorm.DB) error {
		var actual models.RemitoHead
		if err := tx.Preload("Items").First(&actual, id).Error; err != nil {
			if errors.Is(err, gorm.ErrRecordNotFound) {
				return err
			}
			return err
		}
		// Corregir asignación de EmpleadoID
		actual.EmpleadoID = update.EmpleadoID
		actual.CantinaID = update.CantinaID

		if !update.Fecha.IsZero() {
			actual.Fecha = update.Fecha
		}

		if err := tx.Where("remito_id = ?", actual.ID).Delete(&models.ItemRemito{}).Error; err != nil {
			return err
		}

		var total float64
		for i := range update.Items {
			precio := update.Items[i].Precio
			if precio == 0 && update.Items[i].Articulo != nil && update.Items[i].Articulo.Precio > 0 {
				precio = update.Items[i].Articulo.Precio
			}
			subTotal := float64(update.Items[i].Cantidad) * precio
			total += subTotal
		}
		actual.Total = total

		// Reemplazar items: borrar existentes y crear nuevos
		if err := tx.Where("remito_id = ?", actual.ID).Delete(&models.ItemRemito{}).Error; err != nil {
			return err
		}
		for i := range update.Items {
			update.Items[i].RemitoID = actual.ID
		}
		if len(update.Items) > 0 {
			if err := tx.Create(&update.Items).Error; err != nil {
				return err
			}
		}
		actual.Items = update.Items
		if err := tx.Save(&actual).Error; err != nil {
			return err
		}
		return nil
	})
}

func EliminarRemito(id uint) error {
	return data.DB.Transaction(func(tx *gorm.DB) error {
		if err := tx.Delete(&models.RemitoHead{}, id).Error; err != nil {
			return err
		}
		return nil
	})
}

func ObtenerRemitoPorID(id uint) (*models.RemitoHead, error) {
	var r models.RemitoHead
	err := data.DB.
		Preload("Empleado").
		Preload("Cantina").
		Preload("Items").
		Preload("Items.Articulo").
		First(&r, id).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("remito no encontrado")
	}
	if err != nil {
		return nil, err
	}
	for i := range r.Items {
		r.Items[i].SubTotal = float64(r.Items[i].Cantidad) * r.Items[i].Precio
	}
	return &r, nil
}
