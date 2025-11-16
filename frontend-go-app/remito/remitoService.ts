import axios from "axios";
import type { RemitoHead } from "./types.js";

export const remitoService = {
    // Lista todos los remitos con relaciones
    getAll: () => axios.get<RemitoHead[]>("api/remitos"),
    // Crea remito con items
    create: (data: RemitoHead) => axios.post<RemitoHead>("api/remitos", data),
    // Actualiza remito (reemplaza items)
    update: (id: number, data: RemitoHead) => axios.put<RemitoHead>(`api/remitos/${id}`, data),
    // Elimina remito (head + items en cascada)
    delete: (id: number) => axios.delete(`api/remitos/${id}`),
    // Descargas
    downloadPdf: (id: number) => axios.get(`api/remitos/${id}/pdf`, { responseType: 'blob' }),
    downloadTxt: (id: number) => axios.get(`api/remitos/${id}/txt`, { responseType: 'blob' })
};
