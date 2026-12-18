import React from 'react';
import { createPortal } from 'react-dom';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formData: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DrawerCliente: React.FC<Props> = ({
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
              {/* MAGIA AQUÍ: Cambia el título si hay un ID */}
              <h3 className="text-lg font-bold text-gray-900">
                {formData.id ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Ingresa los datos fiscales y comerciales</p>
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
          <form id="form-cliente" onSubmit={onSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Razón Social *
              </label>
              <input
                type="text"
                name="razon_social"
                value={formData.razon_social}
                onChange={handleInputChange}
                required
                placeholder="Ej: Industrias Vicnell S.A.C."
                className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                RUC (11 dígitos) *
              </label>
              <input
                type="text"
                name="ruc"
                value={formData.ruc}
                onChange={handleInputChange}
                required
                maxLength={11}
                placeholder="20123456789"
                className="w-full px-3 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Nombre de Contacto
              </label>
              <input
                type="text"
                name="nombre_contacto"
                value={formData.nombre_contacto}
                onChange={handleInputChange}
                placeholder="Ej: Carlos Mendoza (Logística)"
                className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  placeholder="contacto@empresa.com"
                  className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Teléfono
                </label>
                <input
                  type="text"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  placeholder="+51 987 654 321"
                  className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Dirección Legal
              </label>
              <input
                type="text"
                name="direccion"
                value={formData.direccion}
                onChange={handleInputChange}
                placeholder="Av. Principal 123, Lima"
                className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              />
            </div>

            {/* Márgenes de Ganancia Personalizados (Opcional) */}
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Márgenes Personalizados (%)
                </label>
                <span className="text-[11px] text-gray-400">Opcional</span>
              </div>
              <p className="text-[11px] text-gray-500 mb-3">
                Si los dejas vacíos, se aplicarán los márgenes generales (33%, 38%, 43%).
              </p>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-blue-700 mb-1">
                    Escala 1 (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="99.99"
                    name="margen_1"
                    value={formData.margen_1 ?? ''}
                    onChange={handleInputChange}
                    placeholder="33"
                    className="w-full px-2.5 py-2 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-emerald-700 mb-1">
                    Escala 2 (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="99.99"
                    name="margen_2"
                    value={formData.margen_2 ?? ''}
                    onChange={handleInputChange}
                    placeholder="38"
                    className="w-full px-2.5 py-2 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-purple-700 mb-1">
                    Escala 3 (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="99.99"
                    name="margen_3"
                    value={formData.margen_3 ?? ''}
                    onChange={handleInputChange}
                    placeholder="43"
                    className="w-full px-2.5 py-2 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                  />
                </div>
              </div>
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
              form="form-cliente"
              className="btn-primary px-6 py-2.5 text-sm font-semibold rounded-lg shadow-sm flex items-center gap-2"
            >
              {formData.id ? 'Actualizar Cliente' : 'Guardar Cliente'}
            </button>
          </div>

        </div>
      </div>
    </div>
    </>,
    document.body
  );
};

export default DrawerCliente;