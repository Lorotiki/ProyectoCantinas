package service

import (
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de Usuarios
func FetchUser() ([]models.User, error) {
	return data.getAllUsers()
}

func AddUser(user *models.User) error {
	return data.createUser(user)
}
