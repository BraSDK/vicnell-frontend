import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrdenesTrabajo } from '../hooks/useOrdenesTrabajo';
import OrdenTrabajoGrid from '../components/ordenesTrabajo/OrdenTrabajoGrid';
import OrdenTrabajoTabla from '../components/ordenesTrabajo/OrdenTrabajoTabla';
import Paginacion from '../components/ui/Paginacion';
import { Settings, LayoutGrid, List } from 'lucide-react';

const OrdenesTrabajo: React.FC = () => {
  const {
    loading,
    cotizacionesAgrupadas,
    page,
    setPage,
    lastPage,
    total,
    from,
    to,
  } = useOrdenesTrabajo(20);

  const [vista, setVista] = useState<'tarjetas' | 'tabla'>('tarjetas');
  const navigate = useNavigate();

  const handleVerDetalles = (cotizacionId: number) => {
    navigate(`/ordenes-trabajo/${cotizacionId}`);
  };

  return (
    <div className="fade-in space-y-6">
      {/* Encabezado + Selector de Vista */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Settings className="text-blue-600" />
            Órdenes de Trabajo
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Monitorea el progreso de las cotizaciones aprobadas y gestiona los tiempos de entrega de tus proveedores.
          </p>
        </div>

        {/* Toggle Tarjetas / Tabla */}
        <div className="inline-flex items-center bg-gray-100 p-1 rounded-xl border border-gray-200 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setVista('tarjetas')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              vista === 'tarjetas'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <LayoutGrid size={15} />
            Tarjetas
          </button>
          <button
            type="button"
            onClick={() => setVista('tabla')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              vista === 'tabla'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <List size={15} />
            Tabla
          </button>
        </div>
      </div>

      {/* Estado Vacío */}
      {!loading && cotizacionesAgrupadas.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center shadow-sm">
          <Settings size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-700">Sin Órdenes Activas</h3>
          <p className="text-gray-500 mt-1 max-w-md mx-auto">
            Aún no hay cotizaciones en proceso. Cuando apruebes una cotización, las órdenes de trabajo aparecerán aquí.
          </p>
        </div>
      ) : vista === 'tarjetas' ? (
        <OrdenTrabajoGrid
          grupos={cotizacionesAgrupadas}
          loading={loading}
          onClickDetalles={handleVerDetalles}
        />
      ) : (
        <OrdenTrabajoTabla
          grupos={cotizacionesAgrupadas}
          loading={loading}
          onClickDetalles={handleVerDetalles}
        />
      )}

      {/* Paginación Compartida */}
      {!loading && (
        <Paginacion
          page={page}
          lastPage={lastPage}
          total={total}
          from={from}
          to={to}
          onPageChange={setPage}
          etiqueta="órdenes agrupadas"
        />
      )}
    </div>
  );
};

export default OrdenesTrabajo;