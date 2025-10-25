package controller

import (
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/service"
	"github.com/gin-gonic/gin"
)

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

	context.JSON(http.StatusCreated, user)
}
