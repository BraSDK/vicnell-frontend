import React from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import type { TabEstado } from '../../hooks/useCotizacionesData';

interface Props {
  tabActivo: TabEstado;
  setTabActivo: (tab: TabEstado) => void;
  contadores: { pendiente: number; en_proceso: number; rechazado: number };
}

const TabsEstado: React.FC<Props> = ({ tabActivo, setTabActivo, contadores }) => {
  return (
    <div className="flex flex-col sm:flex-row bg-gray-100/80 p-1.5 rounded-xl w-full sm:w-max gap-1">
      <button
        onClick={() => setTabActivo('pendiente')}
        className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
          tabActivo === 'pendiente' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
        }`}
      >
        <Clock size={16} /> 
        Pendientes 
        <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${tabActivo === 'pendiente' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-500'}`}>
          {contadores.pendiente}
        </span>
      </button>
      
      <button
        onClick={() => setTabActivo('en_proceso')}
        className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
          tabActivo === 'en_proceso' ? 'bg-white text-amber-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
        }`}
      >
        <CheckCircle size={16} /> 
        En Proceso
        <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${tabActivo === 'en_proceso' ? 'bg-amber-100 text-amber-700' : 'bg-gray-200 text-gray-500'}`}>
          {contadores.en_proceso}
        </span>
      </button>

      <button
        onClick={() => setTabActivo('rechazado')}
        className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
          tabActivo === 'rechazado' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
        }`}
      >
        <XCircle size={16} /> 
        Rechazados
        <span className={`ml-1 px-2 py-0.5 rounded-full text-xs ${tabActivo === 'rechazado' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-500'}`}>
          {contadores.rechazado}
        </span>
      </button>
    </div>
  );
};

export default TabsEstado;