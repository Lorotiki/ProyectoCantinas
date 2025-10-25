package routes

import (
	"github.com/Lorotiki/ProyectoCantinas.git/controller"
	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

func SetRoutes(r *gin.Engine) {
	//RUTAS DEL SWAGGER
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	//RUTAS DE ACCESO AL USUARIO
	r.GET("/users", controller.GetUsers)
	r.POST("/users", controller.CreateUser)
	r.DELETE("/users/:id", controller.DeleteUser)
	r.PUT("/users/:id", controller.UpdateUser)
}
