import { useState, useEffect, useCallback } from "react";
import { TipoMaterialService } from "../services/TipoMaterialService";
import type { TipoMaterial } from "../types/materiales";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useTiposMateriales = () => {
  const [tipos, setTipos] = useState<TipoMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: TipoMaterial = { nombre: '' };
  const [formData, setFormData] = useState<TipoMaterial>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const obtenerTipos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await TipoMaterialService.obtenerTodos();
      setTipos(data);
    } catch (error) {
      console.error("Error al obtener tipos de material:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    obtenerTipos();
  }, [obtenerTipos]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const guardarTipo = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await TipoMaterialService.actualizar(formData.id, formData);
        setModalConfig({ isOpen: true, titulo: "¡Actualizado!", mensaje: "Categoría actualizada con éxito.", tipo: "success" });
      } else {
        await TipoMaterialService.crear(formData);
        setModalConfig({ isOpen: true, titulo: "¡Registrado!", mensaje: "Categoría guardada correctamente.", tipo: "success" });
      }
      await obtenerTipos();
      setFormData(estadoInicialForm);
    } catch (error) {
      console.error("Error al guardar tipo:", error);
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "Hubo un problema al procesar el registro.", tipo: "error" });
      throw error; // Para que el Drawer no se cierre si hay error
    }
  };

  const eliminarTipo = async (id: number) => {
    try {
      await TipoMaterialService.eliminar(id);
      await obtenerTipos();
    } catch (error) {
      console.error("Error al eliminar tipo:", error);
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "No se pudo eliminar la categoría.", tipo: "error" });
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
        await TipoMaterialService.eliminar(id);
        await obtenerTipos(); 
        
        // Lanzamos modal de éxito
        setModalConfig({
          isOpen: true,
          titulo: "¡Eliminado!",
          mensaje: "El Tipo de Material fue eliminado correctamente.",
          tipo: "success",
        });
      } catch (error) {
        console.error("Error al eliminar Tipo de Material:", error);
        setModalConfig({
          isOpen: true,
          titulo: "Error",
          mensaje: "Hubo un problema al eliminar el Tipo de Material.",
          tipo: "error",
        });
      }
    };

  return {
    tipos, loading, formData, setFormData, estadoInicialForm,
    modalConfig, setModalConfig, cerrarModal,
    handleInputChange, guardarTipo, confirmarEliminacion, eliminarTipo
  };
};