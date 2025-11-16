package data

import (
	"fmt"
	"os"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func InitDb() error {
	//Declaro constante de conexion
	dsn := fmt.Sprintf("host=%s port=%s user=%s password=%s dbname=%s sslmode=%s",
		os.Getenv("DB_HOST"),
		os.Getenv("DB_PORT"),
		os.Getenv("DB_USER"),
		os.Getenv("DB_PASSWORD"),
		os.Getenv("DB_NAME"),
		os.Getenv("SSL_MODE"),
	)

	var err error

	//Realizo el OPEN y controlo error de conexion
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		return fmt.Errorf("error al generar la conexión: %V", err)
	}

	//Migro datos de usuario
	err = DB.AutoMigrate(&models.User{}, &models.Articulo{}, &models.Cantina{}, &models.Empleado{}, &models.RemitoHead{}, &models.ItemRemito{})
	if err != nil {
		return fmt.Errorf("error en migracion Usuarios: %V", err)
	}

	fmt.Println("Conexíon exitosa.")
	return nil
}
