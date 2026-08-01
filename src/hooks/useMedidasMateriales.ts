import { useState, useEffect, useCallback } from "react";
import { MedidaMaterialService } from "../services/MedidaMaterialService";
import { MaterialService } from "../services/MaterialService";
import { ProveedorService } from "../services/proveedorService"; // Ajusta la ruta si es necesario
import type { MedidaMaterial, Material } from "../types/materiales";
import type { Proveedor } from "../types/proveedor";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useMedidasMateriales = () => {
  const [medidas, setMedidas] = useState<MedidaMaterial[]>([]);
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: MedidaMaterial = { 
    material_id: 0, proveedor_id: 0, dimensiones: '', unidad_medida: '', costo_base: '' 
  };
  const [formData, setFormData] = useState<MedidaMaterial>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      const [dataMedidas, dataMateriales, dataProveedores] = await Promise.all([
        MedidaMaterialService.obtenerTodos(),
        MaterialService.obtenerTodos(),
        ProveedorService.obtenerTodos()
      ]);
      setMedidas(dataMedidas);
      setMateriales(dataMateriales);
      setProveedores(dataProveedores);
    } catch (error) {
      console.error("Error al obtener datos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const guardarMedida = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await MedidaMaterialService.actualizar(formData.id, formData);
        setModalConfig({ isOpen: true, titulo: "¡Actualizada!", mensaje: "Medida actualizada con éxito.", tipo: "success" });
      } else {
        await MedidaMaterialService.crear(formData);
        setModalConfig({ isOpen: true, titulo: "¡Registrada!", mensaje: "Medida guardada correctamente.", tipo: "success" });
      }
      await cargarDatos();
      setFormData(estadoInicialForm);
    } catch (error) {
      console.error("Error al guardar:", error);
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "Hubo un problema al procesar el registro.", tipo: "error" });
      throw error;
    }
  };

  const confirmarEliminacion = (id: number) => {
      setModalConfig({
        isOpen: true,
        titulo: "¿Eliminar Medida Material?",
        mensaje: "Esta acción no se puede deshacer. ¿Estás seguro?",
        tipo: "error", // Usamos 'error' para que el modal salga rojo (advertencia)
        textoBoton: "Sí, eliminar",
        onConfirm: () => ejecutarEliminacion(id) // Si da click en eliminar, ejecuta la API
      });
    };
  
    // 2. Ejecuta la petición a la API
    const ejecutarEliminacion = async (id: number) => {
      try {
        await MedidaMaterialService.eliminar(id);
        await cargarDatos(); 
        
        // Lanzamos modal de éxito
        setModalConfig({
          isOpen: true,
          titulo: "¡Eliminado!",
          mensaje: "La Medida del Material fue eliminado correctamente.",
          tipo: "success",
        });
      } catch (error) {
        console.error("Error al eliminar cliente:", error);
        setModalConfig({
          isOpen: true,
          titulo: "Error",
          mensaje: "Hubo un problema al eliminar la Medida del Material.",
          tipo: "error",
        });
      }
    };

  return {
    medidas, materiales, proveedores, loading, formData, setFormData, estadoInicialForm,
    modalConfig, setModalConfig, cerrarModal,
    handleInputChange, guardarMedida, confirmarEliminacion
  };
};