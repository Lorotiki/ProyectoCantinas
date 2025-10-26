package usuario

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Buscar todos los usuarios
func ListarUsers() ([]models.User, error) {
	var users []models.User
	result := data.DB.Find(&users)
	return users, result.Error
}

// Crear un usuario
func CrearUsers(user *models.User) error {
	result := data.DB.Create(user)
	return result.Error
}

// Modificar un usuario
func ModificarUsers(id uint, updated models.User) error {
	var user models.User
	if err := data.DB.Find(&user, id).Error; err != nil {
		return err
	}

	user.Nombre = updated.Nombre
	user.Email = updated.Email
	return data.DB.Save(&user).Error
}

// Elimino un usario
func EliminarUsers(id uint) error {
	return data.DB.Delete(&models.User{}, id).Error
}
