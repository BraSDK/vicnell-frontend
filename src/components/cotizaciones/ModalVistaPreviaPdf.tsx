import React from 'react';
import { createPortal } from 'react-dom';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string;
}

const ModalVistaPreviaPdf: React.FC<Props> = ({ isOpen, onClose, pdfUrl }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Fondo oscuro con blur */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />
      
      {/* Contenedor del Modal */}
      <div className="relative bg-white w-full max-w-5xl h-[90vh] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-[fadeIn_200ms_ease-out]">
        
        {/* Cabecera del modal */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/80">
          <h3 className="text-sm font-bold text-gray-800">Vista Previa del Documento</h3>
          <button 
            onClick={onClose} 
            className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-xs font-bold transition"
          >
            Cerrar
          </button>
        </div>

        {/* Visor PDF */}
        <div className="flex-1 bg-gray-100/50 p-2 sm:p-4">
          {pdfUrl ? (
            <iframe 
              src={pdfUrl} 
              title="Visor PDF" 
              className="w-full h-full rounded-lg shadow-sm border border-gray-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500">
              Cargando documento...
            </div>
          )}
        </div>

      </div>
    </div>,
    document.body
  );
};

export default ModalVistaPreviaPdf;