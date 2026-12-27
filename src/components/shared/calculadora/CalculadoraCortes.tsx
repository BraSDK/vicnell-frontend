import React from 'react';
import CalculadoraControles from './CalculadoraControles';
import CalculadoraLienzo from './CalculadoraLienzo';
import { createPortal } from 'react-dom';
import { useCalculadora } from '../../../hooks/useCalculadora';
import { useFormatosCorte } from '../../../hooks/useFormatosCorte';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  // SOLUCIÓN AL ERROR: Actualizamos la firma para que acepte 3 parámetros
  onGuardarCorte: (datosArchivo: File, metricas: any, parametrosBase: any) => void; 
}

const CalculadoraCortes: React.FC<Props> = ({ isOpen, onClose, onGuardarCorte }) => {
  // Extraemos toda la lógica desde nuestro custom hook
  const { 
    lienzoRef, isExporting, parametros, handleInputChange, seleccionarFormato, calculoCorte, generarYEnviarPDF 
  } = useCalculadora(onGuardarCorte, onClose);

  const { todosPliegos, todosCortes, cargarFormatos } = useFormatosCorte();

    React.useEffect(() => {
    if (isOpen) {
      cargarFormatos();
    }
  }, [isOpen, cargarFormatos]);

  const FACTOR_ESCALA = 4; 

  if (!isOpen) return null;

  return createPortal(
    <>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl flex overflow-hidden h-[85vh]">
        
        <CalculadoraControles 
          parametros={parametros}
          pliegos={todosPliegos}
          cortes={todosCortes}
          onChange={handleInputChange}
          onSelectFormato={seleccionarFormato}
          onClose={onClose}
        />

        {/* ÁREA DE VISUALIZACIÓN */}
        <div className="flex-1 min-h-0 bg-gray-200/60 p-6 flex flex-col gap-4 overflow-hidden">
          
          <CalculadoraLienzo 
            ref={lienzoRef} 
            parametros={parametros} 
            calculoCorte={calculoCorte} 
            factorEscala={FACTOR_ESCALA} 
          />

          {/* Resumen Footer */}
          <div className="shrink-0 bg-white/95 backdrop-blur-md border border-gray-200 p-5 rounded-xl shadow-xl flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Rendimiento Óptimo</p>
              <p className="text-3xl font-black text-gray-900 leading-none">
                {calculoCorte?.total || 0} 
                <span className="text-sm font-semibold text-gray-500 ml-2 uppercase">Cortes por pliego</span>
              </p>
              {calculoCorte?.esGirado && (
                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold mt-1 inline-block">
                  Cortes Girados (90°)
                </span>
              )}
            </div>
            
            <button 
              disabled={!calculoCorte?.total || isExporting}
              onClick={generarYEnviarPDF}
              className="px-8 py-3 bg-blue-700 hover:bg-blue-800 disabled:bg-gray-400 text-white text-sm font-bold rounded-xl shadow-sm transition flex items-center gap-2"
            >
              {isExporting ? 'Procesando PDF...' : 'Confirmar y Adjuntar PDF'}
            </button>
          </div>

        </div>
      </div>
    </div>
    </>,
    document.body
  );
};

export default CalculadoraCortes;