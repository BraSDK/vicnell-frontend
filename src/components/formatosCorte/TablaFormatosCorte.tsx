import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { FormatoCorte } from '../../types/formatoCorte';

interface Props {
  formatos: FormatoCorte[];
  loading: boolean;
  onEditar: (formato: FormatoCorte) => void;
  onEliminar: (formato: FormatoCorte) => void;
}

const TablaFormatosCorte: React.FC<Props> = ({
  formatos,
  loading,
  onEditar,
  onEliminar,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Nombre</th>
              <th className="px-4 py-3 font-semibold">Tipo</th>
              <th className="px-4 py-3 font-semibold">Dimensión</th>
              <th className="px-4 py-3 font-semibold">Proveedor</th>
              <th className="px-4 py-3 font-semibold">Material</th>
              <th className="px-4 py-3 font-semibold">Precios</th>
              <th className="px-4 py-3 font-semibold text-right">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                  Cargando medidas...
                </td>
              </tr>
            ) : formatos.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                  No se encontraron medidas personalizadas.
                </td>
              </tr>
            ) : (
              formatos.map((f) => (
                <tr key={f.id} className="hover:bg-gray-50/70 transition">
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {f.nombre}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        f.tipo === 'pliego'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {f.tipo === 'pliego' ? 'Pliego' : 'Corte'}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-gray-700">
                    {f.ancho} × {f.alto} cm
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {f.proveedor?.razon_social || (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {f.material?.nombre || (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {f.precios && f.precios.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {f.precios.slice(0, 2).map((p, i) => (
                          <span
                            key={p.id ?? i}
                            className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[11px] font-mono"
                          >
                            {p.cantidad} {p.unidad_medida}: S/{' '}
                            {Number(p.precio).toFixed(2)}
                          </span>
                        ))}
                        {f.precios.length > 2 && (
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[11px] font-semibold">
                            +{f.precios.length - 2}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Sin precios</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onEditar(f)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Editar"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEliminar(f)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Eliminar"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaFormatosCorte;