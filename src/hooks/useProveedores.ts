import { useState, useEffect, useCallback } from 'react';
import { ProveedorService } from '../services/proveedorService';
import type { Proveedor } from '../types/proveedor';
import { soloDigitos, validarRuc, validarTelefonoPeru, existeRucDuplicado } from '../utils/validacionesInput';
interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error" | "warning";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useProveedores = () => {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicial: Proveedor = {
    razon_social: '',
    ruc: '',
    nombre_contacto: '',
    correo: '',
    telefono: '',
    dias_promedio_entrega: 1,
    tipo_proveedor: 'ambos',
  };
  
  const [formData, setFormData] = useState<Proveedor>(estadoInicial);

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

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

  const guardarProveedor = async (e: React.FormEvent): Promise<boolean> => {
    e.preventDefault();

    if (!validarRuc(formData.ruc)) {
      setModalConfig({
        isOpen: true,
        titulo: 'RUC inválido',
        mensaje: 'El número de RUC debe tener exactamente 11 dígitos.',
        tipo: 'warning',
      });
      return false;
    }

    if (existeRucDuplicado(formData.ruc, proveedores, formData.id)) {
      setModalConfig({
        isOpen: true,
        titulo: 'RUC ya registrado',
        mensaje: `El RUC ${formData.ruc.trim()} ya pertenece a otro proveedor.`,
        tipo: 'warning',
      });
      return false;
    }

    if (!validarTelefonoPeru(formData.telefono ?? '')) {
      setModalConfig({
        isOpen: true,
        titulo: 'Teléfono inválido',
        mensaje: 'El teléfono debe tener 9 dígitos y empezar con 9.',
        tipo: 'warning',
      });
      return false;
    }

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
      return true;
    } catch (error) {
      console.error('Error al guardar el proveedor:', error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al procesar el registro.",
        tipo: "error",
      });
      return false;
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