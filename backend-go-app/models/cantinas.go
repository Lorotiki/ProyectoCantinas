package models

type Cantina struct {
	ID     uint   `gorm:"primaryKey" json:"id"`
	Nombre string `gorm:"notnull" json:"nombre"`
}
