import React from 'react';
import type { TipoFormatoCorte } from '../../types/formatoCorte';
import type { Proveedor } from '../../types/proveedor';
import type { Material } from '../../types/materiales';

interface Props {
  tipo: TipoFormatoCorte;
  setTipo: (valor: TipoFormatoCorte) => void;
  nombre: string;
  setNombre: (valor: string) => void;
  ancho: string;
  setAncho: (valor: string) => void;
  alto: string;
  setAlto: (valor: string) => void;
  proveedorId: string;
  setProveedorId: (valor: string) => void;
  materialId: string;
  setMaterialId: (valor: string) => void;
  proveedores: Proveedor[];
  materiales: Material[];
}

const SeccionDatosFormato: React.FC<Props> = ({
  tipo,
  setTipo,
  nombre,
  setNombre,
  ancho,
  setAncho,
  alto,
  setAlto,
  proveedorId,
  setProveedorId,
  materialId,
  setMaterialId,
  proveedores,
  materiales,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          Tipo de Formato *
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(['corte', 'pliego'] as TipoFormatoCorte[]).map((opcion) => (
            <button
              key={opcion}
              type="button"
              onClick={() => setTipo(opcion)}
              className={`py-2 text-xs font-semibold rounded-lg border transition ${
                tipo === opcion
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {opcion === 'corte' ? 'Tamaño Final (Corte)' : 'Material Base (Pliego)'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          Nombre *
        </label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          placeholder={
            tipo === 'corte'
              ? 'Ej: Folder A4 c/ bolsillo'
              : 'Ej: Pliego Couché Especial'
          }
          className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Ancho (cm) *
          </label>
          <input
            type="number"
            step="0.01"
            min="0.1"
            value={ancho}
            onChange={(e) => setAncho(e.target.value)}
            required
            placeholder="0.0"
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Alto (cm) *
          </label>
          <input
            type="number"
            step="0.01"
            min="0.1"
            value={alto}
            onChange={(e) => setAlto(e.target.value)}
            required
            placeholder="0.0"
            className="w-full px-3.5 py-2.5 text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Proveedor
          </label>
          <select
            value={proveedorId}
            onChange={(e) => setProveedorId(e.target.value)}
            className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          >
            <option value="">Sin asignar</option>
            {proveedores.map((p) => (
              <option key={p.id} value={p.id}>
                {p.razon_social}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Material
          </label>
          <select
            value={materialId}
            onChange={(e) => setMaterialId(e.target.value)}
            className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          >
            <option value="">Sin asignar</option>
            {materiales.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SeccionDatosFormato;