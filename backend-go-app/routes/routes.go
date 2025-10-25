package routes

import (
	"github.com/Lorotiki/ProyectoCantinas.git/controller"
	"github.com/gin-gonic/gin"
)

func SetRoutes(r *gin.Engine) {
	r.GET("/users", controller.GetUsers)
	r.POST("/users", controller.CreateUser)
}
