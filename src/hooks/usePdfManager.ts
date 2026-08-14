import { useState } from 'react';
import { CotizacionService } from '../services/cotizacionService';

export const usePdfManager = () => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [pdfLoading, setPdfLoading] = useState(false);

  const manejarPdf = async (cotizacion: any, accion: 'ver' | 'descargar') => {
    try {
      setPdfLoading(true);
      const blob = await CotizacionService.obtenerPdf(cotizacion.id);
      const fileUrl = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));

      if (accion === 'ver') {
        setPdfUrl(fileUrl);
        setIsPdfModalOpen(true);
      } else if (accion === 'descargar') {
        const link = document.createElement('a');
        link.href = fileUrl;
        link.setAttribute('download', `Cotizacion_${cotizacion.codigo_cotizacion}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(fileUrl);
      }
    } catch (error) {
      console.error("Error al obtener el PDF:", error);
      alert("Hubo un error al generar o descargar el documento.");
    } finally {
      setPdfLoading(false);
    }
  };

  const cerrarModalPdf = () => {
    setIsPdfModalOpen(false);
    if (pdfUrl) {
      window.URL.revokeObjectURL(pdfUrl);
      setPdfUrl('');
    }
  };

  return { isPdfModalOpen, pdfUrl, pdfLoading, manejarPdf, cerrarModalPdf };
};