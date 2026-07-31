import { useState, useEffect, useCallback } from 'react';
import { ProveedorService } from '../services/proveedorService';

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useProveedores = () => {
  const [proveedores, setProveedores] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicial = {
    razon_social: '',
    ruc: '',
    nombre_contacto: '',
    correo: '',
    telefono: '',
    dias_promedio_entrega: 1
  };
  
  const [formData, setFormData] = useState<any>(estadoInicial);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false,
    titulo: "",
    mensaje: "",
    tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarProveedores = useCallback(async () => {
    try {
      setLoading(true);
      const lista = await ProveedorService.obtenerTodos();
      setProveedores(lista);
    } catch (error) {
      console.error('Error al cargar proveedores:', error);
      setProveedores([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarProveedores();
  }, [cargarProveedores]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  }, []);

  const guardarProveedor = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        // Edición
        await ProveedorService.actualizar(formData.id, formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Actualizado!",
          mensaje: "El proveedor ha sido actualizado con éxito.",
          tipo: "success",
        });
      } else {
        // Creación
        await ProveedorService.crear(formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Registrado!",
          mensaje: "El proveedor ha sido guardado correctamente.",
          tipo: "success",
        });
      }
      
      await cargarProveedores(); 
      setFormData(estadoInicial);
    } catch (error) {
      console.error('Error al guardar el proveedor:', error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al procesar el registro.",
        tipo: "error",
      });
    }
  };

  const confirmarEliminacion = (id: number) => {
    setModalConfig({
      isOpen: true,
      titulo: "¿Eliminar Proveedor?",
      mensaje: "Esta acción no se puede deshacer. ¿Estás seguro?",
      tipo: "error",
      textoBoton: "Sí, eliminar",
      onConfirm: () => ejecutarEliminacion(id)
    });
  };

  const ejecutarEliminacion = async (id: number) => {
    try {
      await ProveedorService.eliminar(id);
      await cargarProveedores();
      
      setModalConfig({
        isOpen: true,
        titulo: "¡Eliminado!",
        mensaje: "El proveedor fue eliminado correctamente.",
        tipo: "success",
      });
    } catch (error) {
      console.error("Error al eliminar proveedor:", error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al intentar eliminar este proveedor.",
        tipo: "error",
      });
    }
  };

  return {
    proveedores,
    loading,
    formData,
    setFormData,
    estadoInicial,
    handleInputChange,
    guardarProveedor,
    confirmarEliminacion,
    modalConfig,
    cerrarModal
  };
};