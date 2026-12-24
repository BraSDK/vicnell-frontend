import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { FormatoCortePrecio } from '../../types/formatoCorte';

interface Props {
  precios: FormatoCortePrecio[];
  onAgregar: () => void;
  onEliminar: (index: number) => void;
  onActualizar: (
    index: number,
    campo: keyof FormatoCortePrecio,
    valor: string | number
  ) => void;
}

const SeccionPreciosFormato: React.FC<Props> = ({
  precios,
  onAgregar,
  onEliminar,
  onActualizar,
}) => {
  return (
    <div className="pt-3 border-t border-gray-100 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            Escalas de Precio ({precios.length})
          </p>
          <p className="text-[11px] text-gray-400">
            Define costos por unidad, medio millar, millar, etc.
          </p>
        </div>
        <button
          type="button"
          onClick={onAgregar}
          className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg flex items-center gap-1 transition"
        >
          <Plus size={14} /> Agregar precio
        </button>
      </div>

      {precios.length === 0 ? (
        <div className="text-xs text-gray-400 text-center py-4 bg-gray-50 border border-dashed border-gray-200 rounded-lg">
          Sin escalas configuradas. Puedes guardar solo la medida o agregar precios.
        </div>
      ) : (
        <div className="space-y-2">
          {precios.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-12 gap-2 items-center bg-gray-50 p-2.5 rounded-lg border border-gray-200"
            >
              <div className="col-span-5">
                <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">
                  Unidad
                </label>
                <select
                  value={item.unidad_medida}
                  onChange={(e) => onActualizar(idx, 'unidad_medida', e.target.value)}
                  className="w-full px-2 py-1.5 text-xs bg-white border border-gray-200 rounded-md"
                >
                  <option value="unidad">Unidad</option>
                  <option value="ciento">Ciento</option>
                  <option value="medio millar">Medio millar</option>
                  <option value="millar">Millar</option>
                  <option value="pliego">Pliego</option>
                </select>
              </div>

              <div className="col-span-3">
                <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">
                  Cantidad
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={item.cantidad}
                  onChange={(e) => onActualizar(idx, 'cantidad', Number(e.target.value))}
                  className="w-full px-2 py-1.5 text-xs font-mono bg-white border border-gray-200 rounded-md"
                />
              </div>

              <div className="col-span-3">
                <label className="block text-[10px] font-semibold text-gray-500 mb-0.5">
                  Precio (S/)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.precio}
                  onChange={(e) => onActualizar(idx, 'precio', Number(e.target.value))}
                  className="w-full px-2 py-1.5 text-xs font-mono bg-white border border-gray-200 rounded-md"
                />
              </div>

              <div className="col-span-1 flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => onEliminar(idx)}
                  className="p-1 text-gray-400 hover:text-red-600 rounded transition"
                  title="Quitar escala"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SeccionPreciosFormato;