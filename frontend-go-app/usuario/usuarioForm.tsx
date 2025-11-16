import { useState } from "react";
import type { Usuario } from "./types.js";
import { usuarioService } from "./usuarioService.js";

export const UsuarioForm = ({ initialData, onSuccess }: { initialData?: Usuario | null; onSuccess?: () => void; }) => {
	const [notification, setNotification] = useState<{ show: boolean; message: string; type: 'success' | 'error'; }>({ show: false, message: '', type: 'success' });
	const showNotification = (message: string, type: 'success' | 'error') => {
		setNotification({ show: true, message, type });
		setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
	};

	const [usuario, setUsuario] = useState<Usuario>(() => initialData ? { ...initialData } : { nombre: '', email: '' });

	const handleSubmit = async () => {
		try {
			if (usuario.id) {
				await usuarioService.update(usuario.id, usuario);
				showNotification('Usuario actualizado correctamente', 'success');
			} else {
				await usuarioService.create(usuario);
				showNotification('Usuario creado correctamente', 'success');
				setUsuario({ nombre: '', email: '' });
			}
			setTimeout(() => onSuccess?.(), 800);
		} catch (err: any) {
			const msg = err?.response?.data?.error || 'Error al procesar el usuario';
			showNotification(msg, 'error');
		}
	};

	return (
		<div style={{ position: 'relative' }}>
			{notification.show && (
				<div style={{
					position: 'fixed', top: 20, right: 20, background: notification.type === 'success' ? '#4CAF50' : '#f44336',
					color: '#fff', padding: '0.9rem 1.3rem', borderRadius: 8, boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
					display: 'flex', gap: '0.6rem', alignItems: 'center', minWidth: 260, fontSize: '0.95rem', zIndex: 1000,
					animation: 'slideIn 0.3s ease-out'
				}}>
					<span style={{ fontSize: '1.2rem' }}>{notification.type === 'success' ? '✓' : '✕'}</span>
					<span>{notification.message}</span>
				</div>
			)}
			<form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} style={{
				background: '#fff', padding: '1.25rem 1.5rem', borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
				display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 480
			}}>
				<h3 style={{ margin: 0 }}>{usuario.id ? 'Editar Usuario' : 'Nuevo Usuario'}</h3>
				<div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
					<label style={{ fontWeight: '600' }}>Nombre</label>
					<input
						placeholder="Nombre del usuario"
						value={usuario.nombre}
						onChange={(e) => setUsuario({ ...usuario, nombre: e.target.value })}
						style={{ padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.95rem' }}
					/>
				</div>
				<div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
					<label style={{ fontWeight: '600' }}>Email</label>
					<input
						placeholder="email@ejemplo.com"
						value={usuario.email}
						onChange={(e) => setUsuario({ ...usuario, email: e.target.value })}
						type="email"
						style={{ padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.95rem' }}
					/>
				</div>
				<div style={{ display: 'flex', gap: '0.75rem' }}>
					<button type="submit" style={{
						background: '#007bff', color: '#fff', border: 'none', padding: '0.55rem 1.1rem', borderRadius: 6,
						cursor: 'pointer', fontWeight: 600
					}}>{usuario.id ? 'Actualizar' : 'Crear'}</button>
					{usuario.id && (
						<button type="button" onClick={() => setUsuario({ nombre: '', email: '' })} style={{
							background: '#6c757d', color: '#fff', border: 'none', padding: '0.55rem 1.1rem', borderRadius: 6,
							cursor: 'pointer'
						}}>Cancelar</button>
					)}
				</div>
			</form>
		</div>
	);
};
