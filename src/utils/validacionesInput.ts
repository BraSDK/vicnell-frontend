/**
 * Filtra cualquier carácter que no sea número y limita la longitud máxima.
 */
export const soloDigitos = (valor: string, maxLength: number): string => {
  return valor.replace(/\D/g, '').slice(0, maxLength);
};

/**
 * Validaciones rápidas antes de enviar el formulario
 */
export const validarRuc = (ruc: string): boolean => {
  return !ruc || /^\d{11}$/.test(ruc);
};

export const validarTelefonoPeru = (telefono: string): boolean => {
  return !telefono || /^9\d{8}$/.test(telefono);
};

export const existeRucDuplicado = (
  ruc: string,
  registros: { id?: number; ruc?: string }[],
  idActual?: number
): boolean => {
  const rucLimpio = ruc?.trim();
  if (!rucLimpio) return false;

  return registros.some(
    (item) => item.ruc?.trim() === rucLimpio && item.id !== idActual
  );
};