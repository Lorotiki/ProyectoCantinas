package service

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de Usuarios
func FetchUser() ([]models.User, error) {
	return data.GetAllUsers()
}

func AddUser(user *models.User) error {
	return data.CreateUser(user)
}
