package models

import (
	"strings"

	"gorm.io/gorm"
)

type Cantina struct {
	ID     uint   `gorm:"primaryKey" json:"id"`
	Nombre string `gorm:"notnull" json:"nombre"`
}

func (c *Cantina) BeforeCreate(tx *gorm.DB) (err error) {
	c.Nombre = strings.ToUpper(strings.TrimSpace(c.Nombre))
	return nil
}

func (c *Cantina) BeforeUpdate(tx *gorm.DB) (err error) {
	c.Nombre = strings.ToUpper(strings.TrimSpace(c.Nombre))
	return nil
}
