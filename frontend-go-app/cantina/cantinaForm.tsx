import { useState } from "react";
import type { Cantina } from "./types.js";
import { cantinaService } from "./cantinaService.js";

export const CantinaForm = ({ initialData, onSuccess }: {
	initialData?: Cantina | null;
	onSuccess?: () => void;
}) => {
	const [notification, setNotification] = useState<{ 
        show: boolean; 
        message: string; 
        type: 'success' | 'error'; }>({
            show: false, message: '', type: 'success' 
        });

	const showNotification = (message: string, type: 'success' | 'error') => {
		setNotification({ show: true, message, type });
		setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 3000);
	};

	const [cantina, setCantina] = useState<Cantina>(() => {
		if (initialData) return { ...initialData };
		return { nombre: '' };
	});

	const handleSubmit = async () => {
		try {
			if (cantina.id) {
				await cantinaService.update(cantina.id, cantina);
				showNotification('Cantina actualizada correctamente', 'success');
			} else {
				await cantinaService.create(cantina);
				showNotification('Cantina creada correctamente', 'success');
				setCantina({ nombre: '' });
			}
			setTimeout(() => onSuccess?.(), 800);
		} catch (err: any) {
			const msg = err?.response?.data?.error || 'Error al procesar la cantina';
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
				<h3 style={{ margin: 0 }}>{cantina.id ? 'Editar Cantina' : 'Nueva Cantina'}</h3>
				<div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
					<label style={{ fontWeight: '600' }}>Nombre</label>
					<input
						placeholder="Nombre de la cantina"
						value={cantina.nombre}
						onChange={(e) => setCantina({ ...cantina, nombre: e.target.value })}
						style={{ padding: '0.55rem 0.7rem', borderRadius: 6, border: '1px solid #ccc', fontSize: '0.95rem' }}
					/>
				</div>
				<div style={{ display: 'flex', gap: '0.75rem' }}>
					<button type="submit" style={{
						background: '#007bff', color: '#fff', border: 'none', padding: '0.55rem 1.1rem', borderRadius: 6,
						cursor: 'pointer', fontWeight: 600
					}}>{cantina.id ? 'Actualizar' : 'Crear'}</button>
					{cantina.id && (
						<button type="button" onClick={() => setCantina({ nombre: '' })} style={{
							background: '#6c757d', color: '#fff', border: 'none', padding: '0.55rem 1.1rem', borderRadius: 6,
							cursor: 'pointer'
						}}>Cancelar</button>
					)}
				</div>
			</form>
		</div>
	);
};
