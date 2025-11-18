package routes

import (
	"github.com/Lorotiki/ProyectoCantinas.git/articulo"
	"github.com/Lorotiki/ProyectoCantinas.git/auth"
	"github.com/Lorotiki/ProyectoCantinas.git/cantinas"
	"github.com/Lorotiki/ProyectoCantinas.git/empleado"
	"github.com/Lorotiki/ProyectoCantinas.git/remito"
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

	//RUTAS DE ACCESO A CANTINAS
	r.GET("/cantinas", cantinas.GetCantinas)
	r.POST("/cantinas", cantinas.PostCantina)
	r.DELETE("/cantinas/:id", cantinas.DeleteCantina)
	r.PUT("/cantinas/:id", cantinas.PutCantina)

	//RUTAS DE ACCESO A EMPLEADOS
	r.GET("/empleados", empleado.GetEmpleados)
	r.POST("/empleados", empleado.PostEmpleado)
	r.DELETE("/empleados/:id", empleado.DeleteEmpleado)
	r.PUT("/empleados/:id", empleado.PutEmpleado)

	//RUTAS DE ACCESO A REMITOS
	r.GET("/remitos", remito.GetRemitos)
	r.POST("/remitos", remito.PostRemito)
	r.DELETE("/remitos/:id", remito.DeleteRemito)
	r.PUT("/remitos/:id", remito.PutRemito)
	r.GET("/remitos/:id/pdf", remito.GetRemitoPDF)
	r.GET("/remitos/:id/txt", remito.GetRemitoTXT)

	//RUTAS DE ACCESO AL LOGIN
	r.POST("/login", auth.Login)
	r.POST("/register", auth.Register)

}
