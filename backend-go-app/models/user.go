package models

type User struct {
	ID     uint   `gorm:"primaryKey" json:"id"`
	Nombre string `gorm:"notnull" json:"nombre"`
	Email  string `json:"email"`
}
