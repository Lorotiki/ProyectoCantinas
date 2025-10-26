package service

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de articulos
func FetchArticulo(codigo, nombre string) ([]models.Articulo, error) {
	return data.GetArticulos(codigo, nombre)
}

// Peticion de agregado de articulo
func AddArticulo(articulo *models.Articulo) error {
	return data.CreateArticulo(articulo)
}

// Peticion de modificacion
func ModifyArticulo(id uint, update models.Articulo) error {
	return data.UpdateArticulo(id, update)
}

// Peticion de remocion
func RemoveArticulo(id uint) error {
	return data.DeleteArticulo(id)
}
