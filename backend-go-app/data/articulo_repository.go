package data

import "github.com/Lorotiki/ProyectoCantinas.git/models"

func GetArticulos(codigo, nombre string) ([]models.Articulo, error) {
	var articulo []models.Articulo
	query := DB.Model(&models.Articulo{})
	//Cargo condiciones de busqueda
	if codigo != "" {
		query = query.Where("codigo = ?", codigo)
	}
	if nombre != "" {
		query = query.Where("nombre = ?", nombre)
	}
	result := query.Find(&articulo)
	return articulo, result.Error
}

func CreateArticulo(articulo *models.Articulo) error {
	return DB.Create(articulo).Error
}

func UpdateArticulo(id uint, updated models.Articulo) error {
	var articulo models.Articulo
	//busco el articulo a modificar
	if err := DB.Find(&articulo, id).Error; err != nil {
		return err
	}
	//cargo los nuevos datos
	articulo.Codigo = updated.Codigo
	articulo.Nombre = updated.Nombre
	articulo.Precio = updated.Precio
	articulo.Activo = updated.Activo
	//grabo
	return DB.Save(&articulo).Error
}

func DeleteArticulo(id uint) error {
	return DB.Delete(&models.Articulo{}, id).Error
}
