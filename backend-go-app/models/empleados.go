package models

type Empleado struct {
	ID     uint   `gorm:"primaryKey" json:"id"`
	Nombre string `gorm:"notnull" json:"nombre"`
}
