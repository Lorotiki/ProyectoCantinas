package usuario

import (
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de Usuarios
func FetchUser() ([]models.User, error) {
	return ListarUsers()
}

// Peticion de agregado
func AddUser(user *models.User) error {
	return CrearUsers(user)
}

// Peticion de modificacion
func ModifyUser(id uint, update models.User) error {
	return ModificarUsers(id, update)
}

// Peticion de remocion
func RemoveUser(id uint) error {
	return EliminarUsers(id)
}
