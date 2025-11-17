import React, { useEffect, useState } from "react";
import { usuarioService } from "./usuarioService.js";
import type { Usuario } from "./types.js";

export const ListaUsuarios: React.FC = () => {
	const [usuarios, setUsuarios] = useState<Usuario[]>([]);
	const [loading, setLoading] = useState(false);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [formData, setFormData] = useState<Usuario>({ nombre: "", email: "" });

	const loadUsuarios = async () => {
		setLoading(true);
		try {
			const response = await usuarioService.search();
			setUsuarios(response.data);
		} catch (error) {
			console.error("Error al cargar usuarios:", error);
			alert("Error al cargar usuarios");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadUsuarios();
	}, []);

	const handleEdit = (usuario: Usuario) => {
		setEditingId(usuario.id!);
		setFormData({ nombre: usuario.nombre, email: usuario.email });
	};

	const handleDelete = async (id: number) => {
		if (!confirm("¿Confirma eliminar este usuario?")) return;
		try {
			await usuarioService.delete(id);
			await loadUsuarios();
		} catch (error) {
			console.error("Error al eliminar:", error);
			alert("Error al eliminar usuario");
		}
	};

	const handleSave = async () => {
		if (!formData.nombre.trim() || !formData.email.trim()) {
			alert("Complete todos los campos");
			return;
		}
		try {
			if (editingId) {
				await usuarioService.update(editingId, formData);
			} else {
				await usuarioService.create(formData);
			}
			setEditingId(null);
			setFormData({ nombre: "", email: "" });
			await loadUsuarios();
		} catch (error) {
			console.error("Error al guardar:", error);
			alert("Error al guardar usuario");
		}
	};

	const handleCancel = () => {
		setEditingId(null);
		setFormData({ nombre: "", email: "" });
	};

	return (
		<div style={{ padding: "20px" }}>
			<h2>Usuarios</h2>

			{/* Formulario */}
			<div style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ccc", borderRadius: "5px", backgroundColor: "#f9f9f9" }}>
				<h3>{editingId ? "Editar Usuario" : "Nuevo Usuario"}</h3>
				<div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
					<input
						type="text"
						placeholder="Nombre"
						value={formData.nombre}
						onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
						style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
					/>
					<input
						type="email"
						placeholder="Email"
						value={formData.email}
						onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
							<th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "left" }}>Email</th>
							<th style={{ padding: "10px", border: "1px solid #ddd", textAlign: "center" }}>Acciones</th>
						</tr>
					</thead>
					<tbody>
						{usuarios.map((usuario) => (
							<tr key={usuario.id}>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{usuario.id}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{usuario.nombre}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd" }}>{usuario.email}</td>
								<td style={{ padding: "10px", border: "1px solid #ddd", textAlign: "center" }}>
									<button onClick={() => handleEdit(usuario)} style={{ marginRight: "5px", padding: "5px 10px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
										Editar
									</button>
									<button onClick={() => handleDelete(usuario.id!)} style={{ padding: "5px 10px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "3px", cursor: "pointer" }}>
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
