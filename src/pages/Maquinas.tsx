import React, { useState } from 'react';
import { Plus, Ruler } from 'lucide-react';
import { useMaquinas } from '../hooks/useMaquinas';
import TablaMaquinas from '../components/maquinas/TablaMaquinas';
import DrawerMaquina from '../components/maquinas/DrawerMaquina';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';
import DrawerFormatosCorte from '../components/maquinas/DrawerFormatosCorte';
import { useFormatosCorte } from '../hooks/useFormatosCorte';

const Maquinas: React.FC = () => {
  const { 
    maquinas, proveedores, loading, formData, setFormData, estadoInicialForm,
    handleInputChange, toggleTipoPlaca, actualizarCostoPlaca, agregarPlacaPersonalizada, guardarMaquina, modalConfig, cerrarModal, confirmarEliminacion
  } = useMaquinas();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerFormatosOpen, setDrawerFormatosOpen] = useState(false);
  const { formatos, crearFormato, eliminarFormato } = useFormatosCorte();

  const abrirParaCrear = () => {
    setFormData(estadoInicialForm);
    setIsDrawerOpen(true);
  };

  const abrirParaEditar = (maquina: any) => {
    // Asegurar que los booleanos se traten correctamente al editar
    setFormData({
      ...maquina,
      requiere_placas: Boolean(maquina.requiere_placas)
    });
    setIsDrawerOpen(true);
  };

  const handleGuardar = async (e: React.FormEvent) => {
    try {
      await guardarMaquina(e);
      setIsDrawerOpen(false);
    } catch (error) {
      // Manejado en el hook
    }
  };

  return (
    <div className="fade-in space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Directorio de Máquinas</h2>
          <p className="text-gray-500 text-sm mt-0.5">Gestiona los equipos de producción, sus formatos y costos operativos.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerFormatosOpen(true)}
            className="px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 flex items-center gap-2 transition"
          >
            <Ruler size={18} className="text-blue-600" />
            <span>Medidas Personalizadas</span>
          </button>

          <button
            type="button"
            onClick={abrirParaCrear}
            className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2"
          >
            <Plus size={18} />
            <span>Nueva Máquina</span>
          </button>
        </div>
      </div>

      <TablaMaquinas 
        maquinas={maquinas} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      <DrawerMaquina
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        proveedores={proveedores}
        handleInputChange={handleInputChange}
        toggleTipoPlaca={toggleTipoPlaca}
        actualizarCostoPlaca={actualizarCostoPlaca}
        agregarPlacaPersonalizada={agregarPlacaPersonalizada}
        onSubmit={handleGuardar}
      />

      <DrawerFormatosCorte
        isOpen={drawerFormatosOpen}
        onClose={() => setDrawerFormatosOpen(false)}
        formatos={formatos}
        onCrear={crearFormato}
        onEliminar={eliminarFormato}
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

export default Maquinas;