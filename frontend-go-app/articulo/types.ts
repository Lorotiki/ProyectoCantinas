export interface Articulo{
    id?: number;        //campo no obligatorio para el grabado
    codigo: string;
    nombre:string;
    precio: number;
    activo?: boolean;
}