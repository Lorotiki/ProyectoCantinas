package models

type RemitoItem struct {
	ID            uint     `gorm:"primaryKey" json:"id"`
	RemitoID      uint     `json:"remito_id"`
	ArticuloID    uint     `json:"articulo_id"`
	Articulo      Articulo `gorm:"foreingKey:ArticuloID" json:"articulo"`
	Cantidad      int      `json:"cantidad"`
	Precio        float64  `json:"precio"`
	precioDifiere bool     `gorm:"-" json:"precioDifiere"`
}
