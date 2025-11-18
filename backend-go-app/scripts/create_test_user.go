package main

import (
	"fmt"
	"log"

	"github.com/Lorotiki/ProyectoCantinas.git/auth"
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/joho/godotenv"
)

func main() {
	// Cargar variables de entorno del .env
	if err := godotenv.Load(); err != nil {
		log.Fatal("Error al cargar .env:", err)
	}

	// Conectar a la base de datos
	if err := data.InitDb(); err != nil {
		log.Fatal("Error al conectar DB:", err)
	}

	// Auto-migrar la tabla users
	fmt.Println("Migrando tabla de usuarios...")
	if err := data.DB.AutoMigrate(&models.User{}); err != nil {
		log.Fatal("Error al migrar:", err)
	}
	fmt.Println("✅ Tabla migrada correctamente")

	// Verificar si ya existe el usuario de prueba
	var existing models.User
	if err := data.DB.Where("email = ?", "usuario@ejemplo.com").First(&existing).Error; err == nil {
		fmt.Println("⚠️  Usuario de prueba ya existe")
		fmt.Println("Email:", existing.Email)
		return
	}

	// Hashear la contraseña de prueba
	hashedPassword, err := auth.HashPassword("password123")
	if err != nil {
		log.Fatal("Error al hashear contraseña:", err)
	}

	// Crear usuario de prueba
	user := models.User{
		Nombre:   "Usuario de Prueba",
		Email:    "usuario@ejemplo.com",
		Password: hashedPassword,
	}

	// Intentar guardarlo
	if err := data.DB.Create(&user).Error; err != nil {
		log.Fatal("Error al crear usuario:", err)
	}

	fmt.Println("✅ Usuario de prueba creado exitosamente!")
	fmt.Println("Email:", user.Email)
	fmt.Println("Password: password123")
	fmt.Println("ID:", user.ID)
}
