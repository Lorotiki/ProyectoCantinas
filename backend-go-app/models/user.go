package models

import (
	"strings"

	"gorm.io/gorm"
)

type User struct {
	ID       uint   `gorm:"primaryKey" json:"id"`
	Nombre   string `gorm:"notnull" json:"nombre"`
	Email    string `gorm:"unique" json:"email"`
	Password string `json:"-"`
}

func (u *User) BeforeCreate(tx *gorm.DB) (err error) {
	u.Nombre = strings.ToUpper(strings.TrimSpace(u.Nombre))
	u.Email = strings.ToLower(strings.TrimSpace(u.Email))
	return nil
}

func (u *User) BeforeUpdate(tx *gorm.DB) (err error) {
	u.Nombre = strings.ToUpper(strings.TrimSpace(u.Nombre))
	u.Email = strings.ToLower(strings.TrimSpace(u.Email))
	return nil
}
