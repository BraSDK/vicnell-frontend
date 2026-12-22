import { useState, useEffect, useCallback } from 'react';
import { ClienteService } from '../services/clienteService';
import type { Cliente } from '../types/cliente';
import { soloDigitos, validarRuc, validarTelefonoPeru } from '../utils/validacionesInput';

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
    direccion: '',
    margen_1: null,
    margen_2: null,
    margen_3: null,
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
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
  
      if (name === 'ruc') {
        setFormData((prev: any) => ({ ...prev, ruc: soloDigitos(value, 11) }));
        return;
      }
  
      if (name === 'telefono') {
        setFormData((prev: any) => ({ ...prev, telefono: soloDigitos(value, 9) }));
        return;
      }
  
      setFormData((prev: any) => ({ ...prev, [name]: value }));
    }, []);

  // Enviar el nuevo cliente al backend
  const guardarCliente = async (e: React.FormEvent) => {
    e.preventDefault();

    // Advertencia de RUC (11 dígitos)
    if (!validarRuc(formData.ruc)) {
      setModalConfig({
        isOpen: true,
        titulo: 'RUC incompleto',
        mensaje: 'Debes ingresar exactamente 11 dígitos en el número de RUC.',
        tipo: 'error',
      });
      return false;
    }

    if (!validarTelefonoPeru(formData.telefono)) {
      setModalConfig({
        isOpen: true,
        titulo: 'Teléfono inválido',
        mensaje: 'El teléfono debe tener 9 dígitos y empezar con 9.',
        tipo: 'error',
      });
      return false;
    }

    const normalizarMargen = (valor: unknown): number | null => {
      if (valor === '' || valor === null || valor === undefined) return null;
      const num = Number(valor);
      return Number.isNaN(num) ? null : num;
    };

    const payload: Cliente = {
      ...formData,
      margen_1: normalizarMargen(formData.margen_1),
      margen_2: normalizarMargen(formData.margen_2),
      margen_3: normalizarMargen(formData.margen_3),
    };

    try {
      if (formData.id) {
        await ClienteService.actualizar(formData.id, payload);
        setModalConfig({
          isOpen: true,
          titulo: "¡Actualizado!",
          mensaje: "El cliente ha sido actualizado con éxito.",
          tipo: "success",
        });
      } else {
        await ClienteService.crear(payload);
        setModalConfig({
          isOpen: true,
          titulo: "¡Registrado!",
          mensaje: "El cliente ha sido guardado correctamente.",
          tipo: "success",
        });
      }

      await obtenerClientes();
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