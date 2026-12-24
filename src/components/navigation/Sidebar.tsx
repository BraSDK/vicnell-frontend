import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Calculator, List, Layers, Box, Ruler, Scissors, Building2, Briefcase, Printer } from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  companyName?: string;
  role?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  collapsed, 
  onToggle, 
  companyName = 'Vicnell', 
  role = 'Administrador' 
}) => {
  const location = useLocation();
  
  // Estado para controlar qué acordeones están abiertos
  // Por defecto abrimos "Gestión de Materiales" si estamos en alguna de sus rutas
const [menusAbiertos, setMenusAbiertos] = useState<Record<string, boolean>>({
  'Gestión de Materiales':
    location.pathname.includes('materiales') ||
    location.pathname.includes('medidas-personalizadas')
});

  const toggleSubMenu = (label: string) => {
    // Si el sidebar está colapsado y hacen clic en el icono, lo expandimos automáticamente
    if (collapsed) {
      onToggle();
    }
    setMenusAbiertos(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  // Nueva estructura de navItems soportando subItems
  const navItems = [
    {
      to: '/',
      label: 'Dashboard',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
    },
    {
      to: '/clientes',
      label: 'Clientes',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
    },
    {
      label: 'Proveedores',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
      subItems: [
        { to: '/proveedores', label: 'Proveedores', icon: <Building2  size={18} /> },
        { to: '/servicios', label: 'Prov. Servicios', icon: <Briefcase size={18} /> },
      ]
    },
    // --- ACORDEÓN DE MATERIALES ---
    {
      label: 'Gestión de Materiales',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>,
      subItems: [
        { to: '/tipos-materiales', label: 'Tipos (Categorías)', icon: <Layers size={18} /> },
        { to: '/materiales', label: 'Materiales Base', icon: <Box size={18} /> },
        { to: '/medidas-materiales', label: 'Medidas y Costos', icon: <Ruler size={18} /> },
        { to: '/medidas-personalizadas', label: 'Medidas Personalizadas', icon: <Scissors size={18} /> },
      ]
    },
    {
      label: 'Catálogos y Configuración',
      // SVG de engranajes (Settings/Config)
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      subItems: [
        // ... Aquí probablemente vayan tus rutas de /clientes, /proveedores, /materiales ...
        { 
          to: '/maquinas',
          label: 'Máquinas y Formatos', 
          icon: <Printer size={18} /> 
        },
      ]
    },
    // -----------------------------
    {
      label: 'Gestión de Cotizaciones',
      // SVG de un documento/factura para representar finanzas y tratos
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      subItems: [
        { 
          to: '/cotizaciones', // O la ruta donde tengas el motor de cotizaciones
          label: 'Nueva Cotización', 
          icon: <Calculator size={18} /> 
        },
        { 
          to: '/historial-cotizaciones', // O la ruta de tu nueva tabla
          label: 'Historial y Estados', 
          icon: <List size={18} /> 
        },
      ]
    },
    {
      to: '/ordenes-trabajo',
      label: 'Órdenes de Trabajo',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
    },
    {
      to: '/inventario',
      label: 'Control Almacén',
      icon: <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
    },
  ];

  return (
    <aside className={`bg-slate-900 text-slate-300 h-screen flex flex-col transition-all duration-300 ease-in-out border-r border-slate-800 flex-shrink-0 select-none ${
      collapsed ? 'w-20' : 'w-64'
    }`}>
      
      {/* Cabecera / Identidad de Marca */}
      <div className="h-16 flex items-center px-4 border-b border-slate-800/80 flex-shrink-0">
        {collapsed ? (
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-black text-white text-lg mx-auto shadow-md shadow-blue-500/20">
            VN
          </div>
        ) : (
          <div className="flex items-center gap-3 overflow-hidden px-1">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center font-black text-white text-lg flex-shrink-0 shadow-md">
              VN
            </div>
            <div className="overflow-hidden">
              <h1 className="text-white font-bold text-sm tracking-tight truncate leading-tight">
                {companyName}
              </h1>
              <p className="text-xs text-slate-400 font-medium capitalize truncate">
                {role.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Menú de Navegación con soporte para Acordeón */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          
          // Si tiene subItems, renderizamos un acordeón
          if (item.subItems) {
            const isOpen = menusAbiertos[item.label];
            // Verificamos si alguna subRuta está activa para resaltar el padre
            const isAnyChildActive = item.subItems.some(sub => location.pathname === sub.to);

            return (
              <div key={item.label} className="space-y-1">
                <button
                  onClick={() => toggleSubMenu(item.label)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isAnyChildActive
                      ? 'bg-slate-800/80 text-white' 
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`}
                >
                  {item.icon}
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left truncate">{item.label}</span>
                      <svg 
                        className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
                        fill="none" viewBox="0 0 24 24" stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </>
                  )}
                </button>
                
                {/* Opciones del Acordeón (Solo visibles si no está colapsado y está abierto) */}
                {!collapsed && (
                  <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 mt-1' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      {/* py-2 da aire arriba y abajo; space-y-1.5 separa los botones entre sí; pl-10 los alinea mejor con el icono padre */}
                      <div className="pl-6 pr-2 py-2 space-y-1">
                        {item.subItems.map((sub) => (
                          <NavLink
                            key={sub.to}
                            to={sub.to}
                            className={({ isActive }) =>
                              // gap-3 separa el icono del texto; py-2.5 hace el botón más cómodo de clickear
                              `flex items-center gap-3 w-full px-2.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                isActive
                                  ? 'bg-[oklch(0.64_0.14_231.02)] text-white shadow-md shadow-blue-600/20'
                                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                {/* flex-shrink-0 evita que el SVG se aplaste, w-5 flex items-center centra el icono en su bloque */}
                                <span className={`flex items-center justify-center flex-shrink-0 w-5 transition-colors duration-200 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
                                  {sub.icon}
                                </span>
                                <span className="truncate">{sub.label}</span>
                              </>
                            )}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          // Si NO tiene subItems, renderizamos el NavLink normal
          return (
            <NavLink
              key={item.to}
              to={item.to!}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-[oklch(0.64_0.14_231.02)] text-white font-semibold shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`
              }
            >
              {item.icon}
              {!collapsed && (
                <span className="truncate transition-opacity duration-200">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Botón de Colapso Footer */}
      <div className="p-3 border-t border-slate-800/80 flex-shrink-0">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center h-10 rounded-xl bg-slate-950/50 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors duration-200"
          title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        >
          {collapsed ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
              <span>Colapsar panel</span>
            </div>
          )}
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;