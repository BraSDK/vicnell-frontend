import React from 'react';
import type { Maquina } from '../../types/maquina';
import { useMaquinasFiltradas } from '../../hooks/useMaquinasFiltradas';

interface Props {
  formData: any;
  maquinas: Maquina[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const SeccionCostos: React.FC<Props> = ({ formData, maquinas, onChange }) => {
  // 1. Usamos nuestro nuevo hook para obtener solo las máquinas compatibles
  const { maquinasDisponibles } = useMaquinasFiltradas(formData, maquinas);

  // 2. Verificamos si la máquina actualmente seleccionada sigue estando disponible
  const maquinaActualEsIncompatible = 
    formData.maquina_id && 
    !maquinasDisponibles.some(m => m.id === Number(formData.maquina_id));

    // 3. Obtenemos toda la información de la máquina seleccionada para mostrar sus detalles
  const maquinaSeleccionada = formData.maquina_id 
    ? maquinasDisponibles.find(m => m.id === Number(formData.maquina_id)) 
    : null;

  return (
    <div className="space-y-4 pt-2">
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Máquina Predeterminada (Opcional)
          </label>
          
          {/* Indicador de filtrado */}
          {formData.ancho_cm && formData.alto_cm && (
            <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded font-medium border border-blue-100">
              {maquinasDisponibles.length} compatibles con {formData.ancho_cm}x{formData.alto_cm}
            </span>
          )}
        </div>

        <select 
          name="maquina_id" 
          value={formData.maquina_id || ''} 
          onChange={onChange} 
          className={`w-full px-3 py-2.5 text-sm rounded-lg focus:outline-none focus:ring-2 transition ${
            maquinaActualEsIncompatible 
              ? 'bg-red-50 border-red-300 text-red-700 focus:ring-red-500' 
              : 'bg-gray-50 border-gray-200 focus:bg-white focus:ring-blue-600'
          }`}
        >
          <option value="">Ninguna - Asignar al cotizar</option>
          {maquinasDisponibles.map((maq) => (
            <option key={maq.id} value={maq.id}>
              {maq.nombre} (Máx: {maq.formato_max_ancho}x{maq.formato_max_alto})
            </option>
          ))}
        </select>

        {/* Mensaje de error si la máquina guardada ya no soporta el nuevo tamaño */}
        {maquinaActualEsIncompatible && (
          <p className="text-[10px] text-red-600 mt-1 font-medium">
            ⚠️ La máquina seleccionada no soporta el tamaño del pliego calculado.
          </p>
        )}

        {/* RECUADRO DE DETALLES OCULTOS (Solo aparece si hay una máquina válida seleccionada) */}
        {maquinaSeleccionada && !maquinaActualEsIncompatible && (
          <div className="mt-3 p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-col gap-2 fade-in">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500 font-medium">Costo Operativo:</span>
              <span className="text-slate-800 font-bold font-mono">
                S/. {Number(maquinaSeleccionada.costo_por_millar).toFixed(2)} <span className="text-slate-400 font-normal">/ millar</span>
              </span>
            </div>
            <div className="flex justify-between items-start gap-2 text-xs border-t border-slate-200 pt-2">
              <span className="text-slate-500 font-medium">Uso de Placas CTP:</span>
              {Number(maquinaSeleccionada.requiere_placas) === 1 || maquinaSeleccionada.requiere_placas === true ? (
                <div className="flex flex-col items-end gap-1">
                  {maquinaSeleccionada.placas && maquinaSeleccionada.placas.length > 0 ? (
                    maquinaSeleccionada.placas.map((placa, idx) => (
                      <span
                        key={placa.id ?? idx}
                        className="text-blue-700 font-bold bg-blue-100 px-2 py-0.5 rounded font-mono"
                      >
                        {placa.tipo}: S/. {Number(placa.costo).toFixed(2)}
                      </span>
                    ))
                  ) : (
                    <span className="text-blue-700 font-bold bg-blue-100 px-2 py-0.5 rounded">
                      Sí (sin placas configuradas)
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-slate-600 font-bold bg-slate-200 px-2 py-0.5 rounded">
                  No requiere
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">    
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Unidad Medida *</label>
          <input type="text" name="unidad_medida" value={formData.unidad_medida || ''} onChange={onChange} required placeholder="Ej: Millar" className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Costo Base (S/.) *</label>
          <input type="number" step="0.01" min="0" name="costo_base" value={formData.costo_base || ''} onChange={onChange} required placeholder="0.00" className="w-full px-3 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
        </div>
      </div>
    </div>
  );
};

export default SeccionCostos;