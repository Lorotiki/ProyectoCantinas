/**
 * Función para formatear números como moneda en pesos argentinos (ARS)
 * @param value - El número a formatear como moneda
 * @returns Una cadena de texto con el valor formateado (ej: "$1.234,56")
 * 
 * @example
 * formatCurrency(1234.56) // Retorna "$1.234,56"
 * formatCurrency(1000000) // Retorna "$1.000.000,00"
 */
export const formatCurrency = (value: number): string =>
    // Utilizamos Intl.NumberFormat para formatear números según la localización
    new Intl.NumberFormat("es-AR", {
        style: "currency",     // Indica que queremos formato de moneda
        currency: "ARS",       // Especifica que la moneda es peso argentino
    }).format(value)          // Aplica el formato al valor numérico