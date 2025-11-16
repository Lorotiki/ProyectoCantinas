package models

type RemitoItem struct {
	ID            uint     `gorm:"primaryKey" json:"id"`
	RemitoID      uint     `json:"remito_id"`
	ArticuloID    uint     `json:"articulo_id"`
	Articulo      Articulo `gorm:"foreignKey:ArticuloID" json:"articulo"`
	Cantidad      int      `json:"cantidad"`
	Precio        float64  `json:"precio"`
	SubTotal      float64  `json:"subTotal"`
	PrecioDifiere bool     `gorm:"-" json:"precioDifiere"`
}
