package models

// Modelo de usuario
type User struct {
	ID    int    `gorm "primarykey" json:"id"`
	Name  string `json: "name"`
	Email string `json: "email"`
}
