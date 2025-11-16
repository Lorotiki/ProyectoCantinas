package remito

import (
	"github.com/Lorotiki/ProyectoCantinas.git/models"
)

// Peticion de remitos
func FecthRemito() ([]models.RemitoHead, error) {
	return ListarRemitos()
}

func AddRemito(insert *models.RemitoHead) error {
	return CrearRemito(insert)
}

func ModifyRemito(id uint, update models.RemitoHead) error {
	return ModificarRemito(id, update)
}

func RemoveRemito(id uint) error {
	return EliminarRemito(id)
}
