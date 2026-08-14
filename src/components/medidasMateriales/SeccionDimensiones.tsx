import React from 'react';
import { Calculator, CheckCircle } from 'lucide-react';

interface Props {
  formData: any;
  onOpenCalculadora: () => void;
}

const SeccionDimensiones: React.FC<Props> = ({ formData, onOpenCalculadora }) => (
  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 space-y-4">
    <div className="flex justify-between items-center">
      <p className="text-xs font-bold text-blue-800 uppercase tracking-wider">Dimensiones y Plano</p>
      <button type="button" onClick={onOpenCalculadora} className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded flex items-center gap-1.5 transition shadow-sm">
        <Calculator size={14} /> Usar Calculadora
      </button>
    </div>
    
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Ancho (cm) *</label>
        <input type="number" name="ancho_cm" value={formData.ancho_cm || ''} readOnly placeholder="Automático" className="w-full px-3 py-2 text-sm font-mono bg-gray-100 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed focus:outline-none" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Alto (cm) *</label>
        <input type="number" name="alto_cm" value={formData.alto_cm || ''} readOnly placeholder="Automático" className="w-full px-3 py-2 text-sm font-mono bg-gray-100 border border-gray-200 rounded-lg text-gray-500 cursor-not-allowed focus:outline-none" />
      </div>
    </div>
    
    {formData.pdf_corte_base && (
      <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 text-xs font-semibold">
        <CheckCircle size={16} /> Plano de corte generado y adjunto
      </div>
    )}
  </div>
);

export default SeccionDimensiones;