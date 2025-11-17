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
		// Sanitizar items: quitar filas vacías, aplicar fallback de precio y limpiar puntero Articulo
		var validItems []models.ItemRemito
		var total float64
		for i := range head.Items {
			it := head.Items[i]
			// Ignorar filas completamente vacías
			if it.ArticuloID == 0 && it.Cantidad == 0 && it.Precio == 0 {
				continue
			}
			precio := it.Precio
			if it.Articulo != nil && precio == 0 && it.Articulo.Precio > 0 {
				precio = it.Articulo.Precio
			}
			it.Precio = precio // Persistir precio final
			it.Articulo = nil  // Evitar que GORM intente crear/actualizar la asociación completa
			subTotal := float64(it.Cantidad) * precio
			total += subTotal
			validItems = append(validItems, it)
		}
		head.Items = validItems
		head.Total = total

		if err := tx.Create(head).Error; err != nil {
			return err
		}
		// Resetear IDs y asignar RemitoID a cada item
		for i := range head.Items {
			head.Items[i].ID = 0 // Forzar nuevo ID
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
		actual.EmpleadoID = update.EmpleadoID
		actual.CantinaID = update.CantinaID
		if !update.Fecha.IsZero() {
			actual.Fecha = update.Fecha
		}

		// Construir lista saneada de items nuevos
		var validItems []models.ItemRemito
		var total float64
		for i := range update.Items {
			it := update.Items[i]
			if it.ArticuloID == 0 && it.Cantidad == 0 && it.Precio == 0 {
				continue
			}
			precio := it.Precio
			if precio == 0 && it.Articulo != nil && it.Articulo.Precio > 0 {
				precio = it.Articulo.Precio
			}
			it.Precio = precio
			it.Articulo = nil
			subTotal := float64(it.Cantidad) * precio
			total += subTotal
			validItems = append(validItems, it)
		}
		actual.Total = total

		// Borrar items existentes y crear los nuevos
		if err := tx.Where("remito_id = ?", actual.ID).Delete(&models.ItemRemito{}).Error; err != nil {
			return err
		}
		for i := range validItems {
			validItems[i].ID = 0 // Forzar nuevo ID
			validItems[i].RemitoID = actual.ID
		}
		if len(validItems) > 0 {
			if err := tx.Create(&validItems).Error; err != nil {
				return err
			}
		}
		actual.Items = validItems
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
