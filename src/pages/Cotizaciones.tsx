import React from 'react';
import { useCotizaciones } from '../hooks/useCotizaciones';
import { useMaquinas } from '../hooks/useMaquinas';
import TablaDetallesCotizacion from '../components/cotizaciones/TablaDetallesCotizacion';
import FormDetalleInsumo from '../components/cotizaciones/FormDetalleInsumo';
import PanelSimuladorMargenes from '../components/cotizaciones/PanelSimuladorMargenes';

const Cotizaciones: React.FC = () => {
  const { maquinas } = useMaquinas();
  const { 
    clientes, proveedores, catalogo, 
    loading, clienteId, setClienteId, 
    tiempoEntrega, setTiempoEntrega, 
    formaPago, setFormaPago, incluyeIgv, setIncluyeIgv,
    detalles, selectedItemId, setSelectedItemId, 
    cantidadInput, setCantidadInput, 
    agregarDetalle, eliminarDetalle, agregarDetalleMaquina, actualizarCampoDetalle,
    costoTotalProveedores,
    porcentajeMargen1, porcentajeMargen2, porcentajeMargen3,
    precioEscala1, precioEscala2, precioEscala3,
    esMargenPersonalizado,
    enviarCotizacion 
  } = useCotizaciones();

  // Skeleton Loader (Carga visual en lugar de texto simple)
  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 bg-gray-200 rounded-lg w-1/3"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="h-40 bg-gray-200 rounded-xl"></div>
            <div className="h-40 bg-gray-200 rounded-xl"></div>
            <div className="h-64 bg-gray-200 rounded-xl"></div>
          </div>
          <div className="h-[500px] bg-slate-800/40 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado Principal */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Motor de Cotizaciones</h2>
        <p className="text-gray-500 text-sm mt-0.5">
          Sprint 2: Configuración de escalas de precios automáticas basadas en costos de maquila e insumos.
        </p>
      </div>

      {/* Grid de Operaciones */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* COLUMNA IZQUIERDA: Configuración y Carrito (Ocupa 2/3) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tarjeta de Cabecera */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">
              1. Datos de Cabecera
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Cliente Solicitante *
                </label>
                <select
                  value={clienteId}
                  onChange={(e) => setClienteId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                >
                  <option value="">Seleccione una empresa...</option>
                  {Array.isArray(clientes) &&
                    clientes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.razon_social}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Tiempo Estimado de Entrega (Días) *
                </label>
                <input
                  type="number"
                  min={1}
                  value={tiempoEntrega}
                  onChange={(e) => setTiempoEntrega(parseInt(e.target.value) || 1)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Forma de Pago
                </label>
                <input
                  type="text"
                  list="opciones-pago"
                  value={formaPago}
                  onChange={(e) => setFormaPago(e.target.value)}
                  placeholder="Ej. Contado, 45 y 60 días..."
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
                />
                <datalist id="opciones-pago">
                  <option value="Contado" />
                  <option value="50% adelanto / 50% contra entrega" />
                  <option value="30 días" />
                  <option value="45 y 60 días" />
                </datalist>
              </div>

              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2.5 cursor-pointer select-none bg-gray-50/80 border border-gray-200 rounded-lg px-4 py-2.5 w-full hover:bg-gray-100/70 transition">
                  <input
                    type="checkbox"
                    checked={incluyeIgv}
                    onChange={(e) => setIncluyeIgv(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm font-semibold text-gray-700">
                    Incluye Impuestos (IGV 18%)
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Selector Modularizado */}
          <FormDetalleInsumo
            catalogo={Array.isArray(catalogo) ? catalogo : []}
            proveedores={Array.isArray(proveedores) ? proveedores : []}
            maquinas={Array.isArray(maquinas) ? maquinas : []}
            selectedItemId={selectedItemId}
            setSelectedItemId={setSelectedItemId}
            cantidadInput={cantidadInput}
            setCantidadInput={setCantidadInput}
            onAgregar={agregarDetalle}
            onAgregarMaquina={agregarDetalleMaquina}
          />

          {/* Carrito de Cotización */}
          <TablaDetallesCotizacion detalles={detalles} eliminarDetalle={eliminarDetalle} actualizarCampoDetalle={actualizarCampoDetalle}/>

        </div>

        {/* COLUMNA DERECHA: Análisis de Márgenes y Escalas (Ocupa 1/3) */}
        <div className="sticky top-20">
          <PanelSimuladorMargenes
            costoTotalProveedores={costoTotalProveedores}
            porcentajeMargen1={porcentajeMargen1}
            porcentajeMargen2={porcentajeMargen2}
            porcentajeMargen3={porcentajeMargen3}
            precioEscala1={precioEscala1}
            precioEscala2={precioEscala2}
            precioEscala3={precioEscala3}
            esMargenPersonalizado={esMargenPersonalizado}
            onEmitir={enviarCotizacion}
            disabledEmitir={!clienteId || detalles.length === 0}
          />
        </div>

      </div>
    </div>
  );
};

export default Cotizaciones;