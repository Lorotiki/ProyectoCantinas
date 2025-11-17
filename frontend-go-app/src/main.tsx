import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { ListaArticulos } from '../articulo/articuloList.js'
import { ListaEmpleados } from '../empleado/empleadoList.js'
import { ListaUsuarios } from '../usuario/usuarioList.js'
import { ListaCantinas } from '../cantina/cantinaList.js'
import { RemitoGrid } from '../remito/remitoGrid.js'
import { AuthProvider, useAuth } from '../auth/authContext.js'
import { LoginPage } from '../auth/loginPage.js'

type MenuOption = 'remito' | 'articulos' | 'empleados' | 'usuarios' | 'cantinas';

const AppContent = () => {
    const [activeTab, setActiveTab] = useState<MenuOption>('remito');
    const { user, logout, isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <LoginPage />;
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'remito':
                return <RemitoGrid />;
            case 'articulos':
                return <ListaArticulos />;
            case 'empleados':
                return <ListaEmpleados />;
            case 'usuarios':
                return <ListaUsuarios />;
            case 'cantinas':
                return <ListaCantinas />;
            default:
                return null;
        }
    };

    const getTabStyle = (tab: MenuOption) => ({
        padding: '1rem 2rem',
        border: 'none',
        backgroundColor: activeTab === tab ? '#007bff' : '#f8f9fa',
        color: activeTab === tab ? 'white' : '#333',
        cursor: 'pointer',
        borderBottom: activeTab === tab ? '3px solid #0056b3' : '3px solid transparent',
        transition: 'all 0.3s ease',
        fontSize: '1rem',
        fontWeight: activeTab === tab ? 'bold' : 'normal',
    });

    return (
        <div>
            {/* Barra de navegación */}
            <nav style={{
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                marginBottom: '2rem',
                position: 'sticky',
                top: 0,
                zIndex: 100
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 1rem'
                }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                            onClick={() => setActiveTab('remito')}
                            style={getTabStyle('remito')}
                        >
                            📋 Remito
                        </button>
                    <button 
                        onClick={() => setActiveTab('articulos')}
                        style={getTabStyle('articulos')}
                    >
                        📦 Artículos
                    </button>
                    <button 
                        onClick={() => setActiveTab('empleados')}
                        style={getTabStyle('empleados')}
                    >
                        👥 Empleados
                    </button>
                    <button 
                        onClick={() => setActiveTab('usuarios')}
                        style={getTabStyle('usuarios')}
                    >
                        👤 Usuarios
                    </button>
                        <button 
                            onClick={() => setActiveTab('cantinas')}
                            style={getTabStyle('cantinas')}
                        >
                            🏪 Cantinas
                        </button>
                    </div>
                    
                    {/* Info de usuario y logout */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#666', fontSize: '14px' }}>
                            👤 {user?.nombre}
                        </span>
                        <button
                            onClick={logout}
                            style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </nav>

            {/* Contenido principal */}
            <div className="container">
                {renderContent()}
            </div>
        </div>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)