package service

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de Usuarios
func FetchUser() ([]models.User, error) {
	return data.GetAllUsers()
}

// Peticion de agregado
func AddUser(user *models.User) error {
	return data.CreateUser(user)
}

// Peticion de modificacion
func ModifyUser(id uint, update models.User) error {
	return data.UpdateUser(id, update)
}

// Peticion de remocion
func RemoveUser(id uint) error {
	return data.DeleteUser(id)
}
