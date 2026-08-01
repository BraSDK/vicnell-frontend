import React, { useState } from 'react';
import { X, FileText, User, Calendar, Building, DollarSign } from 'lucide-react';
import { createPortal } from 'react-dom';

interface DrawerDetalleCotizacionProps {
  isOpen: boolean;
  onClose: () => void;
  cotizacion: any;
  // Pasamos la función del PDF para poder obtener la URL o manejar el Blob
  onManejarPdf: (cotizacion: any, accion: 'ver' | 'descargar') => Promise<string | void>; 
}

const DrawerDetalleCotizacion: React.FC<DrawerDetalleCotizacionProps> = ({ 
  isOpen, 
  onClose, 
  cotizacion,
  onManejarPdf
}) => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoadingPdf, setIsLoadingPdf] = useState(false);

  if (!isOpen || !cotizacion) return null;

  // Función para cargar el PDF dentro del Modal en lugar de otra pestaña
  const abrirPdfEnModal = async () => {
    setIsLoadingPdf(true);
    setIsPdfModalOpen(true);
    try {
      // Aquí asumimos que onManejarPdf genera un Blob URL. 
      // Tendremos que ajustar tu función original para que retorne la URL si la accion es 'modal'
      const url = await onManejarPdf(cotizacion, 'ver'); 
      if (typeof url === 'string') {
        setPdfUrl(url);
      }
    } catch (error) {
      console.error("Error al cargar PDF", error);
    } finally {
      setIsLoadingPdf(false);
    }
  };

  const cerrarModalPdf = () => {
    setIsPdfModalOpen(false);
    setPdfUrl(null);
  };

  return createPortal(
    <>
      {/* OVERLAY DEL DRAWER */}
      <div 
        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* DRAWER PANEL */}
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col">
        
        {/* HEADER */}
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <FileText size={20} className="text-blue-600"/>
              {cotizacion.codigo_cotizacion}
            </h2>
            <p className="text-xs text-gray-500 mt-1">Detalles y vista previa</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-xl transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Tarjeta Cliente */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Información General</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Building size={16} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{cotizacion.cliente?.razon_social}</p>
                  <p className="text-xs text-gray-500">RUC: {cotizacion.cliente?.ruc || 'N/A'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User size={16} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Generado por</p>
                  <p className="text-xs text-gray-500">{cotizacion.usuario?.name || 'Sistema'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={16} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Fecha de Emisión</p>
                  <p className="text-xs text-gray-500">{new Date(cotizacion.created_at).toLocaleDateString('es-PE')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta Totales */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-3">Resumen Financiero</h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700 font-medium">Costo Base</span>
              <span className="text-lg font-mono font-bold text-blue-900">
                S/. {Number(cotizacion.total_costo_base).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* FOOTER & ACCIONES */}
        <div className="p-6 border-t border-gray-100 bg-gray-50">
          <button 
            onClick={abrirPdfEnModal}
            className="w-full py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-sm transition flex items-center justify-center gap-2 shadow-sm"
          >
            <FileText size={18} />
            Ver PDF de Cotización
          </button>
        </div>
      </div>

      {/* --- MODAL VISOR DE PDF (Se superpone al Drawer) --- */}
      {isPdfModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/80 backdrop-blur-sm p-4 md:p-10">
          <div className="bg-white w-full max-w-5xl h-full rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header del Modal */}
            <div className="px-5 py-3 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <FileText size={18} className="text-red-500"/> 
                Documento: {cotizacion.codigo_cotizacion}
              </h3>
              <button onClick={cerrarModalPdf} className="p-2 hover:bg-gray-200 rounded-lg transition">
                <X size={20} />
              </button>
            </div>
            
            {/* Contenedor del Iframe */}
            <div className="flex-1 bg-gray-100 relative">
              {isLoadingPdf && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900"></div>
                </div>
              )}
              {pdfUrl && (
                <iframe 
                  src={pdfUrl} 
                  className="w-full h-full border-0"
                  title="Visor PDF"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>,
    document.body
  );
};

export default DrawerDetalleCotizacion;