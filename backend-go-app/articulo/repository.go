package articulo

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

func ListarArticulos(codigo, nombre string) ([]models.Articulo, error) {
	var articulos []models.Articulo
	query := data.DB.Model(&models.Articulo{})
	//Cargo condiciones de busqueda
	// Los parámetros ya vienen en mayúsculas del servicio
	if codigo != "" {
		query = query.Where("codigo LIKE ?", codigo+"%")
	}
	if nombre != "" {
		query = query.Where("nombre LIKE ?", nombre+"%")
	}
	// Ordenar por nombre
	query = query.Order("nombre ASC")
	result := query.Find(&articulos)
	return articulos, result.Error
}

func CrearArticulo(articulo *models.Articulo) error {
	return data.DB.Create(articulo).Error
}

func ModificarArticulo(id uint, updated models.Articulo) error {
	var articulo models.Articulo
	//busco el articulo a modificar
	if err := data.DB.Find(&articulo, id).Error; err != nil {
		return err
	}
	//cargo los nuevos datos
	articulo.Codigo = updated.Codigo
	articulo.Nombre = updated.Nombre
	articulo.Precio = updated.Precio
	articulo.Activo = updated.Activo
	//grabo
	return data.DB.Save(&articulo).Error
}

func EliminarArticulo(id uint) error {
	return data.DB.Delete(&models.Articulo{}, id).Error
}
