import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

interface Props {
  isAuthenticated: boolean;
  redirectPath?: string;
}

const ProtectedRoute: React.FC<Props> = ({ 
  isAuthenticated, 
  redirectPath = '/login' 
}) => {
  if (!isAuthenticated) {
    // Si no hay sesión válida, lo expulsamos al Login sin dejar historial del navegador
    return <Navigate to={redirectPath} replace />;
  }

  // Si es válido, renderiza el Layout y la ruta solicitada
  return <Outlet />;
};

export default ProtectedRoute;