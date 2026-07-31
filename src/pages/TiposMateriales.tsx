import React, { useState } from 'react';
import { useTiposMateriales } from '../hooks/useTiposMateriales';
import TablaTipos from '../components/tiposMateriales/TablaTipos';
import DrawerTipo from '../components/tiposMateriales/DrawerTipo';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import { Plus } from 'lucide-react';

const TiposMateriales: React.FC = () => {
  const { 
    tipos, loading, formData, setFormData, 
    handleInputChange, guardarTipo, estadoInicialForm, 
    modalConfig, confirmarEliminacion, cerrarModal
  } = useTiposMateriales();

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const abrirParaCrear = () => {
    setFormData(estadoInicialForm);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (tipo: any) => {
    setFormData(tipo);
    setIsDrawerOpen(true);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    try {
      await guardarTipo(e);
      setIsDrawerOpen(false);
    } catch (error) {
      // El error ya se maneja en el hook mostrando el modal de error
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Categorías de Material</h2>
          <p className="text-gray-500 text-sm mt-0.5">Clasificación principal para tu catálogo.</p>
        </div>
        <button
          onClick={abrirParaCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>Nueva Categoría</span>
        </button>
      </div>

      {/* Tabla */}
      <TablaTipos 
        tipos={tipos} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      {/* Drawer */}
      <DrawerTipo
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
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

export default TiposMateriales;