package main

import (
	"log"

	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/routes"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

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
	routes.SetRoutes(r)
	r.Run(":8080")
}
