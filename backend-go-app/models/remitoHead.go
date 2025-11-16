package models

import (
	"time"
)

type RemitoHead struct {
	ID         uint         `gorm: "primaryKey" json: "id"`
	Fecha      time.Time    `gorm: "default:CURRENT_TIMESTAMP" json:"fecha" `
	EmpleadoID uint         `json: "empleado_id`
	Empleado   Empleado     `gorm: "foreignKey:EmpleadoID" json:"empleado"`
	CantinaID  uint         `json: "cantina_id"`
	Cantina    Cantina      `gorm:"foreingKey:CantinaID" json:"cantina"`
	Total      float64      `json:"total"`
	Items      []RemitoItem `gorm:"foreingKey:RemitoID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE" json:"items"`
}
