import axios from "axios";
import type { Usuario } from "./types.js";

export const usuarioService = {
	search: () => axios.get<Usuario[]>("api/users"),
	create: (data: Usuario) => axios.post("api/users", data),
	update: (id: number, data: Usuario) => axios.put(`api/users/${id}`, data),
	delete: (id: number) => axios.delete(`api/users/${id}`)
};
