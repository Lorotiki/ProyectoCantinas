import { useEffect, useState } from "react";
import type { RemitoHead } from "./types.js";
import { remitoService } from "./remitoService.js";
import { RemitoForm } from "./remitoForm.js";

export const RemitoGrid = () => {
    const [remitos, setRemitos] = useState<RemitoHead[]>([]);
    const [modoFormulario, setModoFormulario] = useState<{
        tipo: "nuevo" | "editar" | null;
        remito?: RemitoHead;
    }>({ tipo: null });
    const [loading, setLoading] = useState(false);

    const abrirNuevo = () => {
        setModoFormulario({ tipo: "nuevo" });
    };

    const abrirEdicion = (remito: RemitoHead) => {
        setModoFormulario({ tipo: "editar", remito });
    };

    const cerrarFormulario = () => {
        setModoFormulario({ tipo: null });
        listarRemitos();
    };

    const listarRemitos = async () => {
        setLoading(true);
        try {
            const res = await remitoService.getAll();
            setRemitos(res.data || []);
        } catch (error) {
            console.error("Error al cargar remitos:", error);
            alert("Error al cargar los remitos.");
        } finally {
            setLoading(false);
        }
    };

    const eliminarRemito = async (id: number) => {
        if (confirm("¿Está seguro de eliminar este remito?")) {
            try {
                await remitoService.delete(id);
                listarRemitos();
            } catch (error) {
                alert("Error al eliminar el remito.");
            }
        }
    };

    const descargar = async (id: number, formato: 'pdf' | 'txt') => {
        try {
            const res = formato === 'pdf'
                ? await remitoService.downloadPdf(id)
                : await remitoService.downloadTxt(id);

            const blob = new Blob([
                res.data
            ], { type: formato === 'pdf' ? 'application/pdf' : 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `remito_${id}.${formato}`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error al descargar:', error);
            alert('No se pudo descargar el archivo');
        }
    };

    useEffect(() => {
        listarRemitos();
    }, []);

    const formatearFecha = (fecha: Date | string) => {
        const d = typeof fecha === 'string' ? new Date(fecha) : fecha;
        return d.toLocaleDateString('es-AR');
    };

    return (
        <div style={{ padding: '1.5rem' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem'
            }}>
                <h2 style={{ margin: 0 }}>📋 Gestión de Remitos</h2>
                <button
                    onClick={abrirNuevo}
                    style={{
                        background: '#28a745',
                        color: '#fff',
                        padding: '0.6rem 1.2rem',
                        border: 'none',
                        borderRadius: 6,
                        cursor: 'pointer',
                        fontWeight: 600,
                        fontSize: '0.95rem'
                    }}
                >
                    + Nuevo Remito
                </button>
            </div>

            {/* Formulario de creación/edición */}
            {modoFormulario.tipo && (
                <div style={{
                    marginBottom: '2rem',
                    padding: '1.5rem',
                    background: '#f8f9fa',
                    borderRadius: 8,
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <RemitoForm
                        initialData={modoFormulario.remito || null}
                        onSuccess={cerrarFormulario}
                    />
                    <button
                        onClick={cerrarFormulario}
                        style={{
                            marginTop: '1rem',
                            background: '#6c757d',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 6,
                            padding: '0.5rem 1rem',
                            cursor: 'pointer'
                        }}
                    >
                        Cerrar
                    </button>
                </div>
            )}

            {/* Lista de remitos */}
            <div style={{
                background: '#fff',
                borderRadius: 8,
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                overflow: 'hidden'
            }}>
                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                        Cargando remitos...
                    </div>
                ) : remitos.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>
                        No hay remitos registrados. Presione "Nuevo Remito" para crear uno.
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8f9fa' }}>
                                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                                    Nro
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                                    Fecha
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                                    Empleado
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>
                                    Cantina
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'right', borderBottom: '2px solid #dee2e6' }}>
                                    Items
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'right', borderBottom: '2px solid #dee2e6' }}>
                                    Total
                                </th>
                                <th style={{ padding: '0.75rem', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {remitos.map((remito) => (
                                <tr key={remito.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                    <td style={{ padding: '0.75rem' }}>#{remito.id}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        {formatearFecha(remito.fecha)}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        {remito.empleado?.nombre || '-'}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        {remito.cantina?.nombre || '-'}
                                    </td>
                                    <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                                        {remito.items?.length || 0}
                                    </td>
                                    <td style={{ padding: '0.75rem', textAlign: 'right', fontWeight: 600 }}>
                                        ${remito.total.toFixed(2)}
                                    </td>
                                    <td style={{ padding: '0.75rem', textAlign: 'center' }}>
                                        <button
                                            onClick={() => abrirEdicion(remito)}
                                            style={{
                                                background: '#ffc107',
                                                color: '#000',
                                                border: 'none',
                                                borderRadius: 4,
                                                padding: '0.4rem 0.8rem',
                                                marginRight: '0.5rem',
                                                cursor: 'pointer'
                                            }}
                                            title="Editar"
                                        >
                                            ✏️
                                        </button>
                                        <button
                                            onClick={() => eliminarRemito(remito.id!)}
                                            style={{
                                                background: '#dc3545',
                                                color: '#fff',
                                                border: 'none',
                                                borderRadius: 4,
                                                padding: '0.4rem 0.8rem',
                                                cursor: 'pointer',
                                                marginRight: '0.5rem'
                                            }}
                                            title="Eliminar"
                                        >
                                            🗑️
                                        </button>
                                        <button
                                            onClick={() => descargar(remito.id!, 'pdf')}
                                            style={{
                                                background: '#17a2b8',
                                                color: '#fff',
                                                border: 'none',
                                                borderRadius: 4,
                                                padding: '0.4rem 0.8rem',
                                                cursor: 'pointer',
                                                marginRight: '0.5rem'
                                            }}
                                            title="Descargar PDF"
                                        >
                                            ⬇️ PDF
                                        </button>
                                        <button
                                            onClick={() => descargar(remito.id!, 'txt')}
                                            style={{
                                                background: '#6c757d',
                                                color: '#fff',
                                                border: 'none',
                                                borderRadius: 4,
                                                padding: '0.4rem 0.8rem',
                                                cursor: 'pointer'
                                            }}
                                            title="Descargar TXT"
                                        >
                                            ⬇️ TXT
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};
