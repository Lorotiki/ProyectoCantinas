import React, { useEffect, useState } from "react";
import { empleadoService } from "./empleadoService.js";
import type { Empleado } from "./types.js";

export const ListaEmpleados: React.FC = () => {
	const [empleados, setEmpleados] = useState<Empleado[]>([]);
	const [loading, setLoading] = useState(false);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [formData, setFormData] = useState<Empleado>({ nombre: "" });
	const [filterNombre, setFilterNombre] = useState("");

	const loadEmpleados = async () => {
		setLoading(true);
		try {
			const response = await empleadoService.search({ nombre: filterNombre });
			setEmpleados(response.data);
		} catch (error) {
			console.error("Error al cargar empleados:", error);
			alert("Error al cargar empleados");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadEmpleados();
	}, []);

	const handleEdit = (empleado: Empleado) => {
		setEditingId(empleado.id!);
		setFormData({ nombre: empleado.nombre });
	};

	const handleDelete = async (id: number) => {
		if (!confirm("¿Confirma eliminar este empleado?")) return;
		try {
			await empleadoService.delete(id);
			await loadEmpleados();
		} catch (error) {
			console.error("Error al eliminar:", error);
			alert("Error al eliminar empleado");
		}
	};

	const handleSave = async () => {
		if (!formData.nombre.trim()) {
			alert("Complete el nombre");
			return;
		}
		try {
			if (editingId) {
				await empleadoService.update(editingId, formData);
			} else {
				await empleadoService.create(formData);
			}
			setEditingId(null);
			setFormData({ nombre: "" });
			await loadEmpleados();
		} catch (error) {
			console.error("Error al guardar:", error);
			alert("Error al guardar empleado");
		}
	};

	const handleCancel = () => {
		setEditingId(null);
		setFormData({ nombre: "" });
	};

	const handleSearch = () => {
		loadEmpleados();
	};

	return (
		<div style={{ padding: "20px" }}>
			<h2>Empleados</h2>

			{/* Filtro de búsqueda */}
			<div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "5px", backgroundColor: "#f0f8ff" }}>
				<h3>Buscar Empleados</h3>
				<div style={{ display: "flex", gap: "10px" }}>
					<input
						type="text"
						placeholder="Nombre"
						value={filterNombre}
						onChange={(e) => setFilterNombre(e.target.value)}
						style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
					/>
					<button onClick={handleSearch} style={{ padding: "8px 16px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
						Buscar
					</button>
				</div>
			</div>

			{/* Formulario */}
			<div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "5px", backgroundColor: "#f9f9f9" }}>
				<h3>{editingId ? "Editar Empleado" : "Nuevo Empleado"}</h3>
				<div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
					<input
						type="text"
						placeholder="Nombre"
						value={formData.nombre}
						onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
						style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
					/>
				</div>
				<div style={{ display: "flex", gap: "10px" }}>
					<button onClick={handleSave} style={{ padding: "8px 16px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
						{editingId ? "Actualizar" : "Crear"}
					</button>
					{editingId && (
						<button onClick={handleCancel} style={{ padding: "8px 16px", backgroundColor: "#999", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
							Cancelar
						</button>
					)}
				</div>
			</div>

			{/* Lista */}
			{loading ? (
				<p>Cargando...</p>
			) : (
				<table style={{ width: "100%", borderCollapse: "collapse" }}>
					<thead>
						<tr style={{ backgroundColor: "#f0f0f0" }}>
							<th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>ID</th>
							<th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>Nombre</th>
							<th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "center" }}>Acciones</th>
						</tr>
					</thead>
					<tbody>
						{empleados.map((empleado) => (
							<tr key={empleado.id}>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{empleado.id}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{empleado.nombre}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd", textAlign: "center" }}>
									<button onClick={() => handleEdit(empleado)} style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
										Editar
									</button>
									<button onClick={() => handleDelete(empleado.id!)} style={{ padding: "5px 10px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
										Eliminar
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
};
