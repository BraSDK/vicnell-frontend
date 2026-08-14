import { useState, useMemo, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Definimos exactamente los 3 parámetros que enviaremos al padre
export const useCalculadora = (
  onGuardarCorte: (archivoPdf: File, metricas: any, parametrosBase: any) => void,
  onClose: () => void
) => {
  const lienzoRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const [parametros, setParametros] = useState({
    pliegoAncho: 70, pliegoAlto: 100,
    corteAncho: 21, corteAlto: 29.7,
    pinza: 1.5, calle: 0.3,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParametros(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const calculoCorte = useMemo(() => {
    const { pliegoAncho, pliegoAlto, corteAncho, corteAlto, pinza, calle } = parametros;
    if (!pliegoAncho || !pliegoAlto || !corteAncho || !corteAlto) return null;

    const altoUtil = pliegoAlto - pinza;
    
    // Normal
    const colNormal = Math.floor(pliegoAncho / (corteAncho + calle));
    const filNormal = Math.floor(altoUtil / (corteAlto + calle));
    const totalNormal = colNormal * filNormal;

    // Girado
    const colGirado = Math.floor(pliegoAncho / (corteAlto + calle));
    const filGirado = Math.floor(altoUtil / (corteAncho + calle));
    const totalGirado = colGirado * filGirado;

    const esGirado = totalGirado > totalNormal;
    
    return {
      total: esGirado ? totalGirado : totalNormal,
      corteUsadoAncho: esGirado ? corteAlto : corteAncho,
      corteUsadoAlto: esGirado ? corteAncho : corteAlto,
      esGirado
    };
  }, [parametros]);

  const generarYEnviarPDF = async () => {
    if (!lienzoRef.current || !calculoCorte) return;
    setIsExporting(true);

    try {
      const canvas = await html2canvas(lienzoRef.current, { 
        scale: 1, // Redujimos la escala a 1 para evitar archivos gigantes
        logging: false, 
        useCORS: true,  
        backgroundColor: '#ffffff' 
      });
      
      // CAMBIO CLAVE: Usamos JPEG con calidad al 70% en vez de PNG
      const imgData = canvas.toDataURL('image/jpeg', 0.7);

      const orientacion = parametros.pliegoAncho > parametros.pliegoAlto ? 'landscape' : 'portrait';
      const pdf = new jsPDF({
        orientation: orientacion,
        unit: 'cm',
        format: [parametros.pliegoAncho, parametros.pliegoAlto]
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, parametros.pliegoAncho, parametros.pliegoAlto);
        
      const pdfBlob = pdf.output('blob');
      const file = new File([pdfBlob], `plano_corte_${parametros.corteAncho}x${parametros.corteAlto}.pdf`, { type: 'application/pdf' });
        
      onGuardarCorte(file, calculoCorte, parametros);
      onClose();
      
    } catch (error) {
      console.error('Error real al generar PDF:', error);
      alert('Hubo un error al exportar el plano.');
    } finally {
      setIsExporting(false);
    }
  };
  
  return {
    lienzoRef,
    isExporting,
    parametros,
    handleInputChange,
    calculoCorte,
    generarYEnviarPDF
  };
};