package cantinas

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

func ListarCantinas(nombre string) ([]models.Cantina, error) {
	var cantinas []models.Cantina
	query := data.DB.Model(&models.Cantina{})
	if nombre != "" {
		query = query.Where("nombre = ?", nombre+"%")
	}
	query = query.Order("nomre ASC")
	result := query.Find(&cantinas)
	return cantinas, result.Error
}

func CrearCantina(cantina *models.Cantina) error {
	return data.DB.Create(cantina).Error
}

func ModificarCantina(id uint, updated *models.Cantina) error {
	var cantina models.Cantina

	if err := data.DB.Find(&cantina, id).Error; err != nil {
		return err
	}

	cantina.Nombre = updated.Nombre
	return data.DB.Save(&cantina).Error
}

func EliminarCantina(id uint) error {
	return data.DB.Delete(&models.Cantina{}, id).Error
}
