import React, { useState } from 'react';
import { useMedidasMateriales } from '../hooks/useMedidasMateriales';
import TablaMedidas from '../components/medidasMateriales/TablaMedidas';
import DrawerMedida from '../components/medidasMateriales/DrawerMedida';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import { Plus } from 'lucide-react';

const MedidasMateriales: React.FC = () => {
  const { 
    medidas, materiales, proveedores, loading, formData, setFormData, estadoInicialForm,
    handleInputChange, guardarMedida,
    modalConfig, cerrarModal, confirmarEliminacion
  } = useMedidasMateriales();

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const abrirParaCrear = () => {
    setFormData(estadoInicialForm);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (medida: any) => {
    setFormData(medida);
    setIsDrawerOpen(true);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    try {
      await guardarMedida(e);
      setIsDrawerOpen(false);
    } catch (error) {
      // Manejado en el hook
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Medidas y Costos (SKU)</h2>
          <p className="text-gray-500 text-sm mt-0.5">Asigna el tamaño, proveedor y costo exacto a tus materiales base.</p>
        </div>
        <button
          onClick={abrirParaCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Nueva Medida</span>
        </button>
      </div>

      <TablaMedidas 
        medidas={medidas} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      <DrawerMedida
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        materiales={materiales}
        proveedores={proveedores}
        handleInputChange={handleInputChange}
        onSubmit={handleGuardar}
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

export default MedidasMateriales;