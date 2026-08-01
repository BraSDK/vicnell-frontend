import React, { useState } from 'react';
import { useServicios } from '../hooks/useServicios';
import TablaServicios from '../components/servicios/TablaServicios';
import DrawerServicio from '../components/servicios/DrawerServicio';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import { Plus } from 'lucide-react';

const Servicios: React.FC = () => {
  const { 
    servicios, proveedores, loading, formData, setFormData, estadoInicialForm,
    handleInputChange, guardarServicio, confirmarEliminacion,
    modalConfig, cerrarModal 
  } = useServicios();

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const abrirParaCrear = () => {
    setFormData(estadoInicialForm);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (servicio: any) => {
    setFormData(servicio);
    setIsDrawerOpen(true);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    try {
      await guardarServicio(e);
      setIsDrawerOpen(false);
    } catch (error) {
      // Ya manejado por el modal de error en el hook
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Catálogo de Servicios</h2>
          <p className="text-gray-500 text-sm mt-0.5">Gestión de mano de obra y trabajos de terceros (maquila).</p>
        </div>
        <button
          onClick={abrirParaCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Nuevo Servicio</span>
        </button>
      </div>

      {/* Tabla */}
      <TablaServicios 
        servicios={servicios} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      {/* Drawer */}
      <DrawerServicio
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        proveedores={proveedores}
        handleInputChange={handleInputChange}
        onSubmit={handleGuardar}
      />

      {/* Modal de Confirmación y Notificación */}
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

export default Servicios;