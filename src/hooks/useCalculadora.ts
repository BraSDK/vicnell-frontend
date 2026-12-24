import { useState, useMemo, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const calcularPiezas = (disponible: number, pieza: number, calle: number): number => {
  if (disponible < pieza || pieza <= 0) return 0;
  return Math.floor((disponible + calle) / (pieza + calle));
};

export interface FormatoSeleccionable {
  id?: number;
  nombre: string;
  ancho: number;
  alto: number;
  material_id?: number | null;
  proveedor_id?: number | null;
}

const getKey = (f: FormatoSeleccionable) => (f.id ? `custom-${f.id}` : `std-${f.nombre}`);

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
    pliegoKey: '',
    corteKey: '',
    material_id: null as number | null,
    proveedor_id: null as number | null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParametros((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
      // Si edita dimensiones a mano, limpiamos la selección del select correspondiente
      ...(name === 'pliegoAncho' || name === 'pliegoAlto' ? { pliegoKey: '' } : {}),
      ...(name === 'corteAncho' || name === 'corteAlto' ? { corteKey: '' } : {}),
    }));
  };

  const seleccionarFormato = (
    tipo: 'pliego' | 'corte',
    keySeleccionada: string,
    lista: FormatoSeleccionable[]
  ) => {
    if (!keySeleccionada) {
      setParametros((prev) => ({
        ...prev,
        ...(tipo === 'pliego' ? { pliegoKey: '' } : { corteKey: '' }),
      }));
      return;
    }

    const encontrado = lista.find((f) => getKey(f) === keySeleccionada);
    if (!encontrado) return;
    console.log('Formato encontrado:', encontrado);

    setParametros((prev) => ({
      ...prev,
      ...(tipo === 'pliego'
        ? {
            pliegoAncho: encontrado.ancho,
            pliegoAlto: encontrado.alto,
            pliegoKey: keySeleccionada,
          }
        : {
            corteAncho: encontrado.ancho,
            corteAlto: encontrado.alto,
            corteKey: keySeleccionada,
          }),
      // Si el formato personalizado trae material/proveedor, los guardamos para autocompletar
      ...(encontrado.material_id ? { material_id: Number(encontrado.material_id) } : {}),
      ...(encontrado.proveedor_id ? { proveedor_id: Number(encontrado.proveedor_id) } : {}),
    }));
  };

  const calculoCorte = useMemo(() => {
    const { pliegoAncho, pliegoAlto, corteAncho, corteAlto, pinza, calle } = parametros;
    if (!pliegoAncho || !pliegoAlto || !corteAncho || !corteAlto) return null;

    const altoUtil = Math.max(0, pliegoAlto - pinza);
    const anchoUtil = pliegoAncho;

    const evaluarAcomodo = (w1: number, h1: number, w2: number, h2: number, esGirado: boolean) => {
      const cols1 = calcularPiezas(anchoUtil, w1, calle);
      const rows1 = calcularPiezas(altoUtil, h1, calle);
      const cantPrincipal = cols1 * rows1;

      const usadoAncho1 = cols1 > 0 ? cols1 * w1 + (cols1 - 1) * calle : 0;
      const usadoAlto1 = rows1 > 0 ? rows1 * h1 + (rows1 - 1) * calle : 0;

      // Sobrante inferior (para acomodar piezas en sentido contrario/horizontal)
      const altoLibreAbajo = altoUtil - usadoAlto1 - (rows1 > 0 ? calle : 0);
      const colsAbajo = calcularPiezas(anchoUtil, w2, calle);
      const rowsAbajo = calcularPiezas(altoLibreAbajo, h2, calle);
      const cantAbajo = colsAbajo * rowsAbajo;

      // Sobrante lateral derecho
      const anchoLibreDerecha = anchoUtil - usadoAncho1 - (cols1 > 0 ? calle : 0);
      const colsDerecha = calcularPiezas(anchoLibreDerecha, w2, calle);
      const rowsDerecha = calcularPiezas(altoUtil, h2, calle);
      const cantDerecha = colsDerecha * rowsDerecha;

      const usarAbajo = cantAbajo >= cantDerecha;
      const extra = usarAbajo
        ? { ubicacion: 'abajo' as const, cols: colsAbajo, rows: rowsAbajo, ancho: w2, alto: h2, cantidad: cantAbajo }
        : { ubicacion: 'derecha' as const, cols: colsDerecha, rows: rowsDerecha, ancho: w2, alto: h2, cantidad: cantDerecha };

      return {
        // Mantenemos exactamente las mismas propiedades que ya usabas
        total: cantPrincipal + extra.cantidad,
        corteUsadoAncho: w1,
        corteUsadoAlto: h1,
        esGirado,
        // Nuevos bloques para dibujar en CalculadoraLienzo
        principal: { cols: cols1, rows: rows1, ancho: w1, alto: h1, cantidad: cantPrincipal },
        extra,
      };
    };

    const opcionNormal = evaluarAcomodo(corteAncho, corteAlto, corteAlto, corteAncho, false);
    const opcionGirado = evaluarAcomodo(corteAlto, corteAncho, corteAncho, corteAlto, true);

    return opcionGirado.total > opcionNormal.total ? opcionGirado : opcionNormal;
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
        
      console.log('Enviando a onGuardarCorte:', parametros);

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
    generarYEnviarPDF,
    seleccionarFormato
  };
};