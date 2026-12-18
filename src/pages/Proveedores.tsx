import React, { useState } from 'react';
import { useProveedores } from '../hooks/useProveedores';
import TablaProveedores from '../components/proveedores/TablaProveedores';
import DrawerProveedor from '../components/proveedores/DrawerProveedor';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';

const Proveedores: React.FC = () => {
  const { 
    proveedores, loading, formData, setFormData, estadoInicial,
    handleInputChange, guardarProveedor, confirmarEliminacion,
    modalConfig, cerrarModal
  } = useProveedores();
  
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const abrirParaCrear = () => {
    setFormData(estadoInicial);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (proveedor: any) => {
    setFormData(proveedor);
    setIsDrawerOpen(true);
  };

  const handleCreateProveedor = async (e: React.FormEvent) => {
    const exito = await guardarProveedor(e);
    if (exito) {
      setIsDrawerOpen(false);
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Directorio de Proveedores</h2>
          <p className="text-gray-500 text-sm mt-0.5">
            Sprint 1: Base de datos externa para asignación de costos directos en el Maestro de Ítems.
          </p>
        </div>
        <button
          onClick={abrirParaCrear}
          style={{ background: 'var(--color-primary, #1F3A8C)' }}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Nuevo Proveedor</span>
        </button>
      </div>

      <TablaProveedores 
        proveedores={proveedores} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      <DrawerProveedor
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        handleInputChange={handleInputChange}
        onSubmit={handleCreateProveedor}
      />

      <ModalConfirmacion 
        isOpen={modalConfig.isOpen}
        titulo={modalConfig.titulo}
        mensaje={modalConfig.mensaje}
        tipo={modalConfig.tipo}
        onClose={cerrarModal}
        onConfirm={modalConfig.onConfirm}
        textoBoton={modalConfig.textoBoton}
      />
    </div>
  );
};

export default Proveedores;