import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  historial: any[];
  loading: boolean;
}

const ModalHistorialPrecios: React.FC<Props> = ({ isOpen, onClose, historial, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fondo difuminado */}
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity fade-in"
        onClick={onClose}
      />

      {/* Contenedor del Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden z-10 animate-[fadeIn_200ms_ease-out]">
        
        {/* Cabecera */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Historial de Fluctuación de Precios</h3>
            <p className="text-xs text-gray-500 mt-0.5">Auditoría de cambios de costos base en el tiempo</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-700 rounded-lg transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cuerpo / Tabla */}
        <div className="p-0 overflow-y-auto max-h-[60vh]">
          {loading ? (
            <div className="p-12 text-center text-gray-500 animate-pulse">Cargando registros de auditoría...</div>
          ) : historial.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <span className="block text-3xl mb-2">📊</span>
              No hay cambios registrados aún. Este ítem mantiene su precio original.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white border-b border-gray-200 text-xs font-semibold uppercase text-gray-400 tracking-wider sticky top-0 shadow-sm">
                  <th className="p-4">Fecha de Cambio</th>
                  <th className="p-4 text-right">Costo Anterior</th>
                  <th className="p-4 text-right">Nuevo Costo</th>
                  <th className="p-4 text-center">Variación</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-50">
                {historial.map((registro, idx) => {
                  const diferencia = Number(registro.costo_nuevo) - Number(registro.costo_anterior);
                  const subio = diferencia > 0;
                  
                  return (
                    <tr key={registro.id || idx} className="hover:bg-gray-50 transition">
                      <td className="p-4 text-gray-600 font-mono text-xs">
                        {new Date(registro.created_at).toLocaleDateString('es-PE', { 
                          day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </td>
                      <td className="p-4 font-mono text-gray-500 text-right">
                        S/. {Number(registro.costo_anterior).toFixed(2)}
                      </td>
                      <td className="p-4 font-mono font-bold text-gray-900 text-right">
                        S/. {Number(registro.costo_nuevo).toFixed(2)}
                      </td>
                      <td className="p-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold font-mono ${
                          subio ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {subio ? '↑' : '↓'} S/. {Math.abs(diferencia).toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalHistorialPrecios;