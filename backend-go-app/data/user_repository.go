package data

import "github.com/Lorotiki/ProyectoCantinas.git/models"

// Buscar todos los usuarios
func getAllUsers() ([]models.User, error) {
	var users []models.User
	result := DB.Find(&users)
	return users, result.Error
}

// Crear un usuario
func createUser(user *models.User) error {
	result := DB.Create(user)
	return result.Error
}
