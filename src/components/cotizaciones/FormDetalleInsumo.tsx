import React, { useState, useMemo } from 'react';
// Reutilizamos la interfaz del Hook para el tipado correcto
import type{ ItemUnificado } from '../../types/cotizacion'; // Ajusta la ruta a tu hook
import { Box, Settings } from 'lucide-react';

interface Props {
  catalogo: ItemUnificado[];
  proveedores: any[];
  selectedItemId: string;
  setSelectedItemId: (val: string) => void;
  cantidadInput: number;
  setCantidadInput: (val: number) => void;
  onAgregar: () => void;
}

const FormDetalleInsumo: React.FC<Props> = ({
  catalogo,
  proveedores,
  selectedItemId,
  setSelectedItemId,
  cantidadInput,
  setCantidadInput,
  onAgregar
}) => {

  // Estados locales para los filtros
  const [tipoFiltro, setTipoFiltro] = useState<'medida_material' | 'servicio'>('medida_material');
  const [proveedorFiltro, setProveedorFiltro] = useState<string>('');

  // Cuando cambia el tipo (Material/Servicio), reseteamos los selects dependientes
  const handleCambioTipo = (tipo: 'medida_material' | 'servicio') => {
    setTipoFiltro(tipo);
    setProveedorFiltro('');
    setSelectedItemId('');
  };

  // Cuando cambia el proveedor, reseteamos el ítem seleccionado
  const handleCambioProveedor = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProveedorFiltro(e.target.value);
    setSelectedItemId('');
  };

  // 1. Filtrar Proveedores: Solo mostrar los que ofrecen el "tipo" seleccionado
  const proveedoresDisponibles = useMemo(() => {
    const idsProveedoresValidos = new Set(
      catalogo.filter(item => item.tipo_item === tipoFiltro).map(item => item.proveedor_id)
    );
    return proveedores.filter(p => idsProveedoresValidos.has(p.id));
  }, [catalogo, proveedores, tipoFiltro]);

  // 2. Filtrar Catálogo: Según el "tipo" y el "proveedor" seleccionado
  const catalogoFiltrado = useMemo(() => {
    return catalogo.filter(item => {
      const cumpleTipo = item.tipo_item === tipoFiltro;
      const cumpleProveedor = proveedorFiltro ? item.proveedor_id === Number(proveedorFiltro) : true;
      return cumpleTipo && cumpleProveedor;
    });
  }, [catalogo, tipoFiltro, proveedorFiltro]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
        2. Desglose de Costos Directos
      </h3>
      
      {/* Selector de Tipo (Botones estilo Tabs) */}
      <div className="flex bg-gray-100/80 p-1 rounded-lg mb-5 w-full sm:w-max">
        <button
          onClick={() => handleCambioTipo('medida_material')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all flex-1 sm:flex-none justify-center ${
            tipoFiltro === 'medida_material' 
              ? 'bg-white text-blue-700 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Box size={16} /> Materia Prima
        </button>
        <button
          onClick={() => handleCambioTipo('servicio')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all flex-1 sm:flex-none justify-center ${
            tipoFiltro === 'servicio' 
              ? 'bg-white text-purple-700 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <Settings size={16} /> Mano de Obra (Terceros)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        
        {/* Filtro Proveedor */}
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Filtro: Proveedor
          </label>
          <select 
            value={proveedorFiltro} 
            onChange={handleCambioProveedor}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          >
            <option value="">Todos los proveedores</option>
            {proveedoresDisponibles.map(p => (
              <option key={p.id} value={p.id}>{p.razon_social}</option>
            ))}
          </select>
        </div>

        {/* Select de Ítems (Dependiente) */}
        <div className="md:col-span-5">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Seleccionar Ítem *
          </label>
          <select 
            value={selectedItemId} 
            onChange={(e) => setSelectedItemId(e.target.value)}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          >
            <option value="">Seleccione...</option>
            {catalogoFiltrado.map(i => (
              <option key={i.unique_id} value={i.unique_id}>
                {i.nombre} — S/. {i.costo_base.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        {/* Cantidad */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
            Cantidad *
          </label>
          <input 
            type="number" 
            min={1} 
            value={cantidadInput} 
            onChange={(e) => setCantidadInput(parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition font-mono" 
          />
        </div>

        {/* Botón */}
        <div className="md:col-span-2">
          <button 
            type="button" 
            onClick={onAgregar}
            disabled={!selectedItemId || cantidadInput < 1}
            className="btn-primary w-full py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50 transition shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Añadir</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FormDetalleInsumo;