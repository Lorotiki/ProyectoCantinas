package remito

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/Lorotiki/ProyectoCantinas.git/utils"
	"github.com/gin-gonic/gin"
)

// GET /remitos
func GetRemitos(c *gin.Context) {
	remitos, err := FetchRemito()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al obtener remitos"})
		return
	}
	c.JSON(http.StatusOK, remitos)
}

// POST /remitos
func PostRemito(c *gin.Context) {
	var head models.RemitoHead
	if err := c.ShouldBindJSON(&head); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Datos incorrectos"})
		return
	}
	if err := AddRemito(&head); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": " Error al crear el remito"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Remito creado.", "data": head})
}

func PutRemito(c *gin.Context) {
	var update models.RemitoHead
	if err := c.ShouldBindJSON(&update); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Datos incorrecto"})
		return
	}
	id, err := utils.ParseIDParam(c)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID incorrecto"})
		return
	}
	if err := ModifyRemito(id, update); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al modificar el remito"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Remito actualizado", "data": update})
}

func DeleteRemito(c *gin.Context) {
	id, err := utils.ParseIDParam(c)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Id incorrecto"})
		return
	}
	if err := RemoveRemito(id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al eliminar el remito"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Remito eliminado"})
}

func GetRemitoPDF(c *gin.Context) {
	idStr := c.Param("id")
	id64, err := strconv.ParseUint(idStr, 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID invalido"})
		return
	}
	content, err := GenerateRemitoPDF(uint(id64))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	c.Header("Content-Type", "application/pdf")
	c.Header("Content-Disposition", fmt.Sprintf(`attachment; filename="remito_%d.pdf"`, id64))
	c.Data(http.StatusOK, "application/pdf", content)
}

func GetRemitoTXT(c *gin.Context) {
	idStr := c.Param("id")
	id64, err := strconv.ParseUint(idStr, 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Id invalido"})
		return
	}
	content, err := GenerateRemitoTXT(uint(id64))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
		return
	}
	c.Header("Content-Type", "text/plain; charset=utf-8")
	c.Header("Content-Disposition", fmt.Sprintf(`attachment; filename="remito_%d.txt"`, id64))
	c.Data(http.StatusOK, "text/plain; charset=utf-8", content)
}
