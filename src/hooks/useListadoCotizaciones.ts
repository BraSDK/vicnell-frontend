import { useCotizacionesData } from './useCotizacionesData';
import { usePdfManager } from './usePdfManager';
import { useCotizacionEditor } from './useCotizacionEditor';
import { useCotizacionDetalle } from './useCotizacionDetalle';

export const useListadoCotizaciones = () => {
  // 1. Data y Filtros
  const dataCotizaciones = useCotizacionesData();
  
  // 2. Manejo de PDFs
  const pdfManager = usePdfManager();
  
  // 3. Edición (le pasamos la función de recargar datos)
  const editor = useCotizacionEditor(dataCotizaciones.cargarCotizaciones);
  
  // 4. Detalle
  const detalle = useCotizacionDetalle();

  // Devolvemos todo estructurado para la vista
  return {
    ...dataCotizaciones,
    ...pdfManager,
    ...editor,
    ...detalle,
  };
};