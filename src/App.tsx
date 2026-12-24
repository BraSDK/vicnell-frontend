import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import api from './api/axios';
import Layout from './components/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Importación de tus pantallas principales
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Proveedores from './pages/Proveedores';
import Servicios from './pages/Servicios';
import MedidaMateriales from './pages/MedidasMateriales';
import TipoMateriales from './pages/TiposMateriales';
import Materiales from './pages/Materiales';
import Maquinas from './pages/Maquinas';
import Cotizaciones from './pages/Cotizaciones';
import ListadoCotizaciones from './pages/ListadoCotizaciones';
import OrdenesTrabajo from './pages/OrdenesTrabajo';
import DetalleOrdenTrabajo from './pages/DetalleOrdenTrabajo';
import MedidasPersonalizadas from './pages/MedidasPersonalizadas';
import Inventario from './pages/Inventario';


const App: React.FC = () => {
  // Estado para controlar la sesión globalmente
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loadingSession, setLoadingSession] = useState<boolean>(true);

  // Al abrir la página, verificamos si ya existe una sesión en localStorage
  useEffect(() => {
    const verificarSesion = async () => {
      const token = localStorage.getItem('vicnell_auth_token');

      if (!token) {
        setIsAuthenticated(false);
        setLoadingSession(false);
        return;
      }

      try {
        await api.get('/me');
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('vicnell_auth_token');
        localStorage.removeItem('vicnell_user_data');
        setIsAuthenticated(false);
      } finally {
        setLoadingSession(false);
      }
    };

    verificarSesion();
  }, []);

  // Función que se dispara cuando el Login es exitoso
  const handleLoginSuccess = (token: string, userData: any) => {
    setIsAuthenticated(true);
  };

  if (loadingSession) {
    return <div className="h-screen w-screen bg-slate-950 flex items-center justify-center text-slate-500">Cargando sistema...</div>;
  }
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública del Login */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/" replace /> 
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          } 
        />

        {/* RUTAS PROTEGIDAS DEL SISTEMA */}
        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="proveedores" element={<Proveedores />} />
            <Route path="servicios" element={<Servicios />} />
            <Route path="medidas-materiales" element={<MedidaMateriales />} />
            <Route path="medidas-personalizadas" element={<MedidasPersonalizadas />} />
            <Route path="tipos-materiales" element={<TipoMateriales />} />
            <Route path="materiales" element={<Materiales />} />
            <Route path="maquinas" element={<Maquinas />} />
            <Route path="cotizaciones" element={<Cotizaciones />} />
            <Route path="historial-cotizaciones" element={<ListadoCotizaciones />} />
            // Ejemplo de cómo debería quedar tu Router
            <Route path="/ordenes-trabajo" element={<OrdenesTrabajo />} />
            <Route path="/ordenes-trabajo/:id" element={<DetalleOrdenTrabajo />} />
            <Route path="inventario" element={<Inventario />} />
          </Route>
        </Route>

        {/* Cualquier ruta desconocida redirige a la raíz (que si no está logueado, lo mandará a /login) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;