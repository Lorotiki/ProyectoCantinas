package auth

import (
	"errors"
	"net/http"

	"github.com/Lorotiki/ProyectoCantinas.git/data"
	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

// Datos necesarios para el login
type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"` // binding valida que sea requerido y formato email
	Password string `json:"password" binding:"required,min=6"`
}

// Respuesta al login despues del acceso exitoso
type LoginResponse struct {
	User struct {
		ID     uint   `json:"id"`
		Nombre string `json:"nombre"`
		Email  string `json:"email"`
	} `json:"user"`
	Message string `json:"message"`
}

// hashPassword toma una clave en texto plano y lo convierte
// bcrypt algoritmo lento para evitar ataques de fuerza bruta
func HashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	return string(bytes), err
}

// checkPasswordHash compara unba contrasena en texto placo con un hash guardado
func checkPasswordHash(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}

// ValidateLogin busca el usuario y verifica contrasena
func ValidateLogin(email, password string) (*models.User, error) {
	var user models.User
	if err := data.DB.Where("email = ? ", email).First(&user).Error; err != nil {
		return nil, errors.New("Credenciales incorrecto.")
	}

	if !checkPasswordHash(password, user.Password) {
		return nil, errors.New("Credenciales incorrectas")
	}
	return &user, nil
}

func Login(c *gin.Context) {
	var req LoginRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Datos invalidos"})
		return
	}

	user, err := ValidateLogin(req.Email, req.Password)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}

	var response LoginResponse
	response.User.ID = user.ID
	response.User.Email = user.Email
	response.User.Nombre = user.Nombre
	response.Message = "Login exitoso"

	c.JSON(http.StatusOK, response)
}

func Register(c *gin.Context) {
	var user models.User

	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Datos invalidos"})
		return
	}

	var existing models.User
	if err := data.DB.Where("email =?", user.Email).First(&existing).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "El email ya se encuentra registrado."})
		return
	}

	hashedPassword, err := HashPassword(user.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Error al procesar el password"})
		return
	}

	user.Password = hashedPassword
	c.JSON(http.StatusCreated, gin.H{
		"message": "Usuario registrado correctamente",
		"user": gin.H{
			"id":     user.ID,
			"nombre": user.Nombre,
			"email":  user.Email,
		},
	})
}
