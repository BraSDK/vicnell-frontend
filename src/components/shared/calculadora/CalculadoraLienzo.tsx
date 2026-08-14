import React, { forwardRef } from 'react';

interface Props {
  parametros: any;
  calculoCorte: any;
  factorEscala: number;
}

// Usamos forwardRef para pasar la referencia del div al componente padre (html2canvas lo necesita)
const CalculadoraLienzo = forwardRef<HTMLDivElement, Props>(({ parametros, calculoCorte, factorEscala }, ref) => {
  return (
    <div className="flex-1 flex items-center justify-center overflow-auto rounded-xl border border-gray-300 bg-white/50 pattern-grid">
      
      {/* EL LIENZO QUE SE FOTOGRAFÍA (AQUÍ EVITAMOS CLASES DE COLOR DE TAILWIND) */}
      <div 
        ref={ref} 
        className="relative flex flex-wrap content-start"
        style={{ 
          width: parametros.pliegoAncho * factorEscala, 
          height: parametros.pliegoAlto * factorEscala,
          paddingTop: parametros.pinza * factorEscala,
          backgroundColor: '#ffffff', // Forzamos HEX blanco
          border: '2px solid #1e293b' // Forzamos HEX en el borde
        }}
      >
        {/* Zona de la Pinza */}
        {parametros.pinza > 0 && (
          <div 
            className="absolute top-0 left-0 right-0 flex items-center justify-center"
            style={{ 
              height: parametros.pinza * factorEscala,
              backgroundColor: 'rgba(239, 68, 68, 0.2)' // rgba equivalente a bg-red-500/20
            }}
          >
            <span 
              className="text-[10px] font-bold" 
              style={{ color: '#b91c1c' }} /* Equivalente a text-red-700 */
            >
              ZONA DE PINZA ({parametros.pinza}cm)
            </span>
          </div>
        )}

        {/* Rectángulos de corte */}
        {calculoCorte && Array.from({ length: calculoCorte.total }).map((_, i) => (
          <div 
            key={i} 
            className="flex flex-col items-center justify-center"
            style={{
              width: (calculoCorte.corteUsadoAncho * factorEscala),
              height: (calculoCorte.corteUsadoAlto * factorEscala),
              marginRight: parametros.calle * factorEscala,
              marginBottom: parametros.calle * factorEscala,
              backgroundColor: 'rgba(239, 246, 255, 0.5)', // equivalente a bg-blue-50/50
              border: '1px solid #60a5fa' // equivalente a border-blue-400
            }}
          >
            <span 
              className="text-[10px] font-semibold leading-tight"
              style={{ color: '#1e40af' }} /* Equivalente a text-blue-800 */
            >
              {parametros.corteAncho}x{parametros.corteAlto}
            </span>
          </div>
        ))}
      </div>
      
    </div>
  );
});

export default CalculadoraLienzo;