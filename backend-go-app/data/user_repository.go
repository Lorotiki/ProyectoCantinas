package data

import "github.com/Lorotiki/ProyectoCantinas.git/models"

// Buscar todos los usuarios
func GetAllUsers() ([]models.User, error) {
	var users []models.User
	result := DB.Find(&users)
	return users, result.Error
}

// Crear un usuario
func CreateUser(user *models.User) error {
	result := DB.Create(user)
	return result.Error
}
