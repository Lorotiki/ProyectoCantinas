package empleado

import (
	"strings"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

func FetchEmpleado(nombre string) ([]models.Empleado, error) {
	nombre = strings.ToUpper(nombre)
	return ListarEmpleado(nombre)
}

func AddEmpleado(insert *models.Empleado) error {
	return CrearEmpleado(insert)
}

func ModifyEmpleado(id uint, update models.Empleado) error {
	return ModificarEmpleado(id, update)
}

func RemoveEmpleado(id uint) error {
	return EliminarEmpleado(id)
}
