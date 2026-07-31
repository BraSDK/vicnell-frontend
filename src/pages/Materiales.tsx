import React, { useState } from 'react';
import { useMateriales } from '../hooks/useMateriales';
import TablaMateriales from '../components/materiales/TablaMateriales';
import DrawerMaterial from '../components/materiales/DrawerMaterial';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import { Plus } from 'lucide-react';

const Materiales: React.FC = () => {
  const { 
    materiales, tipos, loading, formData, setFormData, estadoInicialForm,
    handleInputChange, guardarMaterial, confirmarEliminacion, 
    modalConfig, cerrarModal
  } = useMateriales();

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const abrirParaCrear = () => {
    setFormData(estadoInicialForm);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (material: any) => {
    setFormData(material);
    setIsDrawerOpen(true);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    try {
      await guardarMaterial(e);
      setIsDrawerOpen(false);
    } catch (error) {
      // El error ya lo maneja el catch del hook
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Materiales Base</h2>
          <p className="text-gray-500 text-sm mt-0.5">Gestión de materias primas organizadas por categorías.</p>
        </div>
        <button
          onClick={abrirParaCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Nuevo Material</span>
        </button>
      </div>

      {/* Tabla Modular */}
      <TablaMateriales 
        materiales={materiales} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      {/* Drawer */}
      <DrawerMaterial
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        tipos={tipos}
        handleInputChange={handleInputChange}
        onSubmit={handleGuardar}
      />

      {/* Modal Global */}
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

export default Materiales;