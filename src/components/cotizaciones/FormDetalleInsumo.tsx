import React from 'react';

interface Props {
  catalogo: any[];
  selectedItemId: string;
  setSelectedItemId: (val: string) => void;
  cantidadInput: number;
  setCantidadInput: (val: number) => void;
  onAgregar: () => void;
}

const FormDetalleInsumo: React.FC<Props> = ({
  catalogo,
  selectedItemId,
  setSelectedItemId,
  cantidadInput,
  setCantidadInput,
  onAgregar
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
        2. Desglose de Insumos y Servicios
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Seleccionar Material / Maquila
          </label>
          <select 
            value={selectedItemId} 
            onChange={(e) => setSelectedItemId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          >
            <option value="">Buscar en el maestro de ítems...</option>
            {catalogo.map(i => (
              <option key={i.id} value={i.id}>
                {i.nombre} ({i.tipo === 'material' ? 'Insumo' : 'Servicio'}) — S/. {Number(i.costo_base).toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Cantidad Necesaria
          </label>
          <input 
            type="number" 
            min={1} 
            value={cantidadInput} 
            onChange={(e) => setCantidadInput(parseInt(e.target.value) || 1)}
            className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition font-mono" 
          />
        </div>

        <button 
          type="button" 
          onClick={onAgregar}
          disabled={!selectedItemId || cantidadInput < 1}
          className="btn-primary w-full py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 transition shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Añadir al Cálculo</span>
        </button>
      </div>
    </div>
  );
};

export default FormDetalleInsumo;