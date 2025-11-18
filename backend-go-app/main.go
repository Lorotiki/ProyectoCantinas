package main

import (
	"log"

	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/routes"
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

// @title Proyecto Cantinas API
// @version 1.0
// @description API para facturacion de las cantinasa
// @host localhost:8080
// @BasePath /
func main() {
	//Cargo el .env
	errEnv := godotenv.Load()
	if errEnv != nil {
		log.Fatal("Error al cargar el .env")
	}

	//Inicio la conexion con la base de datos
	errDB := data.InitDb()
	if errDB != nil {
		panic(errDB)
	}

	r := gin.Default()

	// Configurar CORS para permitir peticiones desde el frontend
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept"},
		AllowCredentials: true,
	}))

	routes.SetRoutes(r)
	r.Run(":8080")
}
