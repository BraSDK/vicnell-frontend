import { useState, useEffect, useCallback } from "react";
import { MaquinaService } from "../services/MaquinaService";
import { ProveedorService } from "../services/proveedorService";
import type { Maquina } from "../types/maquina";
import type { Proveedor } from "../types/proveedor";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useMaquinas = () => {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: Maquina = { 
    proveedor_id: 0, 
    nombre: '', 
    formato_max_ancho: 0, 
    formato_max_alto: 0, 
    costo_por_millar: 0, 
    requiere_placas: false, 
    placas: []
  };
  
  const [formData, setFormData] = useState<Maquina>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      const [dataMaquinas, dataProveedores] = await Promise.all([
        MaquinaService.obtenerTodas(),
        ProveedorService.obtenerTodos()
      ]);
      setMaquinas(dataMaquinas);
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
    const { name, value, type } = e.target;
    // Manejo especial para el checkbox
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked,
        // Si desmarca requiere_placas, limpiamos el arreglo
        ...(name === 'requiere_placas' && !checked ? { placas: [] } : {})
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // --- Helpers limpios para la gestión de placas ---
  const toggleTipoPlaca = (tipo: string, activo: boolean) => {
    setFormData(prev => {
      const actuales = prev.placas || [];
      const nuevasPlacas = activo
        ? [...actuales, { tipo, costo: 0 }]
        : actuales.filter(p => p.tipo !== tipo);
      return { ...prev, placas: nuevasPlacas };
    });
  };

  const actualizarCostoPlaca = (tipo: string, costo: number) => {
    setFormData(prev => ({
      ...prev,
      placas: (prev.placas || []).map(p => (p.tipo === tipo ? { ...p, costo } : p))
    }));
  };

  const agregarPlacaPersonalizada = (tipo: string) => {
    const limpio = tipo.trim();
    if (!limpio) return;
    setFormData(prev => {
      const actuales = prev.placas || [];
      if (actuales.some(p => p.tipo.toLowerCase() === limpio.toLowerCase())) return prev;
      return { ...prev, placas: [...actuales, { tipo: limpio, costo: 0 }] };
    });
  };

  const guardarMaquina = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.requiere_placas && (!formData.placas || formData.placas.length === 0)) {
      setModalConfig({
        isOpen: true,
        titulo: "Faltan placas",
        mensaje: "Selecciona al menos un tipo de placa (CMYK o Blanco y Negro).",
        tipo: "error"
      });
      return;
    }
    try {
      if (formData.id) {
        await MaquinaService.actualizar(formData.id, formData);
        setModalConfig({ isOpen: true, titulo: "¡Actualizada!", mensaje: "Máquina actualizada con éxito.", tipo: "success" });
      } else {
        await MaquinaService.crear(formData);
        setModalConfig({ isOpen: true, titulo: "¡Registrada!", mensaje: "Máquina guardada correctamente.", tipo: "success" });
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
      isOpen: true, titulo: "¿Eliminar Máquina?", mensaje: "Esta acción no se puede deshacer.",
      tipo: "error", textoBoton: "Sí, eliminar", onConfirm: () => ejecutarEliminacion(id)
    });
  };

  const ejecutarEliminacion = async (id: number) => {
    try {
      await MaquinaService.eliminar(id);
      await cargarDatos(); 
      setModalConfig({ isOpen: true, titulo: "¡Eliminada!", mensaje: "Máquina eliminada correctamente.", tipo: "success" });
    } catch (error) {
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "No se pudo eliminar la máquina.", tipo: "error" });
    }
  };

  return {
    maquinas, proveedores, loading, formData, setFormData, estadoInicialForm,
    handleInputChange, toggleTipoPlaca, actualizarCostoPlaca, agregarPlacaPersonalizada,
    guardarMaquina, modalConfig, cerrarModal, confirmarEliminacion
  };
};