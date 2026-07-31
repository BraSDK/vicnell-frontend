import { useState, useEffect } from 'react';
import { ClienteService } from '../services/clienteService';
import type { Cliente } from '../types/cliente';

// Definimos la estructura del modal para tener autocompletado y evitar errores
interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useClientes = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  // Estado inicial para limpiar el formulario
  const estadoInicialForm: Cliente = {
    razon_social: '',
    ruc: '',
    nombre_contacto: '',
    correo: '',
    telefono: '',
    direccion: ''
  };

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false,
    titulo: "",
    mensaje: "",
    tipo: "success",
  });

  // 2. Función para cerrar el modal
  const cerrarModal = () => {
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  const [formData, setFormData] = useState<Cliente>(estadoInicialForm);

  // Cargar los clientes desde la API
  const obtenerClientes = async () => {
    try {
      setLoading(true);
      // Usamos el servicio en lugar de axios directamente
      const lista = await ClienteService.obtenerTodos();
      setClientes(lista);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  // Manejar el cambio de texto en los inputs del formulario
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Enviar el nuevo cliente al backend
  const guardarCliente = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        // Si hay ID, es una edición (PUT)
        await ClienteService.actualizar(formData.id, formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Actualizado!",
          mensaje: "El cliente ha sido actualizado con éxito.",
          tipo: "success",
        });
      } else {
        // Si no hay ID, es un registro nuevo (POST)
        await ClienteService.crear(formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Registrado!",
          mensaje: "El cliente ha sido guardado correctamente.",
          tipo: "success",
        });

      }

      await obtenerClientes(); // Refrescamos la tabla
      // Reseteamos el formulario
      setFormData(estadoInicialForm);
    } catch (error) {
      console.error("Error al guardar cliente:", error);

      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al procesar el registro.",
        tipo: "error",
      });
    }
  };

  // 1. Abre el modal preguntando si está seguro
  const confirmarEliminacion = (id: number) => {
    setModalConfig({
      isOpen: true,
      titulo: "¿Eliminar Cliente?",
      mensaje: "Esta acción no se puede deshacer. ¿Estás seguro?",
      tipo: "error", // Usamos 'error' para que el modal salga rojo (advertencia)
      textoBoton: "Sí, eliminar",
      onConfirm: () => ejecutarEliminacion(id) // Si da click en eliminar, ejecuta la API
    });
  };

  // 2. Ejecuta la petición a la API
  const ejecutarEliminacion = async (id: number) => {
    try {
      await ClienteService.eliminar(id);
      await obtenerClientes(); 
      
      // Lanzamos modal de éxito
      setModalConfig({
        isOpen: true,
        titulo: "¡Eliminado!",
        mensaje: "El cliente fue eliminado correctamente.",
        tipo: "success",
      });
    } catch (error) {
      console.error("Error al eliminar cliente:", error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al eliminar el cliente.",
        tipo: "error",
      });
    }
  };

  // Exponemos únicamente lo que la vista necesita consumir
  return {
    clientes,
    loading,
    formData,
    setFormData,
    estadoInicialForm,
    handleInputChange,
    guardarCliente,
    confirmarEliminacion,
    modalConfig,
    cerrarModal,
  };
};