import React from 'react';
import { Pencil, Trash2, Ruler, FileText, FileCheck } from 'lucide-react';
import type { MedidaMaterial } from '../../types/materiales';

interface Props {
  medidas: MedidaMaterial[];
  loading: boolean;
  onEditar: (medida: MedidaMaterial) => void;
  onEliminar: (id: number) => void;
  onVerPdf: (rutaArchivo: string) => void;
}

const TablaMedidas: React.FC<Props> = ({ medidas, loading, onEditar, onEliminar, onVerPdf }) => {
  // Función auxiliar para obtener la URL completa del PDF
  const obtenerUrlPdf = (rutaRelativa: string) => {
    // Reemplaza "http://localhost:8000" por la URL base de tu API o usa variables de entorno
    // Ej: return `${import.meta.env.VITE_API_URL?.replace('/api', '')}/storage/${rutaRelativa}`;
    return `http://localhost:8000/storage/${rutaRelativa}`;
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500 animate-pulse">
        Cargando medidas y costos...
      </div>
    );
  }

  if (!Array.isArray(medidas) || medidas.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
          <Ruler size={24} />
        </div>
        <h3 className="text-base font-semibold text-gray-800">No hay medidas registradas</h3>
        <p className="text-sm text-gray-500 mt-1">Registra las dimensiones, unidad y costo base de un material.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase text-gray-500 tracking-wider">
              <th className="p-4">Material</th>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Dimensiones / Unidad</th>
              <th className="p-4 text-right">Costo Base (S/.)</th>
              <th className="p-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {medidas.map((medida) => (
              <tr key={medida.id} className="table-row transition hover:bg-gray-50">
                <td className="p-4">
                  <p className="font-semibold text-gray-900">{medida.material?.nombre}</p>
                  <p className="text-xs text-gray-500">{medida.material?.tipo?.nombre}</p>
                </td>
                <td className="p-4 text-gray-600">{medida.proveedor?.razon_social}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-800">
                      {medida.ancho_cm} x {medida.alto_cm} cm
                    </span>
                    <span className="text-gray-500">({medida.unidad_medida})</span>
                    
                    {/* Pequeño indicador de que existe el archivo (opcional ya que ahora hay botón) */}
                    {medida.pdf_corte_base && (
                      <span title="Plano adjunto" className="text-emerald-500">
                        <FileCheck size={16} />
                      </span>
                    )}
                  </div>
                </td>
                <td className="p-4 font-mono font-bold text-gray-900 text-right">
                  {Number(medida.costo_base).toFixed(2)}
                </td>
                <td className="p-4 flex justify-center gap-2 mt-2">
                  
                  {/* NUEVO BOTÓN: Ver PDF */}
                  {medida.pdf_corte_base && typeof medida.pdf_corte_base === 'string' && (
                  <button 
                    onClick={() => onVerPdf(medida.pdf_corte_base as string)} // <--- NUEVO
                    className="p-1.5 text-emerald-600 hover:bg-emerald-100 rounded transition flex items-center justify-center"
                    title="Ver plano de corte"
                  >
                    <FileText size={16} />
                  </button>
                )}

                  <button 
                    onClick={() => onEditar(medida)}
                    className="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition flex items-center justify-center"
                    title="Editar"
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => medida.id && onEliminar(medida.id)}
                    className="p-1.5 text-red-500 hover:bg-red-100 rounded transition flex items-center justify-center"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaMedidas;