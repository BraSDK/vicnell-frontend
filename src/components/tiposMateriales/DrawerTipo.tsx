import React from 'react';
import { createPortal } from 'react-dom';
import type { TipoMaterial } from '../../types/materiales';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formData: TipoMaterial;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DrawerTipo: React.FC<Props> = ({
  isOpen,
  onClose,
  formData,
  handleInputChange,
  onSubmit,
}) => {
  if (!isOpen) return null;

  return createPortal(
    <>
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Fondo difuminado (Backdrop) con animación */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity fade-in"
        onClick={onClose}
      />

      {/* Panel Deslizante desde la Derecha */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-gray-200 flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          
          {/* Cabecera del Drawer */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {formData.id ? 'Editar Categoría' : 'Registrar Nueva Categoría'}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Define una clasificación para tus materiales</p>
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

          {/* Cuerpo del Formulario */}
          <form id="form-tipo" onSubmit={onSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Nombre de la Categoría *
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
                placeholder="Ej: Papeles, Viniles, Tintas..."
                className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>
          </form>

          {/* Pie del Drawer (Acciones) */}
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
              form="form-tipo"
              className="btn-primary px-6 py-2.5 text-sm font-semibold rounded-lg shadow-sm flex items-center gap-2"
            >
              {formData.id ? 'Actualizar Categoría' : 'Guardar Categoría'}
            </button>
          </div>

        </div>
      </div>
    </div>
    </>,
    document.body
  );
};

export default DrawerTipo;