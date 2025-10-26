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

// Modificar un usuario
func UpdateUser(id uint, updated models.User) error {
	var user models.User
	if err := DB.Find(&user, id).Error; err != nil {
		return err
	}

	user.Nombre = updated.Nombre
	user.Email = updated.Email
	return DB.Save(&user).Error
}

// Elimino un usario
func DeleteUser(id uint) error {
	return DB.Delete(&models.User{}, id).Error
}
