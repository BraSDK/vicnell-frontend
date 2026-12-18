import React, { forwardRef } from 'react';

interface Props {
  parametros: any;
  calculoCorte: any;
  factorEscala: number;
}

// Usamos forwardRef para pasar la referencia del div al componente padre (html2canvas lo necesita)
const CalculadoraLienzo = forwardRef<HTMLDivElement, Props>(({ parametros, calculoCorte, factorEscala }, ref) => {
  const callePx = parametros.calle * factorEscala;
  const principal = calculoCorte?.principal;
  const extra = calculoCorte?.extra;

  return (
    <div className="flex-1 flex items-center justify-center overflow-auto rounded-xl border border-gray-300 bg-white/50 pattern-grid p-4">
      
      {/* EL LIENZO QUE SE FOTOGRAFÍA (AQUÍ EVITAMOS CLASES DE COLOR DE TAILWIND) */}
      <div 
        ref={ref} 
        className="relative"
        style={{ 
          boxSizing: 'content-box', // Evita que el borde de 2px reste espacio interno
          width: parametros.pliegoAncho * factorEscala, 
          height: parametros.pliegoAlto * factorEscala,
          paddingTop: parametros.pinza * factorEscala,
          backgroundColor: '#ffffff',
          border: '2px solid #1e293b'
        }}
      >
        {/* Zona de la Pinza */}
        {parametros.pinza > 0 && (
          <div 
            className="absolute top-0 left-0 right-0 flex items-center justify-center"
            style={{ 
              height: parametros.pinza * factorEscala,
              backgroundColor: 'rgba(239, 68, 68, 0.2)'
            }}
          >
            <span 
              className="text-[10px] font-bold" 
              style={{ color: '#b91c1c' }}
            >
              ZONA DE PINZA ({parametros.pinza}cm)
            </span>
          </div>
        )}

        {/* Contenedor de bloques de corte (Principal + Sobrante rotado) */}
        {calculoCorte && principal && (
          <div
            style={{
              display: 'flex',
              flexDirection: extra?.ubicacion === 'derecha' ? 'row' : 'column',
              gap: callePx,
            }}
          >
            {/* BLOQUE PRINCIPAL (39 cortes verticales en azul) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${principal.cols}, ${principal.ancho * factorEscala}px)`,
                gap: callePx,
              }}
            >
              {Array.from({ length: principal.cantidad }).map((_, i) => (
                <div 
                  key={`p-${i}`} 
                  className="flex flex-col items-center justify-center overflow-hidden"
                  style={{
                    width: principal.ancho * factorEscala,
                    height: principal.alto * factorEscala,
                    backgroundColor: 'rgba(239, 246, 255, 0.6)',
                    border: '1px solid #60a5fa'
                  }}
                >
                  <span 
                    className="text-[9px] font-semibold leading-tight whitespace-nowrap"
                    style={{ color: '#1e40af' }}
                  >
                    {principal.ancho}x{principal.alto}
                  </span>
                </div>
              ))}
            </div>

            {/* BLOQUE SOBRANTE EN HORIZONTAL (2 cortes de 29.7x5 en verde) */}
            {extra && extra.cantidad > 0 && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${extra.cols}, ${extra.ancho * factorEscala}px)`,
                  gap: callePx,
                }}
              >
                {Array.from({ length: extra.cantidad }).map((_, i) => (
                  <div 
                    key={`e-${i}`} 
                    className="flex flex-col items-center justify-center overflow-hidden"
                    style={{
                      width: extra.ancho * factorEscala,
                      height: extra.alto * factorEscala,
                      backgroundColor: 'rgba(236, 253, 245, 0.85)',
                      border: '1px solid #10b981'
                    }}
                  >
                    <span 
                      className="text-[9px] font-semibold leading-tight whitespace-nowrap"
                      style={{ color: '#065f46' }}
                    >
                      {extra.ancho}x{extra.alto}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
    </div>
  );
});

export default CalculadoraLienzo;