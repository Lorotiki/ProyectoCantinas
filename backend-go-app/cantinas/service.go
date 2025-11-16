package cantinas

import (
	"strings"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

func FetchCantinas(nombre string) ([]models.Cantina, error) {
	nombre = strings.ToUpper((nombre))
	return ListarCantinas(nombre)
}

func AddCantina(insert *models.Cantina) error {
	return CrearCantina(insert)
}

func ModifyCantina(id uint, update models.Cantina) error {
	return ModificarCantina(id, &update)
}

func RemoveCantina(id uint) error {
	return EliminarCantina(id)
}
