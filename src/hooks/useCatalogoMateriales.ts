import { useState, useEffect, useCallback } from "react";
import { TipoMaterialService } from "../services/TipoMaterialService";
import { MaterialService } from "../services/MaterialService";
import { MedidaMaterialService } from "../services/MedidaMaterialService";
import type { TipoMaterial, Material, MedidaMaterial } from "../types/materiales";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error" | "warning";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useCatalogoMateriales = () => {
  const [tipos, setTipos] = useState<TipoMaterial[]>([]);
  const [materiales, setMateriales] = useState<Material[]>([]);
  const [medidas, setMedidas] = useState<MedidaMaterial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Modal Global para todo el módulo
  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });
  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      // Peticiones concurrentes para cargar el acordeón rápido
      const [resTipos, resMateriales, resMedidas] = await Promise.all([
        TipoMaterialService.obtenerTodos(),
        MaterialService.obtenerTodos(),
        MedidaMaterialService.obtenerTodos(),
      ]);

      setTipos(resTipos);
      setMateriales(resMateriales);
      setMedidas(resMedidas);
    } catch (error) {
      console.error("Error al cargar el maestro de materiales:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  // Aquí agregaremos luego las funciones guardarTipo, guardarMaterial, etc.

  return {
    tipos,
    materiales,
    medidas,
    loading,
    modalConfig,
    setModalConfig,
    cerrarModal,
    cargarDatos
  };
};