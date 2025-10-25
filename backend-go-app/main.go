package main

import (
	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/gin-gonic/gin"
	// "github.com/Lorotiki/ProyectoCantinas.git/routes"
)

func main() {
	err := data.InitDb()
	if err != nil {
		panic(err)
	}

	r := gin.Default()
	// routes.SetRoutes(r)
	r.Run(":8080")
}
