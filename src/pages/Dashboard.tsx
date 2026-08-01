import React from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { useNavigate } from 'react-router-dom';
import TarjetaMetrica from '../components/dashboard/TarjetaMetrica';
import TablaCotizacionesRecientes from '../components/dashboard/TablaCotizacionesRecientes';

const Dashboard: React.FC = () => {
  const { metricas, cotizacionesRecientes, loading } = useDashboard();
  const navigate = useNavigate();

  // Esqueleto visual mientras cargan los 4 endpoints
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 bg-gray-200 rounded-lg w-1/3"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
        <div className="h-80 bg-gray-200 rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="fade-in space-y-6">
      
      {/* Cabecera del Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Panel de Control Comercial</h2>
          <p className="text-gray-500 text-sm mt-0.5">Resumen operativo general — Sistema Corporativo Vicnell</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/cotizaciones')}
            style={{ background: 'var(--color-primary, #1F3A8C)' }}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white shadow-sm hover:opacity-90 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Nueva Cotización</span>
          </button>
        </div>
      </div>

      {/* Grid de 4 Tarjetas KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TarjetaMetrica
          titulo="Cartera de Clientes"
          valor={metricas.totalClientes}
          subtitulo="Empresas registradas"
          colorBorde="border-blue-600"
          icono={<svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
        />

        <TarjetaMetrica
          titulo="Directorio Proveedores"
          valor={metricas.totalProveedores}
          subtitulo="Abastecimiento activo"
          colorBorde="border-emerald-600"
          icono={<svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        />

        <TarjetaMetrica
          titulo="Maestro de Ítems"
          valor={metricas.ordenesPendientes}
          subtitulo="Insumos y maquilas"
          colorBorde="border-purple-600"
          icono={<svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
        />

        <TarjetaMetrica
          titulo="Cotizaciones Pendientes"
          valor={metricas.cotizacionesPendientes}
          subtitulo={`S/. ${metricas.montoTotalCotizado.toFixed(2)} proyectados`}
          colorBorde="border-amber-500"
          icono={<svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
      </div>

      {/* Sección Inferior: Tabla y Accesos Rápidos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Tabla de Cotizaciones Recientes (2/3 de ancho) */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Últimas Cotizaciones Emitidas</h3>
            <button
              onClick={() => navigate('/cotizaciones')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition"
            >
              Ver historial completo →
            </button>
          </div>
          <TablaCotizacionesRecientes cotizaciones={cotizacionesRecientes} loading={loading} />
        </div>

        {/* Panel Lateral de Accesos Directos (1/3 de ancho) */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 rounded-xl shadow-lg border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider border-b border-slate-700 pb-2">
            Accesos Rápido de Gestión
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Administra los catálogos base antes de emitir propuestas para garantizar cálculos de margen exactos.
          </p>
          
          <div className="space-y-2 pt-2">
            <button
              onClick={() => navigate('/clientes')}
              className="w-full text-left p-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition flex items-center justify-between border border-slate-700/50"
            >
              <span>+ Registrar nuevo Cliente</span>
              <span className="text-slate-400">→</span>
            </button>
            <button
              onClick={() => navigate('/items-catalogo')}
              className="w-full text-left p-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition flex items-center justify-between border border-slate-700/50"
            >
              <span>+ Añadir Insumo o Maquila</span>
              <span className="text-slate-400">→</span>
            </button>
            <button
              onClick={() => navigate('/proveedores')}
              className="w-full text-left p-3 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition flex items-center justify-between border border-slate-700/50"
            >
              <span>+ Actualizar Proveedores</span>
              <span className="text-slate-400">→</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;