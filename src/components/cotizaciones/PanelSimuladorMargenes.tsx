import React from 'react';

interface Props {
  costoTotalProveedores: number;
  precioEscala33: number;
  precioEscala38: number;
  precioEscala43: number;
  onEmitir: () => void;
  disabledEmitir: boolean;
}

const PanelSimuladorMargenes: React.FC<Props> = ({
  costoTotalProveedores,
  precioEscala33,
  precioEscala38,
  precioEscala43,
  onEmitir,
  disabledEmitir
}) => {
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 rounded-xl shadow-lg border border-slate-800 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold text-blue-400 mb-4 border-b border-slate-700 pb-3 tracking-wider uppercase flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span>3. Simulador de Márgenes</span>
        </h3>
        
        {/* Costo Neto de Insumos */}
        <div className="mb-6 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
          <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Costo Neto en Proveedores
          </span>
          <span className="text-3xl font-extrabold text-white font-mono tracking-tight">
            S/. {costoTotalProveedores.toFixed(2)}
          </span>
        </div>

        {/* Escalas Automáticas */}
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border-l-4 border-blue-500 shadow-inner">
            <div>
              <span className="block text-xs text-slate-400 font-medium">Escala Corporativa (33% Margen)</span>
              <span className="text-lg font-bold text-white font-mono">S/. {precioEscala33.toFixed(2)}</span>
            </div>
            <span className="bg-blue-500/10 text-blue-400 font-mono text-xs px-2.5 py-1 rounded-md font-semibold border border-blue-500/20">
              x1.49
            </span>
          </div>

          <div className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border-l-4 border-emerald-500 shadow-inner">
            <div>
              <span className="block text-xs text-slate-400 font-medium">Escala Estándar (38% Margen)</span>
              <span className="text-lg font-bold text-white font-mono">S/. {precioEscala38.toFixed(2)}</span>
            </div>
            <span className="bg-emerald-500/10 text-emerald-400 font-mono text-xs px-2.5 py-1 rounded-md font-semibold border border-emerald-500/20">
              x1.61
            </span>
          </div>

          <div className="flex justify-between items-center bg-slate-800/80 p-3.5 rounded-xl border-l-4 border-purple-500 shadow-inner">
            <div>
              <span className="block text-xs text-slate-400 font-medium">Escala Premium (43% Margen)</span>
              <span className="text-lg font-bold text-white font-mono">S/. {precioEscala43.toFixed(2)}</span>
            </div>
            <span className="bg-purple-500/10 text-purple-400 font-mono text-xs px-2.5 py-1 rounded-md font-semibold border border-purple-500/20">
              x1.75
            </span>
          </div>
        </div>
      </div>

      {/* Acción de Emisión */}
      <div className="mt-8 pt-4 border-t border-slate-800">
        <button 
          type="button" 
          onClick={onEmitir} 
          disabled={disabledEmitir}
          style={{ background: 'var(--color-primary, #1F3A8C)' }}
          className="w-full hover:opacity-90 disabled:bg-slate-800 disabled:text-slate-600 disabled:border disabled:border-slate-700 text-white font-bold py-3.5 px-4 rounded-xl transition duration-200 text-center shadow-lg uppercase tracking-wider text-xs flex items-center justify-center gap-2"
        >
          <span>Emitir Cotización</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PanelSimuladorMargenes;