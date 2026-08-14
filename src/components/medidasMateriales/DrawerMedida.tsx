import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { MedidaMaterial, Material } from '../../types/materiales';
import type { Proveedor } from '../../types/proveedor';
import type { Maquina } from '../../types/maquina';

// Importamos los archivos físicos de las secciones
import SeccionMaterialProveedor from './SeccionMaterialProveedor';
import SeccionDimensiones from './SeccionDimensiones';
import SeccionCostos from './SeccionCostos';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formData: Partial<MedidaMaterial>;
  materiales: Material[];
  proveedores: Proveedor[];
  maquinas?: Maquina[];
  onOpenCalculadora: () => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleFileChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DrawerMedida: React.FC<Props> = ({
  isOpen, onClose, formData, materiales, proveedores, maquinas = [], onOpenCalculadora, handleInputChange, onSubmit
}) => {
  if (!isOpen) return null;

  return createPortal(
    <>
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity fade-in" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-md flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl border-l border-gray-200 flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {formData.id ? 'Editar Medida y Costo' : 'Registrar Nueva Medida'}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Asigna tamaño exacto, unidad y precio</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition">
              <X size={20} />
            </button>
          </div>

          <form id="form-medida" onSubmit={onSubmit} className="p-6 space-y-6 overflow-y-auto flex-1">
            <SeccionMaterialProveedor 
              formData={formData} 
              materiales={materiales} 
              proveedores={proveedores} 
              onChange={handleInputChange} 
            />
            
            <SeccionDimensiones 
              formData={formData} 
              onOpenCalculadora={onOpenCalculadora} 
            />
            
            <SeccionCostos 
              formData={formData} 
              maquinas={maquinas} 
              onChange={handleInputChange} 
            />
          </form>

          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-800 hover:bg-gray-200/60 rounded-lg transition">
              Cancelar
            </button>
            <button type="submit" form="form-medida" className="btn-primary px-6 py-2.5 text-sm font-semibold rounded-lg shadow-sm flex items-center gap-2" style={{ background: 'var(--color-primary, #1F3A8C)' }}>
              <span className="text-white">{formData.id ? 'Actualizar Medida' : 'Guardar Medida'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    </>,
    document.body
  );
};

export default DrawerMedida;