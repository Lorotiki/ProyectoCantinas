package controller

import (
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/service"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GetFilteredArticles godoc
// @Summary Listar artículos con filtros opcionales
// @Description Devuelve todos los artículos, con opción de filtrar por código exacto o nombre parcial
// @Tags artículos
// @Accept json
// @Produce json
// @Param code query string false "Código exacto del artículo"
// @Param name query string false "Nombre parcial del artículo"
// @Success 200 {array} models.Article
// @Failure 500 {object} gin.H
// @Router /articles [get]
func GetArticulos(context *gin.Context) {
	codigo := context.Query("codigo")
	nombre := context.Query("nombre")

	articulos, err := service.FetchArticulo(codigo, nombre)
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener articulos"})
		return
	}
	context.JSON(http.StatusOK, articulos)
}

// CreateArticulo godoc
// @Summary Crea un nuevo articulo
// @Description Registra un articulo con codigo, nombre y precio
// @Tags articulos
// @Accept json
// @Produce json
// @Param articulo body models.Articulo true "Datos del arituclo"
// @Success 201 {object} models.Articulo
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /articulo [post]
func CreateArticulo(context *gin.Context) {
	var arituclo models.Articulo
	//Leo JSON y valido datos ingresados
	if err := context.ShouldBindJSON(&arituclo); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	//Solicito la creacion de articulo
	if err := service.AddArticulo(&arituclo); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear el artículo"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Artículo creado correctamente", "data": arituclo})
}

// UpdateArticulo godoc
// @Summary Actualiza un articulo existente
// @Description Modifica el coidigo, nombre, precio o estado de un articulo por su ID
// @Tags articulo
// @Accept json
// @Produce json
// @Param id path int true "ID del articulo"
// @Param user body models.Articulo true "Datos actualizados del articulo"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /articulo/{id} [put]
func UpdateArticulo(context *gin.Context) {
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
	if err := service.ModifyArticulo(id, update); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al modificar el artículo"})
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
	if err := service.RemoveArticulo(id); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar el articulo"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Articulo eliminado"})
}
