import axios from "axios";
import type { Cantina } from "./types.js";

export const cantinaService = {
	// Lista cantinas con filtro opcional por nombre
	search: (filters: { nombre?: string }) => axios.get<Cantina[]>("api/cantinas", { params: filters }),
	// Crea cantina (backend expone /cantina en singular)
	create: (data: Cantina) => axios.post("api/cantina", data),
	// Actualiza cantina
	update: (id: number, data: Cantina) => axios.put(`api/cantina/${id}`, data),
	// Elimina cantina (ruta plural según controlador)
	delete: (id: number) => axios.delete(`api/cantinas/${id}`)
};
