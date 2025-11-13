package articulo

import (
	"strings"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de articulos
func FetchArticulo(codigo, nombre string) ([]models.Articulo, error) {
	// Convertir los parámetros a mayúsculas antes de buscar
	codigo = strings.ToUpper(codigo)
	nombre = strings.ToUpper(nombre)
	return ListarArticulos(codigo, nombre)
}

// Peticion de agregado de articulo
func AddArticulo(insert *models.Articulo) error {
	return CrearArticulo(insert)
}

// Peticion de modificacion
func ModifyArticulo(id uint, update models.Articulo) error {
	return ModificarArticulo(id, update)
}

// Peticion de remocion
func RemoveArticulo(id uint) error {
	return EliminarArticulo(id)
}
