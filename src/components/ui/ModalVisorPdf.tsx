import React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string | null;
}

const ModalVisorPdf: React.FC<Props> = ({ isOpen, onClose, pdfUrl }) => {
  if (!isOpen || !pdfUrl) return null;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Fondo oscuro */}
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm fade-in" onClick={onClose} />
      
      {/* Contenedor del Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden animate-[scaleIn_200ms_ease-out]">
        
        {/* Cabecera */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h3 className="font-bold text-gray-800 tracking-tight">Vista Previa del Plano de Corte</h3>
            <p className="text-xs text-gray-500">Documento PDF generado por la calculadora</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Visor PDF (iframe) */}
        <div className="flex-1 bg-gray-300">
          <iframe 
            src={pdfUrl} 
            className="w-full h-full border-none" 
            title="Visor de PDF"
          />
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ModalVisorPdf;