package models

import "time"

type Articulo struct {
	ID        uint      `gorm:"pimaryKey" json:"id"`
	Codigo    string    `gorm:"uniqueIndex;notnull" json:"codigo"`
	Nombre    string    `json:"nombre"`
	Precio    float64   `gorm:"default:0.0" json:"precio"`
	FechaAlta time.Time `gorm:"default:CURRENT_TIMESTAMP" json:"fechaAlta"`
	Activo    bool      `gorm:"default:True" json:"activo"`
}
