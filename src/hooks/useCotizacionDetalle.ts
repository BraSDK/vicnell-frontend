import { useState } from 'react';

export const useCotizacionDetalle = () => {
  const [isDrawerDetalleOpen, setIsDrawerDetalleOpen] = useState(false);
  const [cotizacionParaDetalle, setCotizacionParaDetalle] = useState<any | null>(null);

  const abrirDrawerDetalle = (cotizacion: any) => {
    setCotizacionParaDetalle(cotizacion);
    setIsDrawerDetalleOpen(true);
  };

  const cerrarDrawerDetalle = () => {
    setIsDrawerDetalleOpen(false);
    setCotizacionParaDetalle(null);
  };

  return { isDrawerDetalleOpen, cotizacionParaDetalle, abrirDrawerDetalle, cerrarDrawerDetalle };
};