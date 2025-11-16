import type { Articulo } from "../articulo/types.js";
import type { Empleado } from "../empleado/types.js";
import type { Cantina } from "../cantina/types.js";

export interface RemitoItem {
    id?: number;
    remito_id?: number;
    articulo_id: number;
    articulo?: Articulo;
    cantidad: number;
    precio: number;
    subTotal?: number;
    precioDifiere?: boolean;
}

export interface RemitoHead {
    id?: number;
    fecha: Date | string;
    empleado_id: number;
    empleado?: Empleado;
    cantina_id: number;
    cantina?: Cantina;
    total: number;
    items: RemitoItem[];
}
