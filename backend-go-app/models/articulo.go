package models

import (
	"strings"
	"time"

	"gorm.io/gorm"
)

type Articulo struct {
	ID        uint      `gorm:"pimaryKey" json:"id"`
	Codigo    string    `gorm:"uniqueIndex;notnull" json:"codigo"`
	Nombre    string    `json:"nombre"`
	Precio    float64   `gorm:"default:0.0" json:"precio"`
	FechaAlta time.Time `gorm:"default:CURRENT_TIMESTAMP" json:"fechaAlta"`
	Activo    bool      `gorm:"default:True" json:"activo"`
}

// BeforeCreate se ejecuta antes de crear un nuevo registro
func (a *Articulo) BeforeCreate(tx *gorm.DB) (err error) {
	a.Codigo = strings.ToUpper(strings.TrimSpace(a.Codigo))
	a.Nombre = strings.ToUpper(strings.TrimSpace(a.Nombre))
	return nil
}

// BeforeUpdate se ejecuta antes de actualizar un registro existente
func (a *Articulo) BeforeUpdate(tx *gorm.DB) (err error) {
	a.Codigo = strings.ToUpper(strings.TrimSpace(a.Codigo))
	a.Nombre = strings.ToUpper(strings.TrimSpace(a.Nombre))
	return nil
}
