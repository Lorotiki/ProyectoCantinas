package empleado

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

func ListarEmpleado(nombre string) ([]models.Empleado, error) {
	var empleado []models.Empleado
	query := data.DB.Model(&models.Empleado{})
	//Cargo condiciones de busqueda
	if nombre != "" {
		query = query.Where("nombre = ?", nombre+"%")
	}
	query = query.Order("nombre ASC")
	result := query.Find(&empleado)
	return empleado, result.Error
}

func CrearEmpleado(empleado *models.Empleado) error {
	return data.DB.Create(empleado).Error
}

func ModificarEmpleado(id uint, updated models.Empleado) error {
	var empleado models.Empleado

	if err := data.DB.Find(&empleado, id).Error; err != nil {
		return err
	}

	empleado.ID = updated.ID
	empleado.Nombre = updated.Nombre

	return data.DB.Save(&empleado).Error
}

func EliminarEmpleado(id uint) error {
	return data.DB.Delete(&models.Empleado{}, id).Error
}
