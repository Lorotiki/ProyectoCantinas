package models

import (
	"strings"

	"gorm.io/gorm"
)

type Empleado struct {
	ID     uint   `gorm:"primaryKey" json:"id"`
	Nombre string `gorm:"notnull" json:"nombre"`
}

func (e *Empleado) BeforeCreate(tx *gorm.DB) (err error) {
	e.Nombre = strings.ToUpper(strings.TrimSpace(e.Nombre))
	return nil
}

func (e *Empleado) BeforeUpdate(tx *gorm.DB) (err error) {
	e.Nombre = strings.ToUpper(strings.TrimSpace(e.Nombre))
	return nil
}
