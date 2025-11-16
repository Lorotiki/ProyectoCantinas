import axios from "axios";
import type { Empleado } from "./types.js";

export const empleadoService = {
	search: (filters: { nombre?: string }) => axios.get<Empleado[]>("api/empleados", { params: filters }),
	create: (data: Empleado) => axios.post("api/empleados", data),
	update: (id: number, data: Empleado) => axios.put(`api/empleados/${id}`, data),
	delete: (id: number) => axios.delete(`api/empleados/${id}`)
};
