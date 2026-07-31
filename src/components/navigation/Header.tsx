import React from 'react';

interface Props {
  user?: {
    name?: string;
    email?: string;
  };
  onLogout: () => void;
}

const Header: React.FC<Props> = ({ user, onLogout }) => {
  // Extrae las iniciales del nombre (Ej: "Gerencia Vicnell" -> "GV")
  const getInitials = (name?: string) => {
    if (!name) return 'VN';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      
      {/* Sección Izquierda: Título o Miga de pan simple */}
      <div className="flex items-center gap-4">
        <div>
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wider">
            Portal Corporativo
          </h2>
          <p className="text-xs text-gray-500 hidden sm:block">
            Gestión integral de cotizaciones y almacenes
          </p>
        </div>
      </div>

      {/* Sección Derecha: Perfil de Usuario y Logout */}
      <div className="flex items-center gap-4">
        
        {/* Badge del Usuario */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center border border-blue-200 shadow-inner">
            {getInitials(user?.name)}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-gray-800 leading-none">
              {user?.name || 'Administrador'}
            </p>
            <p className="text-[11px] text-gray-500 mt-0.5 leading-none truncate max-w-[150px]">
              {user?.email || 'admin@vicnell.com'}
            </p>
          </div>
        </div>

        {/* Botón de Cerrar Sesión */}
        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-xs font-semibold text-red-600 hover:text-white bg-red-50 hover:bg-red-600 px-3 py-2 rounded-lg transition-all duration-200 border border-red-100 hover:border-transparent hover:shadow-md"
          title="Cerrar sesión segura"
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="hidden sm:inline">Salir</span>
        </button>

      </div>

    </header>
  );
};

export default Header;