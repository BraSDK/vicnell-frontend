import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Maquina } from '../../types/maquina';
import type { Proveedor } from '../../types/proveedor';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formData: Maquina;
  proveedores: Proveedor[];
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  toggleTipoPlaca: (tipo: string, activo: boolean) => void;
  actualizarCostoPlaca: (tipo: string, costo: number) => void;
  agregarPlacaPersonalizada: (tipo: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DrawerMaquina: React.FC<Props> = ({ isOpen, onClose, formData, proveedores, handleInputChange, toggleTipoPlaca, actualizarCostoPlaca, onSubmit }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs fade-in" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full bg-white shadow-2xl border-l border-gray-200 flex flex-col animate-[slideInRight_200ms_ease-out]">
          
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{formData.id ? 'Editar Máquina' : 'Nueva Máquina'}</h3>
              <p className="text-xs text-gray-500 mt-0.5">Define los parámetros y formatos soportados</p>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition"><X size={20} /></button>
          </div>

          <form id="form-maquina" onSubmit={onSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Nombre de la Máquina *</label>
                <input type="text" name="nombre" value={formData.nombre} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-600" placeholder="Ej: Heidelberg Speedmaster 52" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Proveedor / Taller *</label>
                <select name="proveedor_id" value={formData.proveedor_id || ''} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-600">
                  <option value="" disabled>Seleccione proveedor...</option>
                  {proveedores.map(prov => <option key={prov.id} value={prov.id}>{prov.razon_social}</option>)}
                </select>
              </div>
            </div>

            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 space-y-4">
              <p className="text-xs font-bold text-blue-800 uppercase tracking-wider">Formato Máximo Soportado</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Ancho (cm) *</label>
                  <input type="number" step="0.1" name="formato_max_ancho" value={formData.formato_max_ancho || ''} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg" placeholder="Ej: 37" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Alto (cm) *</label>
                  <input type="number" step="0.1" name="formato_max_alto" value={formData.formato_max_alto || ''} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg" placeholder="Ej: 52" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold text-gray-800 uppercase tracking-wider border-b border-gray-100 pb-1">Costos Operativos</p>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Costo por Millar (S/.) *</label>
                <input type="number" step="0.01" name="costo_por_millar" value={formData.costo_por_millar || ''} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg" placeholder="0.00" />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input type="checkbox" id="requiere_placas" name="requiere_placas" checked={Boolean(formData.requiere_placas)} onChange={handleInputChange} className="w-4 h-4 text-blue-600 rounded border-gray-300" />
                <label htmlFor="requiere_placas" className="text-sm font-medium text-gray-700">Esta máquina requiere placas CTP</label>
              </div>

              {formData.requiere_placas && (
                <div className="space-y-3 pl-3 border-l-2 border-blue-200 fade-in">
                  {['CMYK (Color)', 'Blanco y Negro'].map((tipo) => {
                    const placaActiva = formData.placas?.find((p) => p.tipo === tipo);
                    return (
                      <div key={tipo} className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(placaActiva)}
                            onChange={(e) => toggleTipoPlaca(tipo, e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded border-gray-300"
                          />
                          <span className="text-sm font-semibold text-gray-800">{tipo}</span>
                        </label>

                        {placaActiva && (
                          <div className="pt-1 fade-in">
                            <label className="block text-xs font-semibold text-gray-600 mb-1">
                              Costo Juego de Placas — {tipo} (S/.) *
                            </label>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={placaActiva.costo || ''}
                              onChange={(e) => actualizarCostoPlaca(tipo, parseFloat(e.target.value) || 0)}
                              required
                              className="w-full px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600"
                              placeholder="0.00"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </form>

          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-lg">Cancelar</button>
            <button type="submit" form="form-maquina" className="btn-primary px-6 py-2 text-sm font-semibold rounded-lg text-white" style={{ background: 'var(--color-primary, #1F3A8C)' }}>Guardar</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
export default DrawerMaquina;