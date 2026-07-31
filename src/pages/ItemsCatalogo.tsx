import React, { useState } from 'react';
import { useItemsCatalogo } from '../hooks/useItemsCatalogo';
import TablaItemsCatalogo from '../components/itemsCatalogos/TablaItemsCatalogo';
import DrawerItemCatalogo from '../components/itemsCatalogos/DrawerItemCatalogo';
import ModalHistorialPrecios from '../components/itemsCatalogos/ModalHistorialPrecios';


const ItemsCatalogo: React.FC = () => {
  const { 
    items, proveedores, loading, formData, 
    handleInputChange, guardarItem, prepararEdicion, resetForm, 
    verHistorial, historial, loadingHistorial 
  } = useItemsCatalogo();
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Envolvemos el guardado para cerrar el panel tras un registro exitoso
  const handleCreateItem = async (e: React.FormEvent) => {
    await guardarItem(e);
    setIsDrawerOpen(false);
  };

  const abrirParaEditar = (item: any) => {
    prepararEdicion(item);
    setIsDrawerOpen(true);
  };

  const abrirHistorial = async (id: number) => {
    setIsModalOpen(true); // Abre el modal visualmente
    await verHistorial(id); // Dispara la petición al backend
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Cabecera y Botón de Acción */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Maestro de Materiales y Servicios</h2>
          <p className="text-gray-500 text-sm mt-0.5">
            Sprint 1: Catálogo base con costos directos de proveedores para el cálculo de cotizaciones.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsDrawerOpen(true);
          }}
          style={{ background: 'var(--color-primary, #1F3A8C)' }}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Nuevo Ítem</span>
        </button>
      </div>

      {/* Tabla Modularizada */}
      <TablaItemsCatalogo 
        items={items} 
        loading={loading} 
        onEditar={abrirParaEditar} 
        onVerHistorial={abrirHistorial}
      />

      {/* Drawer Deslizante de Registro */}
      <DrawerItemCatalogo
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        proveedores={proveedores}
        handleInputChange={handleInputChange}
        onSubmit={handleCreateItem}
      />

      {/* Modal de Auditoría (Historial) */}
      <ModalHistorialPrecios 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        historial={historial}
        loading={loadingHistorial}
      />

    </div>
  );
};

export default ItemsCatalogo;