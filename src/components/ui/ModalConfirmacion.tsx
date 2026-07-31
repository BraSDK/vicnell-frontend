import { createPortal } from "react-dom";

// 1. Agregamos 'tipo' a la interfaz y hacemos 'onConfirm' opcional
interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void; // El signo ? permite usarlo como alerta simple
  titulo: string;
  mensaje: string;
  tipo?: "success" | "error"; // Agregado para que TypeScript lo reconozca
  textoBoton?: string;
}

const ICONOS_POR_TIPO = {
  success: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  error: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  )
};

const ESTILOS_POR_TIPO = {
  success: {
    bgIcon: "bg-green-50 text-green-500",
    btnConfirm: "bg-green-600 hover:bg-green-700 focus:ring-green-500"
  },
  error: {
    bgIcon: "bg-red-50 text-red-500",
    btnConfirm: "bg-red-600 hover:bg-red-700 focus:ring-red-500"
  }
};

const ModalConfirmacion: React.FC<Props> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  titulo, 
  mensaje, 
  tipo = "success", // Ahora TypeScript ya sabe qué es esto
  textoBoton = "Aceptar" 
}) => {
  if (!isOpen) return null;

  const estilos = ESTILOS_POR_TIPO[tipo];
  const icono = ICONOS_POR_TIPO[tipo];

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden z-10 animate-[fadeIn_200ms_ease-out] border border-gray-100">
        <div className="p-6 text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${estilos.bgIcon}`}>
            {icono}
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{titulo}</h3>
          <p className="text-sm text-gray-500">{mensaje}</p>
        </div>
        <div className="p-4 bg-gray-50 flex gap-3 justify-end">
          {/* Solo muestra "Cancelar" si pasaste una función onConfirm */}
          {onConfirm && (
            <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-200 rounded-lg transition">
              Cancelar
            </button>
          )}
          <button 
            onClick={onConfirm || onClose} 
            className={`px-4 py-2 text-sm font-semibold text-white rounded-lg transition ${estilos.btnConfirm}`}
          >
            {textoBoton}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ModalConfirmacion;
