import { useMemo } from 'react';
import type { Maquina } from '../types/maquina';
import type { MedidaMaterial } from '../types/materiales';

export const useMaquinasFiltradas = (
  formData: Partial<MedidaMaterial>, 
  todasLasMaquinas: Maquina[]
) => {
  const maquinasDisponibles = useMemo(() => {
    // Si aún no hay medidas calculadas o no hay máquinas, mostramos todo
    if (!formData.ancho_cm || !formData.alto_cm || todasLasMaquinas.length === 0) {
      return todasLasMaquinas;
    }

    const papelAncho = Number(formData.ancho_cm);
    const papelAlto = Number(formData.alto_cm);

    return todasLasMaquinas.filter(maq => {
      // Verificamos si entra en posición Normal
      const entraNormal = 
        (papelAncho <= maq.formato_max_ancho && papelAlto <= maq.formato_max_alto);

      // Verificamos si entra Girado (90 grados)
      const entraGirado = 
        (papelAlto <= maq.formato_max_ancho && papelAncho <= maq.formato_max_alto);

      // Si cumple de cualquiera de las dos formas, la máquina es compatible
      return entraNormal || entraGirado;
    });
  }, [formData.ancho_cm, formData.alto_cm, todasLasMaquinas]);

  return { maquinasDisponibles };
};