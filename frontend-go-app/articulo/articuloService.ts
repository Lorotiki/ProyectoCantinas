import axios from "axios";
import type { Articulo } from "./types.js";

/**
 * Servicio para manejar las operaciones CRUD de artículos
 */
export const articuloService = {
    // Obtiene todos los artículos
    getAll: () => axios.get<Articulo[]>("api/articulos"),   
    // Busca articulos activos por codigo o por nombre
    search: (filters : {codigo?: string; nombre?: string; activo?: boolean}) => axios.get<Articulo[]>("api/articulos", {params: filters}),
    // Crea un nuevo artículo
    create: (data: Articulo) => axios.post<Articulo>("api/articulos", data),
    // Actualiza un artículo existente
    update: (id: number, data: Articulo) => axios.put<Articulo>(`api/articulos/${id}`, data),
    // Elimina un artículo
    delete: (id: number) => axios.delete(`api/articulos/${id}`)
}