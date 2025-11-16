import { useState, useEffect } from "react";
import type { RemitoHead, RemitoItem } from "./types.js";
import type { Articulo } from "../articulo/types.js";
import type { Empleado } from "../empleado/types.js";
import type { Cantina } from "../cantina/types.js";
import { remitoService } from "./remitoService.js";
import { articuloService } from "../articulo/articuloService.js";
import { empleadoService } from "../empleado/empleadoService.js";
import { cantinaService } from "../cantina/cantinaService.js";

export const RemitoForm = ({ initialData, onSuccess }: {
    initialData?: RemitoHead | null;
    onSuccess?: () => void;
}) => {
    const [notification, setNotification] = useState<{
        show: boolean;
        message: string;
        type: 'success' | 'error';
    }>({ show: false, message: '', type: 'success' });

    const showNotification = (message: string, type: 'success' | 'error') => {
        setNotification({ show: true, message, type });
        setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
    };

    // Catálogos para selects
    const [articulos, setArticulos] = useState<Articulo[]>([]);
    const [empleados, setEmpleados] = useState<Empleado[]>([]);
    const [cantinas, setCantinas] = useState<Cantina[]>([]);

    // Estado del remito
    const [remito, setRemito] = useState<RemitoHead>(() => {
        if (initialData) {
            return {
                ...initialData,
                fecha: typeof initialData.fecha === 'string' ? new Date(initialData.fecha) : initialData.fecha
            };
        }
        
        // Crear 75 filas vacías por defecto
        const filasVacias: RemitoItem[] = Array.from({ length: 75 }, () => ({
            articulo_id: 0,
            cantidad: 1,
            precio: 0,
            subTotal: 0
        }));
        
        return {
            fecha: new Date(),
            empleado_id: 0,
            cantina_id: 0,
            total: 0,
            items: filasVacias
        };
    });

    // Cargar catálogos al montar
    useEffect(() => {
        const loadCatalogs = async () => {
            try {
                const [resArticulos, resEmpleados, resCantinas] = await Promise.all([
                    articuloService.search({}),
                    empleadoService.search({}),
                    cantinaService.search({})
                ]);
                setArticulos(resArticulos.data || []);
                setEmpleados(resEmpleados.data || []);
                setCantinas(resCantinas.data || []);
            } catch (err) {
                console.error('Error cargando catálogos:', err);
            }
        };
        loadCatalogs();
    }, []);

    // Agregar item vacío
    const agregarItem = () => {
        const nuevoItem: RemitoItem = {
            articulo_id: 0,
            cantidad: 1,
            precio: 0,
            subTotal: 0
        };
        setRemito({ ...remito, items: [...remito.items, nuevoItem] });
    };

    // Eliminar item por índice
    const eliminarItem = (index: number) => {
        const nuevosItems = remito.items.filter((_, i) => i !== index);
        setRemito({ ...remito, items: nuevosItems });
    };

    // Actualizar campo de un item
    const actualizarItem = (index: number, campo: keyof RemitoItem, valor: any) => {
        const nuevosItems = [...remito.items];
        const itemActual = nuevosItems[index];
        if (!itemActual) return;

        nuevosItems[index] = { ...itemActual, [campo]: valor } as RemitoItem;

        // Si cambia artículo, cargar precio
        if (campo === 'articulo_id') {
            if (Number(valor) === 0) {
                // Limpiar artículo
                delete nuevosItems[index]!.articulo;
                nuevosItems[index]!.precio = 0;
            } else {
                const articulo = articulos.find(a => a.id === Number(valor));
                if (articulo) {
                    nuevosItems[index]!.precio = articulo.precio;
                    nuevosItems[index]!.articulo = articulo;
                }
            }
        }

        // Recalcular subtotal
        const item = nuevosItems[index]!;
        item.subTotal = item.cantidad * item.precio;

        // Recalcular total
        const nuevoTotal = nuevosItems.reduce((sum, itm) => sum + (itm.subTotal || 0), 0);
        setRemito({ ...remito, items: nuevosItems, total: nuevoTotal });
    };

    const handleSubmit = async () => {
        // Validaciones
        if (remito.empleado_id === 0) {
            showNotification('Debe seleccionar un empleado', 'error');
            return;
        }
        if (remito.cantina_id === 0) {
            showNotification('Debe seleccionar una cantina', 'error');
            return;
        }
        
        // Filtrar solo items con artículos seleccionados
        const itemsConArticulo = remito.items.filter(item => item.articulo_id !== 0);
        
        if (itemsConArticulo.length === 0) {
            showNotification('Debe agregar al menos un artículo', 'error');
            return;
        }

        // Crear remito solo con items válidos
        const remitoParaEnviar = {
            ...remito,
            items: itemsConArticulo
        };

        try {
            if (remito.id) {
                await remitoService.update(remito.id, remitoParaEnviar);
                showNotification('Remito actualizado correctamente', 'success');
            } else {
                await remitoService.create(remitoParaEnviar);
                showNotification('Remito creado correctamente', 'success');
            }
            setTimeout(() => onSuccess?.(), 1000);
        } catch (err: any) {
            const msg = err?.response?.data?.error || 'Error al procesar el remito';
            showNotification(msg, 'error');
        }
    };

    return (
        <div style={{ position: 'relative' }}>
            {/* Notificación */}
            {notification.show && (
                <div style={{
                    position: 'fixed', top: 20, right: 20,
                    background: notification.type === 'success' ? '#4CAF50' : '#f44336',
                    color: '#fff', padding: '0.9rem 1.3rem', borderRadius: 8,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.15)', display: 'flex', gap: '0.6rem',
                    alignItems: 'center', minWidth: 260, fontSize: '0.95rem', zIndex: 1000,
                    animation: 'slideIn 0.3s ease-out'
                }}>
                    <span style={{ fontSize: '1.2rem' }}>
                        {notification.type === 'success' ? '✓' : '✕'}
                    </span>
                    <span>{notification.message}</span>
                </div>
            )}

            <div style={{
                background: '#fff', padding: '1.5rem', borderRadius: 8,
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ marginTop: 0 }}>
                    {remito.id ? 'Editar Remito' : 'Nuevo Remito'}
                </h2>

                {/* Cabecera */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem', marginBottom: '1.5rem'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{ fontWeight: 600 }}>Fecha</label>
                        <input
                            type="date"
                            value={remito.fecha instanceof Date ?
                                remito.fecha.toISOString().slice(0, 10) :
                                new Date(remito.fecha).toISOString().slice(0, 10)
                            }
                            onChange={(e) => setRemito({ ...remito, fecha: new Date(e.target.value) })}
                            style={{
                                padding: '0.5rem', borderRadius: 6, border: '1px solid #ccc',
                                fontSize: '0.95rem'
                            }}
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{ fontWeight: 600 }}>Empleado</label>
                        <select
                            value={remito.empleado_id}
                            onChange={(e) => setRemito({ ...remito, empleado_id: Number(e.target.value) })}
                            style={{
                                padding: '0.5rem', borderRadius: 6, border: '1px solid #ccc',
                                fontSize: '0.95rem'
                            }}
                        >
                            <option value={0}>Seleccione empleado</option>
                            {empleados.map(emp => (
                                <option key={emp.id} value={emp.id}>{emp.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        <label style={{ fontWeight: 600 }}>Cantina</label>
                        <select
                            value={remito.cantina_id}
                            onChange={(e) => setRemito({ ...remito, cantina_id: Number(e.target.value) })}
                            style={{
                                padding: '0.5rem', borderRadius: 6, border: '1px solid #ccc',
                                fontSize: '0.95rem'
                            }}
                        >
                            <option value={0}>Seleccione cantina</option>
                            {cantinas.map(cant => (
                                <option key={cant.id} value={cant.id}>{cant.nombre}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Items / Grilla editable */}
                <div style={{ marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: '#333' }}>Artículos del Remito</h3>
                        <button
                            type="button"
                            onClick={agregarItem}
                            style={{
                                background: 'linear-gradient(180deg, #f0f0f0, #d8d8d8)',
                                color: '#333',
                                border: '1px solid #a0a0a0',
                                padding: '6px 12px',
                                borderRadius: 3,
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '13px',
                                boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'linear-gradient(180deg, #e0e0e0, #c8c8c8)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'linear-gradient(180deg, #f0f0f0, #d8d8d8)'}
                        >
                            + Agregar Fila
                        </button>
                    </div>

                    <div style={{
                            border: '1px solid #c0c0c0',
                            borderRadius: 4,
                            overflow: 'hidden'
                        }}>
                            <table style={{
                                width: '100%',
                                borderCollapse: 'collapse',
                                background: '#fff',
                                fontFamily: 'Arial, sans-serif',
                                fontSize: '13px'
                            }}>
                                <thead>
                                    <tr style={{
                                        background: 'linear-gradient(180deg, #f5f5f5 0%, #e8e8e8 100%)',
                                        borderBottom: '1px solid #c0c0c0'
                                    }}>
                                        <th style={{
                                            padding: '8px 12px',
                                            textAlign: 'left',
                                            fontWeight: 'bold',
                                            borderRight: '1px solid #d4d4d4',
                                            color: '#333',
                                            fontSize: '12px'
                                        }}>
                                            Código / Artículo
                                        </th>
                                        <th style={{
                                            padding: '8px 12px',
                                            textAlign: 'center',
                                            fontWeight: 'bold',
                                            borderRight: '1px solid #d4d4d4',
                                            color: '#333',
                                            width: 100,
                                            fontSize: '12px'
                                        }}>
                                            Cantidad
                                        </th>
                                        <th style={{
                                            padding: '8px 12px',
                                            textAlign: 'right',
                                            fontWeight: 'bold',
                                            borderRight: '1px solid #d4d4d4',
                                            color: '#333',
                                            width: 120,
                                            fontSize: '12px'
                                        }}>
                                            Precio Unit.
                                        </th>
                                        <th style={{
                                            padding: '8px 12px',
                                            textAlign: 'right',
                                            fontWeight: 'bold',
                                            borderRight: '1px solid #d4d4d4',
                                            color: '#333',
                                            width: 120,
                                            fontSize: '12px'
                                        }}>
                                            Subtotal
                                        </th>
                                        <th style={{
                                            padding: '8px',
                                            textAlign: 'center',
                                            fontWeight: 'bold',
                                            color: '#333',
                                            width: 50,
                                            fontSize: '12px'
                                        }}>
                                            
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {remito.items.map((item, index) => {
                                    const [busqueda, setBusqueda] = useState('');
                                    const [mostrarResultados, setMostrarResultados] = useState(false);
                                    
                                    const articulosFiltrados = busqueda.length >= 2
                                        ? articulos.filter(art => 
                                            art.codigo.toUpperCase().includes(busqueda.toUpperCase()) ||
                                            art.nombre.toUpperCase().includes(busqueda.toUpperCase())
                                        ).slice(0, 10)
                                        : [];

                                    const seleccionarArticulo = (articulo: Articulo) => {
                                        actualizarItem(index, 'articulo_id', articulo.id);
                                        setBusqueda('');
                                        setMostrarResultados(false);
                                    };

                                    const estilosCelda = {
                                        padding: 0,
                                        borderRight: '1px solid #e0e0e0',
                                        borderBottom: '1px solid #e0e0e0',
                                        background: '#fff',
                                        position: 'relative' as const
                                    };

                                    const estiloInput = {
                                        width: '100%',
                                        border: 'none',
                                        padding: '6px 8px',
                                        background: 'transparent',
                                        fontSize: '13px',
                                        fontFamily: 'inherit',
                                        outline: 'none',
                                        boxSizing: 'border-box' as const
                                    };

                                    return (
                                        <tr
                                            key={index}
                                            style={{
                                                background: '#fff',
                                                transition: 'background 0.1s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}
                                        >
                                            <td style={estilosCelda}>
                                                {item.articulo ? (
                                                    <div style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        padding: '6px 8px',
                                                        fontSize: '13px'
                                                    }}>
                                                        <span style={{ flex: 1 }}>
                                                            <strong style={{ color: '#0066cc' }}>{item.articulo.codigo}</strong>
                                                            {' - '}
                                                            <span>{item.articulo.nombre}</span>
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => actualizarItem(index, 'articulo_id', 0)}
                                                            style={{
                                                                background: '#f0f0f0',
                                                                border: '1px solid #d0d0d0',
                                                                borderRadius: 3,
                                                                width: 20,
                                                                height: 20,
                                                                cursor: 'pointer',
                                                                fontSize: '11px',
                                                                color: '#666',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                padding: 0
                                                            }}
                                                            title="Limpiar"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div style={{ position: 'relative' }}>
                                                        <input
                                                            type="text"
                                                            placeholder="Escriba código o descripción..."
                                                            value={busqueda}
                                                            onChange={(e) => {
                                                                setBusqueda(e.target.value);
                                                                setMostrarResultados(e.target.value.length >= 2);
                                                            }}
                                                            onFocus={(e) => {
                                                                e.target.style.border = '2px solid #4a90e2';
                                                                busqueda.length >= 2 && setMostrarResultados(true);
                                                            }}
                                                            onBlur={(e) => {
                                                                e.target.style.border = 'none';
                                                                setTimeout(() => setMostrarResultados(false), 200);
                                                            }}
                                                            style={{
                                                                ...estiloInput,
                                                                border: 'none'
                                                            }}
                                                        />
                                                        {mostrarResultados && articulosFiltrados.length > 0 && (
                                                            <div style={{
                                                                position: 'absolute',
                                                                top: '100%',
                                                                left: 0,
                                                                right: 0,
                                                                background: '#fff',
                                                                border: '1px solid #a6a6a6',
                                                                maxHeight: 250,
                                                                overflowY: 'auto',
                                                                zIndex: 1000,
                                                                boxShadow: '2px 2px 5px rgba(0,0,0,0.2)'
                                                            }}>
                                                                {articulosFiltrados.map(art => (
                                                                    <div
                                                                        key={art.id}
                                                                        onClick={() => seleccionarArticulo(art)}
                                                                        style={{
                                                                            padding: '6px 8px',
                                                                            cursor: 'pointer',
                                                                            borderBottom: '1px solid #e0e0e0',
                                                                            fontSize: '13px'
                                                                        }}
                                                                        onMouseEnter={(e) => e.currentTarget.style.background = '#cce8ff'}
                                                                        onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}
                                                                    >
                                                                        <strong style={{ color: '#0066cc' }}>{art.codigo}</strong>
                                                                        {' - '}
                                                                        {art.nombre}
                                                                        <span style={{ color: '#666', marginLeft: '8px', fontSize: '12px' }}>
                                                                            ${art.precio.toFixed(2)}
                                                                        </span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                        {mostrarResultados && busqueda.length >= 2 && articulosFiltrados.length === 0 && (
                                                            <div style={{
                                                                position: 'absolute',
                                                                top: '100%',
                                                                left: 0,
                                                                right: 0,
                                                                background: '#fff',
                                                                border: '1px solid #a6a6a6',
                                                                padding: '8px',
                                                                zIndex: 1000,
                                                                color: '#666',
                                                                fontSize: '13px',
                                                                boxShadow: '2px 2px 5px rgba(0,0,0,0.2)'
                                                            }}>
                                                                No se encontraron resultados
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </td>
                                            <td style={estilosCelda}>
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={item.cantidad}
                                                    onChange={(e) => actualizarItem(index, 'cantidad', Number(e.target.value))}
                                                    onFocus={(e) => {
                                                        e.target.style.border = '2px solid #4a90e2';
                                                        e.target.select();
                                                    }}
                                                    onBlur={(e) => e.target.style.border = 'none'}
                                                    style={{
                                                        ...estiloInput,
                                                        textAlign: 'center'
                                                    }}
                                                />
                                            </td>
                                            <td style={estilosCelda}>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    min="0"
                                                    value={item.precio}
                                                    onChange={(e) => actualizarItem(index, 'precio', Number(e.target.value))}
                                                    onFocus={(e) => {
                                                        e.target.style.border = '2px solid #4a90e2';
                                                        e.target.select();
                                                    }}
                                                    onBlur={(e) => e.target.style.border = 'none'}
                                                    style={{
                                                        ...estiloInput,
                                                        textAlign: 'right'
                                                    }}
                                                />
                                            </td>
                                            <td style={{
                                                ...estilosCelda,
                                                padding: '6px 8px',
                                                textAlign: 'right',
                                                fontWeight: 600,
                                                background: '#f9f9f9',
                                                color: '#333'
                                            }}>
                                                ${item.subTotal?.toFixed(2) || '0.00'}
                                            </td>
                                            <td style={{
                                                padding: '4px',
                                                textAlign: 'center',
                                                borderBottom: '1px solid #e0e0e0',
                                                background: '#fafafa'
                                            }}>
                                                <button
                                                    type="button"
                                                    onClick={() => eliminarItem(index)}
                                                    style={{
                                                        background: '#fff',
                                                        border: '1px solid #d0d0d0',
                                                        borderRadius: 3,
                                                        width: 24,
                                                        height: 24,
                                                        cursor: 'pointer',
                                                        fontSize: '14px',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        padding: 0,
                                                        margin: '0 auto'
                                                    }}
                                                    title="Eliminar fila"
                                                >
                                                    ✕
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            <tfoot>
                                <tr style={{ 
                                    background: 'linear-gradient(180deg, #e8e8e8, #d0d0d0)',
                                    fontWeight: 'bold'
                                }}>
                                    <td colSpan={3} style={{ 
                                        padding: '10px 12px',
                                        textAlign: 'right',
                                        borderRight: '1px solid #c0c0c0',
                                        borderBottom: '1px solid #c0c0c0',
                                        fontSize: '14px',
                                        color: '#333'
                                    }}>
                                        TOTAL GENERAL:
                                    </td>
                                    <td style={{ 
                                        padding: '10px 12px',
                                        textAlign: 'right',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        color: '#000',
                                        borderRight: '1px solid #c0c0c0',
                                        borderBottom: '1px solid #c0c0c0'
                                    }}>
                                        ${remito.total.toFixed(2)}
                                    </td>
                                    <td style={{
                                        borderBottom: '1px solid #c0c0c0'
                                    }}></td>
                                </tr>
                            </tfoot>
                        </table>
                        </div>
                </div>

                {/* Botones de acción */}
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        style={{
                            background: '#007bff', color: '#fff', border: 'none',
                            padding: '0.6rem 1.5rem', borderRadius: 6, cursor: 'pointer',
                            fontWeight: 600, fontSize: '1rem'
                        }}
                    >
                        {remito.id ? 'Actualizar Remito' : 'Crear Remito'}
                    </button>
                    {onSuccess && (
                        <button
                            type="button"
                            onClick={() => onSuccess()}
                            style={{
                                background: '#6c757d', color: '#fff', border: 'none',
                                padding: '0.6rem 1.5rem', borderRadius: 6, cursor: 'pointer'
                            }}
                        >
                            Cancelar
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
