import { useEffect, useState } from "react";
import type { Articulo } from "./types.js";
import { articuloService } from "./articuloService.js";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import { ArticuloForm } from "./articuloForm.js";

export const ListaArticulos = () => {
    const [articulos, setArticulos] = useState<Articulo[]>([]);
    const [codigo, setCodigo] = useState("");
    const [nombre, setNombre] = useState("");
    const [modoFormulario, setModoFormulario] = useState<{
        tipo: "nuevo" | "editar" | null;
        articulo?: Articulo;
    }>({ tipo: null });

    const abrirNuevo = () => {
        setModoFormulario({ tipo: "nuevo" });
    };

    const abrirEdicion = (articulo: Articulo) => {
        setModoFormulario({ 
            tipo: "editar", 
            articulo 
        });
    };

    const cerrarFormulario = () => {
        setModoFormulario({ tipo: null });
        listarArticulos();
    };

    const listarArticulos = async () => {
        try {
            // Procesar filtros para búsqueda flexible
            const filtros: any = {};
            if (codigo) {
                filtros.codigo = codigo;
            }
            if (nombre) {
                filtros.nombre = nombre;
            }
            console.log("Filtros enviados:", filtros);
            const res = await articuloService.search(filtros);
            console.log("Respuesta completa:", res);
            console.log("Datos recibidos:", res.data);
            console.log("Tipo de datos:", typeof res.data);
            console.log("Es array?:", Array.isArray(res.data));
            
            let data = res.data;
            
            // Si data es un objeto con propiedades, intentar extraer el array
            if (data && typeof data === 'object' && !Array.isArray(data)) {
                console.log("Data es un objeto, buscando array dentro...");
                // Puede que venga como { resultados: [...] } o similar
                if ('resultados' in data) {
                    data = (data as any).resultados;
                    console.log("Extrayendo 'resultados':", data);
                } else if ('data' in data) {
                    data = (data as any).data;
                    console.log("Extrayendo 'data':", data);
                }
            }
            
            if (typeof data === "string") {
                console.log("Data es string, parseando...");
                try {
                    data = JSON.parse(data);
                } catch {
                    data = [];
                }
            }
            
            if (Array.isArray(data)) {
                console.log("Seteando artículos:", data.length, "items");
                setArticulos(data);
            } else {
                console.log("Data no es array, seteando vacio");
                setArticulos([]);
            }
        } catch (error) {
            console.error("Error al cargar articulos:", error);
            alert("Error al cargar los articulos.");
            setArticulos([]);
        }
    };

    const EliminaArticulo = async (id: number) => {
        if (confirm("Esta seguro que desea eliminar el articulo?")){
            await articuloService.delete(id);
            listarArticulos();
        }
    }

    useEffect(()=> {
        listarArticulos();
    }, []);

    // Componente debe devolver JSX
    return (
    <div>
        <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: "1rem"
        }}>
            <h2>Buscar artículos</h2>
            <button 
                onClick={abrirNuevo}
                style={{ 
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '8px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Nuevo Artículo
            </button>
        </div>

        {/* Formulario de artículo entre botón y grilla */}
        {modoFormulario.tipo === "nuevo" && (
            <div style={{
                marginBottom: '2rem',
                padding: '1.5rem',
                backgroundColor: '#f8f9fa',
                borderRadius: '4px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>
                    Nuevo artículo
                </h3>
                <ArticuloForm
                    initialData={null}
                    onSuccess={cerrarFormulario}
                />
                <button
                    onClick={cerrarFormulario}
                    style={{
                        marginTop: '1rem',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '0.5rem 1rem',
                        cursor: 'pointer'
                    }}
                >
                    Cerrar
                </button>
            </div>
        )}
        <div style={{ 
            marginBottom: "1rem",
            padding: "1rem",
            backgroundColor: "#f5f5f5",
            borderRadius: "4px"
        }}>
            <div style={{ 
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center'
            }}>
                <input
                    placeholder="Código"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    style={{ 
                        padding: '8px',
                        borderRadius: '4px',
                        border: '1px solid #ccc'
                    }}
                />
                <input
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    style={{ 
                        padding: '8px',
                        borderRadius: '4px',
                        border: '1px solid #ccc'
                    }}
                />
                <button 
                    onClick={listarArticulos}
                    style={{ 
                        backgroundColor: '#007bff',
                        color: 'white',
                        padding: '8px 16px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Buscar
                </button>
            </div>
        </div>

        {/* Tabla de artículos */}
        <div style={{
            backgroundColor: 'white',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            marginBottom: '2rem'
        }}>
            <table style={{
                width: '100%',
                borderCollapse: 'collapse'
            }}>
                <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Código</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Nombre</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Precio</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6' }}>Activo</th>
                        <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {Array.isArray(articulos) && articulos.map((articulo) => (
                        modoFormulario.tipo === "editar" && modoFormulario.articulo?.id === articulo.id ? (
                            <tr key={articulo.id} style={{ borderBottom: '1px solid #dee2e6', backgroundColor: '#f8f9fa' }}>
                                <td colSpan={5}>
                                    <ArticuloForm
                                        initialData={modoFormulario.articulo ?? null}
                                        onSuccess={cerrarFormulario}
                                    />
                                    <button
                                        onClick={cerrarFormulario}
                                        style={{
                                            marginTop: '1rem',
                                            backgroundColor: '#dc3545',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            padding: '0.5rem 1rem',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Cerrar
                                    </button>
                                </td>
                            </tr>
                        ) : (
                            <tr key={articulo.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                <td style={{ padding: '12px' }}>{articulo.codigo}</td>
                                <td style={{ padding: '12px' }}>{articulo.nombre}</td>
                                <td style={{ padding: '12px' }}>{articulo.precio}</td>
                                <td style={{ padding: '12px' }}>{articulo.activo ? "Sí" : "No"}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                    <button 
                                        onClick={() => abrirEdicion(articulo)}
                                        style={{ 
                                            backgroundColor: '#ffc107',
                                            color: '#000',
                                            border: 'none',
                                            borderRadius: '4px',
                                            padding: '6px 12px',
                                            marginRight: '8px',
                                            cursor: 'pointer'
                                        }}
                                        title="Editar artículo"
                                    >
                                        <FaEdit/>
                                    </button>
                                    <button 
                                        onClick={() => EliminaArticulo(articulo.id!)}
                                        style={{ 
                                            backgroundColor: '#dc3545',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            padding: '6px 12px',
                                            cursor: 'pointer'
                                        }}
                                        title="Eliminar artículo"
                                    >
                                        <FaTrash/>
                                    </button>
                                </td>
                            </tr>
                        )
                    ))}
                </tbody>
            </table>
        </div>

        {/* Formulario de artículo */}
        {/* Eliminado: el formulario de edición solo se muestra en la fila */}
        </div>
    );
}; 