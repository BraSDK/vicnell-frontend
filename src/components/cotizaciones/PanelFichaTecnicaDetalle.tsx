import React from 'react';
import type { CotizacionDetallePolimorfico } from '../../types/cotizacion';

interface Props {
  detalle: CotizacionDetallePolimorfico;
  index: number;
  actualizarCampoDetalle: (index: number, campo: string, valor: any) => void;
}

const PanelFichaTecnicaDetalle: React.FC<Props> = ({
  detalle,
  index,
  actualizarCampoDetalle,
}) => {
  return (
    <tr className="bg-blue-50/30">
      <td colSpan={6} className="px-4 py-3 border-t border-blue-100/60">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-semibold text-gray-600 mb-1">
              Formato
            </label>
            <input
              type="text"
              value={detalle.formato || ''}
              onChange={(e) =>
                actualizarCampoDetalle(index, 'formato', e.target.value)
              }
              placeholder="Ej. 21 x 29.7 cm (cerrado)"
              className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-600 mb-1">
              Material
            </label>
            <input
              type="text"
              value={detalle.material || ''}
              onChange={(e) =>
                actualizarCampoDetalle(index, 'material', e.target.value)
              }
              placeholder="Ej. Couche 300gr"
              className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-600 mb-1">
              Impresión
            </label>
            <input
              type="text"
              value={detalle.impresion || ''}
              onChange={(e) =>
                actualizarCampoDetalle(index, 'impresion', e.target.value)
              }
              placeholder="Ej. Full Color Tira/Retira"
              className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-600 mb-1">
              Acabados
            </label>
            <input
              type="text"
              value={detalle.acabados || ''}
              onChange={(e) =>
                actualizarCampoDetalle(index, 'acabados', e.target.value)
              }
              placeholder="Ej. Plastificado Mate, Doblado"
              className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </td>
    </tr>
  );
};

export default PanelFichaTecnicaDetalle;