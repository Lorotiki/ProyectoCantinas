import type { Articulo } from "./types.js";
import { articuloService } from "./articuloService.js";
import { useState } from "react";

export const ArticuloForm = ({initialData, onSuccess}: {
    initialData?: Articulo | null;  // Permitimos null explícitamente
    onSuccess?: () => void;
}) => {
    // Inicializamos el estado con los datos que llegan o con valores por defecto
    const [articulo, setArticulo] = useState<Articulo>(() => {
        if (initialData) {
            // Si fechaAlta viene como string, convertir a Date
            let fechaAlta = initialData.fechaAlta;
            if (typeof fechaAlta === "string") {
                fechaAlta = new Date(fechaAlta);
            }
            return {
                ...initialData,
                fechaAlta
            };
        }
        return {
            codigo: "",
            nombre: "",
            precio: 0,
            fechaAlta: new Date(),
        };
    });
    const handleSubmit = async () => {
        try {
            if (articulo.id) {
                await articuloService.update(articulo.id, articulo);
            } else {
                await articuloService.create(articulo);
            }
            alert("Articulo grabado correctamente.")
            onSuccess?.();
        } catch (err: any) {
            if (err.response?.status === 409) {
                const errorMessage = err.response.data?.error || "Ya existe un artículo con ese código";
                alert(errorMessage);
            } else {
                alert("Error al grabar el artículo.");
            }            
        }
    };

    // Devolvemos un JSX mínimo para que el componente renderice y no produzca
    // errores de sintaxis; reemplaza por tu formulario real.
    return (
        <form onSubmit={(e) => {
            e.preventDefault(); // Prevenir el envío tradicional del formulario
            handleSubmit();
        }}>
            <div style={{ 
                display: 'flex', 
                flexDirection: 'column',
                gap: '1rem'
            }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <input 
                        placeholder="Código" 
                        value={articulo.codigo}
                        onChange={e => setArticulo({...articulo, codigo: e.target.value})}
                        style={{ 
                            padding: '0.5rem',
                            borderRadius: '4px',
                            border: '1px solid #ccc'
                        }}
                    />
                    <input 
                        placeholder="Nombre" 
                        value={articulo.nombre}
                        onChange={e => setArticulo({...articulo, nombre: e.target.value})}
                        style={{ 
                            padding: '0.5rem',
                            borderRadius: '4px',
                            border: '1px solid #ccc'
                        }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <input 
                        type="number"
                        placeholder="Precio"
                        value={articulo.precio === 0 ? "" : articulo.precio}
                        onChange={e => {
                            const value = e.target.value;
                            setArticulo({
                                ...articulo,
                                precio: value === "" ? 0 : +value
                            });
                        }}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '4px',
                            border: '1px solid #ccc'
                        }}
                    />
                    <input 
                        type="date"
                        placeholder="Fecha de Alta"
                        value={articulo.fechaAlta ? articulo.fechaAlta.toISOString().slice(0,10) : ""}
                        onChange={e => setArticulo({...articulo, fechaAlta: new Date(e.target.value)})}
                        style={{ 
                            padding: '0.5rem',
                            borderRadius: '4px',
                            border: '1px solid #ccc'
                        }}
                    />
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <button 
                        type="submit"
                        style={{
                            backgroundColor: '#4CAF50',
                            color: 'white',
                            padding: '0.5rem 1rem',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        {articulo.id ? 'Actualizar' : 'Crear'} Artículo
                    </button>
                </div>
            </div>
        </form>
    );
};