package cantinas

import (
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GetCantinas godoc
// @Summary Listar cantinas con filtros opcionales
// @Description Devuelve todos los cantinas, con opción de filtrar por nombre parcial
// @Tags cantinas
// @Accept json
// @Produce json
// @Param name query string false "Nombre parcial del cantina"
// @Success 200 {array} models.Cantina
// @Failure 500 {object} gin.H
// @Router /cantinas [get]
func GetCantinas(context *gin.Context) {
	nombre := context.Query("nombre")
	cantinas, err := FetchCantinas(nombre)
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener cantinas"})
		return
	}
	context.JSON(http.StatusOK, cantinas)
}

// PostCantina godoc
// @Summary Crea un nuevo cantina
// @Description Registra un cantina con nombre
// @Tags cantinas
// @Accept json
// @Produce json
// @Param cantina body models.Cantina true "Datos del cantina"
// @Success 201 {object} models.Cantina
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /cantina [post]
func PostCantina(context *gin.Context) {
	var cantina models.Cantina
	if err := context.ShouldBindJSON(&cantina); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	if err := AddCantina(&cantina); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear la cantina"})
		return
	}
	context.JSON(http.StatusOK, "Cantina creada")
}

// PutCantina godoc
// @Summary Actualiza un cantina existente
// @Description Modifica el nombre
// @Tags cantinas
// @Accept json
// @Produce json
// @Param id path int true "ID del cantina"
// @Param cantina body models.Cantina true "Datos actualizados del cantina"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /cantina/{id} [put]
func PutCantina(context *gin.Context) {
	var update models.Cantina
	if err := context.ShouldBindJSON(&update); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := ModifyCantina(id, update); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al modificar la cantina"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Cantina actualizada", "data": update})
}

// DeleteCantina godoc
// @Summary Elimina un cantina
// @Description Borra un cantina por su ID
// @Tags cantinas
// @Produce json
// @Param id path int true "ID del cantina"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /cantinas/{id} [delete]
func DeleteCantina(context *gin.Context) {
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := RemoveCantina(id); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar la cantina"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Cantina eliminada"})
}
