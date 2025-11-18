package main

import (
	"fmt"
	"log"

	"github.com/Lorotiki/ProyectoCantinas.git/auth"
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/joho/godotenv"
)

func Main() {
	if err := godotenv.Load(); err != nil {
		log.Fatal("Error al cargar .env:", err)
	}

	if err := data.InitDb(); err != nil {
		log.Fatal("Error al conectar DB:", err)
	}

	var users []models.User
	if err := data.DB.Find(&users).Error; err != nil {
		log.Fatal("Error al listar usuarios:", err)
	}

	fmt.Println("=== USUARIOS EN LA BASE DE DATOS ===")
	for _, u := range users {
		fmt.Printf("ID: %d | Nombre: %s | Email: %s\n", u.ID, u.Nombre, u.Email)
	}

	fmt.Println("\n=== PROBANDO LOGIN ===")
	email := "usuario@ejemplo.com"
	password := "password123"

	user, err := auth.ValidateLogin(email, password)
	if err != nil {
		fmt.Printf("❌ Login falló: %s\n", err.Error())

		var dbUser models.User
		if err := data.DB.Where("LOWER(email) = LOWER(?)", email).First(&dbUser).Error; err != nil {
			fmt.Printf("❌ Usuario no encontrado en DB\n")
		} else {
			fmt.Printf("✅ Usuario encontrado: %s\n", dbUser.Email)
			if auth.CheckPasswordHash(password, dbUser.Password) {
				fmt.Println("✅ Password correcto")
			} else {
				fmt.Println("❌ Password incorrecto - Hash no coincide")
			}
		}
	} else {
		fmt.Printf("✅ Login exitoso: %s (%s)\n", user.Nombre, user.Email)
	}
}
