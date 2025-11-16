package remito

import (
	"bytes"
	"fmt"
	"time"

	"github.com/Lorotiki/ProyectoCantinas.git/models"
	"github.com/go-pdf/fpdf"
)

// Peticion de remitos
// FetchRemito lista remitos con sus relaciones
func FetchRemito() ([]models.RemitoHead, error) {
	return ListarRemitos()
}

func AddRemito(insert *models.RemitoHead) error {
	return CrearRemito(insert)
}

func ModifyRemito(id uint, update models.RemitoHead) error {
	return ModificarRemito(id, update)
}

func RemoveRemito(id uint) error {
	return EliminarRemito(id)
}

func GenerateRemitoPDF(id uint) ([]byte, error) {
	r, err := ObtenerRemitoPorID(id)
	if err != nil {
		return nil, err
	}

	pdf := fpdf.New("P", "mm", "A4", "")
	pdf.AddPage()
	pdf.SetFont("Helvetica", "B", 16)
	pdf.CellFormat(190, 10, fmt.Sprintf("Remito #%d", r.ID), "", 1, "C", false, 0, "")
	pdf.SetFont("Helvetica", "", 12)

	fecha := r.Fecha
	if fecha.IsZero() {
		fecha = time.Now()
	}
	empleado := "-"
	if r.Empleado.Nombre != "" { // r.Empleado es struct, no puntero
		empleado = r.Empleado.Nombre
	}
	cantina := "-"
	if r.Cantina.Nombre != "" {
		cantina = r.Cantina.Nombre
	}

	// Encabezado (dos columnas y luego cantina en línea completa)
	pdf.CellFormat(95, 8, fmt.Sprintf("Fecha: %s", fecha.Format("02/01/2006")), "", 0, "L", false, 0, "")
	pdf.CellFormat(95, 8, fmt.Sprintf("Empleado: %s", empleado), "", 1, "R", false, 0, "")
	pdf.CellFormat(190, 8, fmt.Sprintf("Cantina: %s", cantina), "", 1, "L", false, 0, "")
	pdf.Ln(2)

	// Tabla de items
	pdf.SetFont("Helvetica", "B", 11)
	pdf.CellFormat(30, 8, "Código", "1", 0, "L", false, 0, "")
	pdf.CellFormat(80, 8, "Artículo", "1", 0, "L", false, 0, "")
	pdf.CellFormat(25, 8, "Cantidad", "1", 0, "R", false, 0, "")
	pdf.CellFormat(25, 8, "Precio", "1", 0, "R", false, 0, "")
	pdf.CellFormat(30, 8, "Subtotal", "1", 1, "R", false, 0, "")

	pdf.SetFont("Helvetica", "", 11)
	for _, it := range r.Items {
		codigo := "-"
		nombre := "-"
		precio := it.Precio
		if it.Articulo != nil {
			if it.Articulo.Codigo != "" {
				codigo = it.Articulo.Codigo
			}
			if it.Articulo.Nombre != "" {
				nombre = it.Articulo.Nombre
			}
			if precio == 0 && it.Articulo.Precio > 0 {
				precio = it.Articulo.Precio
			}
		}
		subtotal := float64(it.Cantidad) * precio
		pdf.CellFormat(30, 8, codigo, "1", 0, "L", false, 0, "")
		pdf.CellFormat(80, 8, nombre, "1", 0, "L", false, 0, "")
		pdf.CellFormat(25, 8, fmt.Sprintf("%d", it.Cantidad), "1", 0, "R", false, 0, "")
		pdf.CellFormat(25, 8, fmt.Sprintf("%.2f", precio), "1", 0, "R", false, 0, "")
		pdf.CellFormat(30, 8, fmt.Sprintf("%.2f", subtotal), "1", 1, "R", false, 0, "")
	}

	pdf.SetFont("Helvetica", "B", 12)
	pdf.CellFormat(160, 10, "TOTAL:", "1", 0, "R", false, 0, "")
	pdf.CellFormat(30, 10, fmt.Sprintf("%.2f", r.Total), "1", 1, "R", false, 0, "")

	var buf bytes.Buffer
	if err := pdf.Output(&buf); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func GenerateRemitoTXT(id uint) ([]byte, error) {
	r, err := ObtenerRemitoPorID(id)
	if err != nil {
		return nil, err
	}
	var buf bytes.Buffer
	fecha := r.Fecha
	if fecha.IsZero() {
		fecha = time.Now()
	}
	empleado := "-"
	if r.Empleado.Nombre != "" {
		empleado = r.Empleado.Nombre
	}
	cantina := "-"
	if r.Cantina.Nombre != "" {
		cantina = r.Cantina.Nombre
	}
	fmt.Fprintf(&buf, "REM I T O  #%d\n", r.ID)
	fmt.Fprintf(&buf, "Fecha   : %s\n", fecha.Format("02/01/2006 15:04"))
	fmt.Fprintf(&buf, "Empleado: %s\n", empleado)
	fmt.Fprintf(&buf, "Cantina : %s\n", cantina)
	fmt.Fprintln(&buf, "---------------------------------------------")
	fmt.Fprintln(&buf, "CODIGO     ARTICULO                           CANT    PRECIO     SUBTOTAL")
	fmt.Fprintln(&buf, "---------------------------------------------")
	for _, it := range r.Items {
		codigo := "-"
		nombre := "-"
		precio := it.Precio
		if it.Articulo != nil {
			if it.Articulo.Codigo != "" {
				codigo = it.Articulo.Codigo
			}
			if it.Articulo.Nombre != "" {
				nombre = it.Articulo.Nombre
			}
			if precio == 0 && it.Articulo.Precio > 0 {
				precio = it.Articulo.Precio
			}
		}
		subtotal := float64(it.Cantidad) * precio
		fmt.Fprintf(&buf, "%-10s %-32.32s %6d %10.2f %11.2f\n", codigo, nombre, it.Cantidad, precio, subtotal)
	}
	fmt.Fprintln(&buf, "---------------------------------------------")
	fmt.Fprintf(&buf, "TOTAL: %.2f\n", r.Total)
	return buf.Bytes(), nil
}
