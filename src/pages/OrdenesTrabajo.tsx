import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrdenesTrabajo } from '../hooks/useOrdenesTrabajo';
import OrdenTrabajoCard from '../components/ordenesTrabajo/OrdenTrabajoCard';
import { Settings } from 'lucide-react';

const OrdenesTrabajo: React.FC = () => {
  const { loading, cotizacionesAgrupadas } = useOrdenesTrabajo();
  const navigate = useNavigate();

  const handleVerDetalles = (cotizacionId: number) => {
    navigate(`/ordenes-trabajo/${cotizacionId}`);
  };

  return (
    <div className="fade-in space-y-8">
      
      {/* Encabezado */}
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
      </div>

      {/* Grid de Tarjetas */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="bg-white rounded-2xl h-64 p-6 shadow-sm border border-gray-100 animate-pulse flex flex-col justify-between">
              <div className="w-1/3 h-6 bg-gray-200 rounded mb-4" />
              <div className="w-3/4 h-6 bg-gray-200 rounded mb-2" />
              <div className="w-1/2 h-4 bg-gray-200 rounded mb-6" />
              <div className="w-full h-12 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ) : cotizacionesAgrupadas.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center shadow-sm">
          <Settings size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-700">Sin Órdenes Activas</h3>
          <p className="text-gray-500 mt-1 max-w-md mx-auto">
            Aún no hay cotizaciones en proceso. Cuando apruebes una cotización, las órdenes de trabajo aparecerán aquí.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cotizacionesAgrupadas.map((grupo: any) => (
            <OrdenTrabajoCard 
              key={grupo.cotizacion_id} 
              grupo={grupo} 
              onClickDetalles={handleVerDetalles} 
            />
          ))}
        </div>
      )}

    </div>
  );
};

export default OrdenesTrabajo;