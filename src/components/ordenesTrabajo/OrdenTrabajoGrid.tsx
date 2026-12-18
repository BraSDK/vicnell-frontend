import React from 'react';
import OrdenTrabajoCard from './OrdenTrabajoCard';

interface Props {
  grupos: any[];
  loading: boolean;
  onClickDetalles: (cotizacionId: number) => void;
}

const OrdenTrabajoGrid: React.FC<Props> = ({ grupos, loading, onClickDetalles }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="bg-white rounded-2xl h-64 p-6 shadow-sm border border-gray-100 animate-pulse flex flex-col justify-between"
          >
            <div className="w-1/3 h-6 bg-gray-200 rounded mb-4" />
            <div className="w-3/4 h-6 bg-gray-200 rounded mb-2" />
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-6" />
            <div className="w-full h-12 bg-gray-100 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {grupos.map((grupo) => (
        <OrdenTrabajoCard
          key={grupo.cotizacion_id}
          grupo={grupo}
          onClickDetalles={onClickDetalles}
        />
      ))}
    </div>
  );
};

export default OrdenTrabajoGrid;