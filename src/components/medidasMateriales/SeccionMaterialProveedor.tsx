import React from 'react';
import type { Material } from '../../types/materiales';
import type { Proveedor } from '../../types/proveedor';

interface Props {
  formData: any;
  materiales: Material[];
  proveedores: Proveedor[];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const SeccionMaterialProveedor: React.FC<Props> = ({ formData, materiales, proveedores, onChange }) => (
  <div className="grid grid-cols-2 gap-3">
    <div>
      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Material Base *</label>
      <select name="material_id" value={formData.material_id || ''} onChange={onChange} required className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition">
        <option value="" disabled>Seleccione...</option>
        {materiales.map((mat) => (
          <option key={mat.id} value={mat.id}>{mat.nombre}</option>
        ))}
      </select>
    </div>
    <div>
      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Proveedor *</label>
      <select name="proveedor_id" value={formData.proveedor_id || ''} onChange={onChange} required className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition">
        <option value="" disabled>Seleccione...</option>
        {proveedores.map((prov) => (
          <option key={prov.id} value={prov.id}>{prov.razon_social}</option>
        ))}
      </select>
    </div>
  </div>
);

export default SeccionMaterialProveedor;