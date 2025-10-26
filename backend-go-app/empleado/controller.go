package empleado

import (
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GetEmpleados godoc
// @Summary Listar empleados con filtros opcionales
// @Description Devuelve todos los empleados, con opción de filtrar por nombre parcial
// @Tags empleados
// @Accept json
// @Produce json
// @Param name query string false "Nombre parcial del empleado"
// @Success 200 {array} models.Empleado
// @Failure 500 {object} gin.H
// @Router /articles [get]
func GetEmpleados(context *gin.Context) {
	nombre := context.Query("nombre")

	empleados, err := FetchEmpleado(nombre)
	if err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener los empleados"})
		return
	}

	context.JSON(http.StatusOK, empleados)
}

// PostEmpleado godoc
// @Summary Crea un nuevo empleado
// @Description Registra un empleado con nombre
// @Tags empleados
// @Accept json
// @Produce json
// @Param empleado body models.Empleado true "Datos del empleado"
// @Success 201 {object} models.Empleado
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /empleado [post]
func PostEmpleado(context *gin.Context) {
	var empleado models.Empleado
	if err := context.ShouldBindJSON(&empleado); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	if err := AddEmpleado(&empleado); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al crear el empleado"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Empleado creado correctamente", "data": empleado})
}

// PutEmpleado godoc
// @Summary Actualiza un empleado existente
// @Description Modifica el nombre de un empleado por su ID
// @Tags empleados
// @Accept json
// @Produce json
// @Param id path int true "ID del empleado"
// @Param empleado body models.Empleado true "Datos actualizados del empleado"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 409 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /empleado/{id} [put]
func PutEmpleado(context *gin.Context) {
	var update models.Empleado

	if err := context.ShouldBindJSON(&update); err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}
	if err := ModifyEmpleado(id, update); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al modificar el empleado "})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Empleado actualizado", "data": update})
}

// //RUTAS DE ACCESO A CANTINAS
// DeleteEmpleado godoc
// @Summary Elimina un empleado
// @Description Borra un empleado por su ID
// @Tags empleados
// @Produce json
// @Param id path int true "ID del empleado"
// @Success 200 {object} gin.H
// @Failure 400 {object} gin.H
// @Failure 500 {object} gin.H
// @Router /empleados/{id} [delete]
func DeleteEmpleado(context *gin.Context) {
	id, err := utils.ParseIDParam(context)
	if err != nil {
		context.JSON(http.StatusBadRequest, gin.H{"error": "Datos inválidos"})
		return
	}
	if err := RemoveEmpleado(id); err != nil {
		context.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar el empleado"})
		return
	}
	context.JSON(http.StatusOK, gin.H{"message": "Empleado eliminado"})
}
