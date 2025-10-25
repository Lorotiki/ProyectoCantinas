package data

import (
	"database/sql"
	"fmt"

	_ "github.com/lib/pq"
)

var DB *sql.DB

func InitDb() error {
	connStr := "host=localhost port=5432 user=postgres password=123 dbname=cantinas sslmode=disable"
	var err error
	DB, err = sql.Open("postgres", connStr)
	if err != nil {
		return fmt.Errorf("Error al generar la conexión: v%", err)
	}

	err = DB.Ping()
	if err != nil {
		return fmt.Errorf("Error al intentar conectar (ping): %v", err)
	}

	fmt.Println("Conexíon exitosa.")
	return nil
}
