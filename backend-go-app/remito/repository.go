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
	return remitos, err
}

func CrearRemito(head *models.RemitoHead) error {
	return data.DB.Transaction(func(tx *gorm.DB) error {
		var total float64
		//Calculo Total
		for i := range head.Items {
			subTotal := float64(head.Items[i].Cantidad) * head.Items[i].Precio
			total += subTotal
		}
		head.Total = total

		if err := tx.Create(head).Error; err != nil {
			return err
		}
		for i := range head.Items {
			head.Items[i].RemitoID = head.ID
		}
		for len(head.Items) > 0 {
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
		actual.EmpleadoID = update.CantinaID
		actual.CantinaID = update.CantinaID

		if !update.Fecha.IsZero() {
			actual.Fecha = update.Fecha
		}

		if err := tx.Where("remito_id = ?", actual.ID).Delete(&models.RemitoItem{}).Error; err != nil {
			return err
		}

		var total float64
		for i := range actual.Items {
			subTotal := float64(actual.Items[i].Cantidad) * actual.Items[i].Precio
			total += subTotal
		}
		actual.Total = total

		if err := tx.Save(&actual).Error; err != nil {
			return err
		}

		if len(actual.Items) > 0 {
			if err := tx.Create(&actual.Items).Error; err != nil {
				return err
			}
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
