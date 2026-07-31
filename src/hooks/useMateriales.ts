import { useState, useEffect, useCallback } from "react";
import { MaterialService } from "../services/MaterialService";
import { TipoMaterialService } from "../services/TipoMaterialService";
import type { Material, TipoMaterial } from "../types/materiales";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useMateriales = () => {
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [tipos, setTipos] = useState<TipoMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: Material = { tipo_material_id: 0, nombre: '' };
  const [formData, setFormData] = useState<Material>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      // Cargamos los materiales y las categorías al mismo tiempo
      const [dataMateriales, dataTipos] = await Promise.all([
        MaterialService.obtenerTodos(),
        TipoMaterialService.obtenerTodos()
      ]);
      setMateriales(dataMateriales);
      setTipos(dataTipos);
    } catch (error) {
      console.error("Error al obtener datos de materiales:", error);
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

  const guardarMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await MaterialService.actualizar(formData.id, formData);
        setModalConfig({ isOpen: true, titulo: "¡Actualizado!", mensaje: "Material actualizado con éxito.", tipo: "success" });
      } else {
        await MaterialService.crear(formData);
        setModalConfig({ isOpen: true, titulo: "¡Registrado!", mensaje: "Material guardado correctamente.", tipo: "success" });
      }
      await cargarDatos();
      setFormData(estadoInicialForm);
    } catch (error) {
      console.error("Error al guardar material:", error);
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "Hubo un problema al procesar el registro.", tipo: "error" });
      throw error;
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
        await MaterialService.eliminar(id);
        await cargarDatos(); 
        
        // Lanzamos modal de éxito
        setModalConfig({
          isOpen: true,
          titulo: "¡Eliminado!",
          mensaje: "El  Material fue eliminado correctamente.",
          tipo: "success",
        });
      } catch (error) {
        console.error("Error al eliminar Material:", error);
        setModalConfig({
          isOpen: true,
          titulo: "Error",
          mensaje: "Hubo un problema al eliminar el Material.",
          tipo: "error",
        });
      }
    };

  return {
    materiales, tipos, loading, formData, setFormData, estadoInicialForm,
    modalConfig, setModalConfig, cerrarModal,
    handleInputChange, guardarMaterial, confirmarEliminacion
  };
};