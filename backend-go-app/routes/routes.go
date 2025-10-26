package routes

import (
	"github.com/Lorotiki/ProyectoCantinas.git/articulo"
	"github.com/Lorotiki/ProyectoCantinas.git/usuario"
	"github.com/gin-gonic/gin"
	swaggerFiles "github.com/swaggo/files"
	ginSwagger "github.com/swaggo/gin-swagger"
)

func SetRoutes(r *gin.Engine) {
	//RUTAS DEL SWAGGER
	r.GET("/swagger/*any", ginSwagger.WrapHandler(swaggerFiles.Handler))

	//RUTAS DE ACCESO A USUARIO
	r.GET("/users", usuario.GetUsers)
	r.POST("/users", usuario.PostUser)
	r.DELETE("/users/:id", usuario.DeleteUser)
	r.PUT("/users/:id", usuario.PutUser)

	//RUTAS DE ACCESO A ARTICULOS
	r.GET("/articulos", articulo.GetArticulos)
	r.POST("/articulos", articulo.PostArticulo)
	r.DELETE("/articulos/:id", articulo.DeleteArticulo)
	r.PUT("/articulos/:id", articulo.PutArticulo)
}
