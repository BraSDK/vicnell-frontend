import React from 'react';

interface Props {
  parametros: any;
  pliegos: any[];
  cortes: any[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectFormato: (tipo: 'pliego' | 'corte', keySeleccionada: string, lista: any[]) => void;
  onClose: () => void;
}

const getKey = (f: any) => (f.id ? `custom-${f.id}` : `std-${f.nombre}`);

const CalculadoraControles: React.FC<Props> = ({ parametros, pliegos, cortes, onSelectFormato, onChange, onClose }) => {

const pliegoActual =
    parametros.pliegoKey ||
    (() => {
      const match = pliegos.find(
        (p) =>
          Number(p.ancho) === Number(parametros.pliegoAncho) &&
          Number(p.alto) === Number(parametros.pliegoAlto)
      );
      return match ? getKey(match) : '';
    })();

  const corteActual =
    parametros.corteKey ||
    (() => {
      const match = cortes.find(
        (c) =>
          Number(c.ancho) === Number(parametros.corteAncho) &&
          Number(c.alto) === Number(parametros.corteAlto)
      );
      return match ? getKey(match) : '';
    })();
  
  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 p-6 flex flex-col h-full overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-1">Calculadora de Cortes</h2>
      <p className="text-xs text-gray-500 mb-6">Motor de optimización (Guillotine Packing).</p>

      <div className="space-y-5 flex-1">
        {/* Medidas del Pliego */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider border-b border-blue-100 pb-1">1. Material Base (cm)</h3>
          <select
            value={pliegoActual}
            onChange={(e) => onSelectFormato('pliego', e.target.value, pliegos)}
            className="w-full px-3 py-2 text-xs font-medium bg-white border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Medidas personalizadas...</option>
            {pliegos.map((p) => (
              <option key={getKey(p)} value={getKey(p)}>
                {p.nombre} ({p.ancho} × {p.alto})
                {p.material?.nombre ? ` — ${p.material.nombre}` : ''}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Ancho</label>
              <input type="number" step="0.1" min="0" name="pliegoAncho" value={parametros.pliegoAncho} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Alto</label>
              <input type="number" step="0.1" min="0" name="pliegoAlto" value={parametros.pliegoAlto} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Medidas del Corte */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider border-b border-emerald-100 pb-1">2. Tamaño Final (cm)</h3>
          <select
            value={corteActual}
            onChange={(e) => onSelectFormato('corte', e.target.value, cortes)}
            className="w-full px-3 py-2 text-xs font-medium bg-white border border-gray-200 rounded-lg text-gray-700 focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Medidas personalizadas...</option>
            {cortes.map((c) => (
              <option key={getKey(c)} value={getKey(c)}>
                {c.nombre} ({c.ancho} × {c.alto})
                {c.material?.nombre ? ` — ${c.material.nombre}` : ''}
              </option>
            ))}
          </select>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Ancho</label>
              <input type="number" step="0.1" min="0" name="corteAncho" value={parametros.corteAncho} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Alto</label>
              <input type="number" step="0.1" min="0" name="corteAlto" value={parametros.corteAlto} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>

        {/* Configuración de Máquina */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-purple-800 uppercase tracking-wider border-b border-purple-100 pb-1">3. Ajustes de Imprenta</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Pinza (cm)</label>
              <input type="number" step="0.1" min="0" name="pinza" value={parametros.pinza} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Calle (cm)</label>
              <input type="number" step="0.1" min="0" name="calle" value={parametros.calle} onChange={onChange} className="w-full px-3 py-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </div>
      </div>

      <button onClick={onClose} className="mt-6 text-xs font-semibold text-gray-500 hover:text-gray-800 text-center w-full">
        Cancelar y cerrar
      </button>
    </div>
  );
};

export default CalculadoraControles;