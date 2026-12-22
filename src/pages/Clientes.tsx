import React, { useState } from "react";
import { useClientes } from "../hooks/useClientes";
import TablaClientes from '../components/clientes/TablaClientes';
import DrawerCliente from '../components/clientes/DrawerCliente';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';

const Clientes: React.FC = () => {
    // Extraemos toda la lógica del Custom Hook
    const { 
      clientes, loading, formData, setFormData, 
      handleInputChange, guardarCliente, confirmarEliminacion, estadoInicialForm, modalConfig, cerrarModal
    } = useClientes();

    const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

    // 1. Abrir panel para Crear: Asegura que el formulario esté vacío
    const abrirParaCrear = () => {
      setFormData(estadoInicialForm);
      setIsDrawerOpen(true);
    };

    // 2. Abrir panel para Editar: Inyecta los datos del cliente al formulario
    const abrirParaEditar = (cliente: any) => {
      setFormData(cliente);
      setIsDrawerOpen(true);
    };

    // Envolvemos la función de guardado para cerrar el Drawer automáticamente tras el éxito
    const handleCreateCliente = async (e: React.FormEvent) => {
      const exito = await guardarCliente(e);
      if (exito){
        setIsDrawerOpen(false);
      }
    };

    return (
    <div className="fade-in space-y-6">
      
      {/* Encabezado con Botón de Acción */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Directorio de Clientes</h2>
          <p className="text-gray-500 text-sm mt-0.5">Sprint 1: Base de datos comercial y gestión de cuentas.</p>
        </div>
        <button
          onClick={abrirParaCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Nuevo Cliente</span>
        </button>
      </div>

      {/* Tabla de Registros Modularizada */}
      <TablaClientes 
        clientes={clientes} 
        loading={loading} 
        onEditar={abrirParaEditar}
        onEliminar={confirmarEliminacion}
      />

      {/* Drawer Deslizante para Registro */}
      <DrawerCliente
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        formData={formData}
        handleInputChange={handleInputChange}
        onSubmit={handleCreateCliente}
      />

      <ModalConfirmacion 
        isOpen={modalConfig.isOpen}
        titulo={modalConfig.titulo}
        mensaje={modalConfig.mensaje}
        tipo={modalConfig.tipo}
        onClose={cerrarModal}
        onConfirm={modalConfig.onConfirm} // Añadido para que acepte funciones de confirmación
        textoBoton={modalConfig.textoBoton} // Texto dinámico ("Aceptar", "Sí, eliminar")
      />
    </div>
  );
};

export default Clientes;