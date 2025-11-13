package articulo

import (
	"net/http"
	"strings"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GetArticulos godoc
// @Summary Listar artículos con filtros opcionales
// @Description Devuelve todos los artículos, con opción de filtrar por código exacto o nombre parcial
// @Tags artículos
// @Accept json
// @Produce json
// @Param codigo query string false "Código exacto del artículo"
// @Param nombre query string false "Nombre parcial del artículo"
// @Success 200 {array} models.Articulo
// @Failure 500 {object} gin.H
// @Router /articulos [get]
func GetArticulos(context *gin.Context) {
	codigo := context.Query("codigo")
	nombre := context.Query("nombre")

	// Debug: imprimir los parámetros recibidos
	println("Parámetros recibidos en el controlador:")
	println("codigo:", codigo)
	println("nombre:", nombre)

	articulos, err := FetchArticulo(codigo, nombre)
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener articulos"})
		return
	}
	context.JSON(http.StatusOK, articulos)
}

// PostArticulo godoc
// @Summary Crea un nuevo artículo
// @Description Registra un artículo con código, nombre y precio
// @Tags articulos
// @Accept json
// @Produce json
// @Param articulo body models.Articulo true "Datos del artículo"
// @Success 201 {object} models.Articulo
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /articulos [post]
func PostArticulo(context *gin.Context) {
	var articulo models.Articulo
	//Leo JSON y valido datos ingresados
	if err := context.ShouldBindJSON(&articulo); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	//Solicito la creacion de articulo
	if err := AddArticulo(&articulo); err != nil {
		if strings.Contains(err.Error(), "duplicate key") || strings.Contains(err.Error(), "UNIQUE constraint") {
			context.JSON(http.StatusConflict, gin.H{"error": "Ya existe un artículo con ese codigo"})
		} else {
			context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear el artículo"})
		}
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Artículo creado correctamente", "data": articulo})
}

// PutArticulo godoc
// @Summary Actualiza un artículo existente
// @Description Modifica el código, nombre, precio o estado de un artículo por su ID
// @Tags articulos
// @Accept json
// @Produce json
// @Param id path int true "ID del artículo"
// @Param articulo body models.Articulo true "Datos actualizados del artículo"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /articulos/{id} [put]
func PutArticulo(context *gin.Context) {
	var update models.Articulo
	//Leo el JSON y valido sus datos
	if err := context.ShouldBindJSON(&update); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	//Busco consistencia del id que deseo modificar
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := ModifyArticulo(id, update); err != nil {
		if strings.Contains(err.Error(), "duplicate key") || strings.Contains(err.Error(), "UNIQUE constraint") {
			context.JSON(http.StatusConflict, gin.H{"error": "Ya existe un artículo con ese codigo"})
		} else {
			context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al modificar el artículo"})
		}
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Artículo Actualizado", "data": update})
}

// DeleteArticulo godoc
// @Summary Elimina un artículo
// @Description Borra un artículo por su ID
// @Tags articulos
// @Produce json
// @Param id path int true "ID del artículo"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /articulos/{id} [delete]
func DeleteArticulo(context *gin.Context) {
	//Valido consistencia del ID
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := RemoveArticulo(id); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar el articulo"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Articulo eliminado"})
}
