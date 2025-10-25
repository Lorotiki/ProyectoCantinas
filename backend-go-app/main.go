package main

import (
	"github.com/gin-gonic/gin"
	// "github.com/Lorotiki/ProyectoCantinas/backend-go-app/routes"
)

func main() {
	r := gin.Default()
	routes.SetRoutes(r)
	r.Run(":8080")
}
