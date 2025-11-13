import type { Articulo } from "./types.js";
import { articuloService } from "./articuloService.js";
import { useState } from "react";

export const ArticuloForm = ({initialData, onSuccess}: {
    initialData?: Articulo | null;  // Permitimos null explícitamente
    onSuccess?: () => void;
}) => {
    // Estado para la notificación
    const [notification, setNotification] = useState<{
        show: boolean;
        message: string;
        type: 'success' | 'error';
    }>({ show: false, message: '', type: 'success' });

    // Función para mostrar notificación
    const showNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ show: true, message, type });
        setTimeout(() => {
            setNotification({ show: false, message: '', type: 'success' });
        }, 3000); // Se oculta después de 3 segundos
    };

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
                showNotification("Artículo actualizado correctamente", "success");
            } else {
                await articuloService.create(articulo);
                showNotification("Artículo creado correctamente", "success");
            }
            setTimeout(() => {
                onSuccess?.();
            }, 1000); // Espera un poco antes de cerrar para que se vea la notificación
        } catch (err: any) {
            if (err.response?.status === 409) {
                const errorMessage = err.response.data?.error || "Ya existe un artículo con ese código";
                showNotification(errorMessage, "error");
            } else {
                showNotification("Error al grabar el artículo", "error");
            }            
        }
    };

    // Devolvemos un JSX mínimo para que el componente renderice y no produzca
    // errores de sintaxis; reemplaza por tu formulario real.
    return (
        <div style={{ position: 'relative' }}>
            {/* Notificación tipo tarjeta */}
            {notification.show && (
                <div style={{
                    position: 'fixed',
                    top: '20px',
                    right: '20px',
                    backgroundColor: notification.type === 'success' ? '#4CAF50' : '#f44336',
                    color: 'white',
                    padding: '1rem 1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    zIndex: 1000,
                    minWidth: '300px',
                    animation: 'slideIn 0.3s ease-out',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <span style={{ fontSize: '1.2rem' }}>
                        {notification.type === 'success' ? '✓' : '✕'}
                    </span>
                    <span>{notification.message}</span>
                </div>
            )}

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
                    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <label style={{ marginBottom: '0.25rem', fontWeight: 'bold' }}>
                            Precio
                        </label>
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
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <label style={{ marginBottom: '0.25rem', fontWeight: 'bold' }}>
                            Fecha de Alta
                        </label>
                        <input 
                            type="date"
                            value={articulo.fechaAlta ? articulo.fechaAlta.toISOString().slice(0,10) : ""}
                            readOnly
                            disabled
                            style={{ 
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '1px solid #ccc',
                                backgroundColor: '#f5f5f5',
                                cursor: 'not-allowed'
                            }}
                        />
                    </div>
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
        </div>
    );
};