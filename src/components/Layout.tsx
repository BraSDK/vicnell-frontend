import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './navigation/Sidebar';
import Header from './navigation/Header';
import api from '../api/axios';

 const Layout: React.FC = () => {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState<boolean>(false);

  // Leer los datos del usuario logueado en el Login.tsx
  const userDataString = localStorage.getItem('vicnell_user_data');
  const user = userDataString ? JSON.parse(userDataString) : { name: 'Gerencia Vicnell', email: 'admin@vicnell.com' };

  // Cierre de sesión conectando al backend
  const handleLogout = async () => {
    try {
      await api.post('/logout'); // Revoca el token en MySQL
    } catch (error) {
      console.error('Error al notificar cierre al servidor:', error);
    } finally {
      // Limpieza local obligatoria aunque falle la red
      localStorage.removeItem('vicnell_auth_token');
      localStorage.removeItem('vicnell_user_data');
      navigate('/login', { replace: true });
    }
  };

  return(
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 font-sans antialiased">
      
      {/* Barra Lateral Izquierda */}
      <Sidebar 
        collapsed={collapsed} 
        onToggle={() => setCollapsed(!collapsed)} 
        companyName="Vicnell"
        role="Gerencia Comercial"
      />

      {/* Contenedor Principal Derecha */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Barra Superior Fija */}
        <Header user={user} onLogout={handleLogout} />

        {/* Área de Contenido Dinámico (Tablas, Cotizaciones, etc.) */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
        
      </div>

    </div>
  );
};

export default Layout; // <-- Esto es lo que soluciona el error