import React, { useEffect, useState } from "react";
import { cantinaService } from "./cantinaService.js";
import type { Cantina } from "./types.js";

export const ListaCantinas: React.FC = () => {
	const [cantinas, setCantinas] = useState<Cantina[]>([]);
	const [loading, setLoading] = useState(false);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [formData, setFormData] = useState<Cantina>({ nombre: "" });
	const [filterNombre, setFilterNombre] = useState("");

	const loadCantinas = async () => {
		setLoading(true);
		try {
			const response = await cantinaService.search({ nombre: filterNombre });
			setCantinas(response.data);
		} catch (error) {
			console.error("Error al cargar cantinas:", error);
			alert("Error al cargar cantinas");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadCantinas();
	}, []);

	const handleEdit = (cantina: Cantina) => {
		setEditingId(cantina.id!);
		setFormData({ nombre: cantina.nombre });
	};

	const handleDelete = async (id: number) => {
		if (!confirm("¿Confirma eliminar esta cantina?")) return;
		try {
			await cantinaService.delete(id);
			await loadCantinas();
		} catch (error) {
			console.error("Error al eliminar:", error);
			alert("Error al eliminar cantina");
		}
	};

	const handleSave = async () => {
		if (!formData.nombre.trim()) {
			alert("Complete el nombre");
			return;
		}
		try {
			if (editingId) {
				await cantinaService.update(editingId, formData);
			} else {
				await cantinaService.create(formData);
			}
			setEditingId(null);
			setFormData({ nombre: "" });
			await loadCantinas();
		} catch (error) {
			console.error("Error al guardar:", error);
			alert("Error al guardar cantina");
		}
	};

	const handleCancel = () => {
		setEditingId(null);
		setFormData({ nombre: "" });
	};

	const handleSearch = () => {
		loadCantinas();
	};

	return (
		<div style={{ padding: "20px" }}>
			<h2>Cantinas</h2>

			{/* Filtro de búsqueda */}
			<div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "5px", backgroundColor: "#f0f8ff" }}>
				<h3>Buscar Cantinas</h3>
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
				<h3>{editingId ? "Editar Cantina" : "Nueva Cantina"}</h3>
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
						{cantinas.map((cantina) => (
							<tr key={cantina.id}>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{cantina.id}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{cantina.nombre}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd", textAlign: "center" }}>
									<button onClick={() => handleEdit(cantina)} style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
										Editar
									</button>
									<button onClick={() => handleDelete(cantina.id!)} style={{ padding: "5px 10px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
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
