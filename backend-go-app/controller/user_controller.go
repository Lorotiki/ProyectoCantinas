package controller

import (
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/service"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GetUsers godoc
// @Summary Lista todos los usuarios
// @Description Obtiene todos los usuarios registrados
// @Tags users
// @Produce json
// @Success 200 {array} models.User
// @Failure 500 {object} gin.H
// @Router /users [get]
func GetUsers(context *gin.Context) {
	//Realizo la peticion al service
	users, err := service.FetchUser()
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener usuarios"})
		return
	}
	//Informo ejecucion correcta
	context.JSON(http.StatusOK, users)
}

// CreateUser godoc
// @Summary Crea un nuevo usuario
// @Description Registra un usuario con nombre y email
// @Tags users
// @Accept json
// @Produce json
// @Param user body models.User true "Datos del usuario"
// @Success 201 {object} models.User
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /users [post]
func CreateUser(context *gin.Context) {
	var user models.User
	//Leo JSON y valido datos ingresados
	if err := context.ShouldBindJSON(&user); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	//Solicito la creacion del usuario
	if err := service.AddUser(&user); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear el usuario"})
		return
	}
	context.JSON(http.StatusCreated, gin.H{"message": "Artículo creado correctamente", "data": user})
}

// UpdateUser godoc
// @Summary Actualiza un usuario existente
// @Description Modifica el nombre y email de un usuario por su ID
// @Tags users
// @Accept json
// @Produce json
// @Param id path int true "ID del usuario"
// @Param user body models.User true "Datos actualizados del usuario"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /users/{id} [put]
func UpdateUser(context *gin.Context) {
	var update models.User
	//Leo el JSON y valido datos ingresados
	if err := context.ShouldBindJSON(&update); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	//Busco la consistencia del id que deseo modificar
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := service.ModifyUser(id, update); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al actualizar el usuario"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Usuario actializado", "data": update})
}

// DeleteUser godoc
// @Summary Elimina un usuario
// @Description Borra un usuario por su ID
// @Tags users
// @Produce json
// @Param id path int true "ID del usuario"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /users/{id} [delete]
func DeleteUser(context *gin.Context) {
	//valido consistencia del ID
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := service.RemoveUser(id); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar el usuario"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Usuario eliminado"})
}
