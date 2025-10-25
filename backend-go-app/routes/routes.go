package routes

import "github.com/gin-gonic/gin"

func setRoutes(r *gin.Engine) {
	r.GET("/users", controller.GetUsers)
	r.POST("/users", controller.CreateUser)
}
