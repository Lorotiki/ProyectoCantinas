package models

type ItemRemito struct {
	ID            uint      `gorm:"primaryKey" json:"id"`
	RemitoID      uint      `json:"remito_id"`
	ArticuloID    uint      `json:"articulo_id"`
	Articulo      *Articulo `gorm:"foreignKey:ArticuloID;constraint:OnUpdate:CASCADE,OnDelete:RESTRICT" json:"articulo,omitempty"`
	Cantidad      int       `json:"cantidad"`
	Precio        float64   `json:"precio"`
	SubTotal      float64   `gorm:"-" json:"subTotal"`
	PrecioDifiere bool      `gorm:"-" json:"precioDifiere"`
}
