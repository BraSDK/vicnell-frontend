import React from 'react';
import { createPortal } from 'react-dom';
import type { Proveedor } from '../../types/proveedor';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formData: any;
  proveedores: Proveedor[];
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DrawerItemCatalogo: React.FC<Props> = ({
  isOpen,
  onClose,
  formData,
  proveedores,
  handleInputChange,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return createPortal(
    <>
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Fondo difuminado */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity fade-in"
        onClick={onClose}
      />

      {/* Panel Deslizante */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-gray-200 flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          
          {/* Cabecera */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Añadir Insumo o Servicio</h3>
              <p className="text-xs text-gray-500 mt-0.5">Define costos directos y unidad de medida</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Formulario */}
          <form id="form-item-catalogo" onSubmit={onSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
            
            {/* Selector de Proveedor */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Proveedor Asignado *
              </label>
              <select 
                name="proveedor_id" 
                value={formData.proveedor_id} 
                onChange={handleInputChange} 
                required
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              >
                <option value="">Selecciona un proveedor...</option>
                {Array.isArray(proveedores) && proveedores.map(p => (
                  <option key={p.id} value={p.id}>{p.razon_social}</option>
                ))}
              </select>
            </div>

            {/* Nombre del Artículo */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Nombre del Material / Servicio *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
                placeholder="Ej: Couche Adhesivo 150g, Troquelado"
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            {/* Tipo */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Tipo de Recurso *
              </label>
              <select 
                name="tipo" 
                value={formData.tipo} 
                onChange={handleInputChange} 
                required
                className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              >
                <option value="material">Material (Insumo físico tangible)</option>
                <option value="servicio">Servicio (Mano de obra / Maquila)</option>
              </select>
            </div>

            {/* Grid de Medida y Costo */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Unidad de Medida *
                </label>
                <input
                  type="text"
                  name="unidad_medida"
                  value={formData.unidad_medida}
                  onChange={handleInputChange}
                  required
                  placeholder="Ej: Millar, Plancha, Hora"
                  className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Costo Base (S/.) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  name="costo_base"
                  value={formData.costo_base}
                  onChange={handleInputChange}
                  required
                  placeholder="0.00"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
              </div>
            </div>

          </form>

          {/* Pie de Acciones */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-800 hover:bg-gray-200/60 rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="form-item-catalogo"
              style={{ background: 'var(--color-primary, #1F3A8C)' }}
              className="px-6 py-2.5 text-sm font-semibold text-white rounded-lg shadow-sm hover:opacity-90 transition flex items-center gap-2"
            >
              Guardar en Catálogo
            </button>
          </div>

        </div>
      </div>
    </div>
    </>,
    document.body
  );
};

export default DrawerItemCatalogo;