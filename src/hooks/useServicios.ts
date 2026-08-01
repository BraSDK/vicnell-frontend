import { useState, useEffect, useCallback } from "react";
import { ServicioService } from "../services/ServicioService"; // Asegúrate de tener este servicio
import { ProveedorService } from "../services/proveedorService";
import type { Servicio } from "../types/servicio";
import type { Proveedor } from "../types/proveedor";

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useServicios = () => {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: Servicio = { 
    proveedor_id: 0, nombre: '', unidad_medida: '', costo_base: '' 
  };
  const [formData, setFormData] = useState<Servicio>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      const [dataServicios, dataProveedores] = await Promise.all([
        ServicioService.obtenerTodos(),
        ProveedorService.obtenerTodos()
      ]);
      setServicios(dataServicios);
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

  const guardarServicio = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await ServicioService.actualizar(formData.id, formData);
        setModalConfig({ isOpen: true, titulo: "¡Actualizado!", mensaje: "Servicio actualizado con éxito.", tipo: "success" });
      } else {
        await ServicioService.crear(formData);
        setModalConfig({ isOpen: true, titulo: "¡Registrado!", mensaje: "Servicio guardado correctamente.", tipo: "success" });
      }
      await cargarDatos();
      setFormData(estadoInicialForm);
    } catch (error) {
      console.error("Error al guardar:", error);
      setModalConfig({ isOpen: true, titulo: "Error", mensaje: "Hubo un problema al procesar el registro.", tipo: "error" });
      throw error;
    }
  };

  // 1. Abre el modal para confirmar
  const confirmarEliminacion = (id: number) => {
    setModalConfig({
      isOpen: true,
      titulo: "¿Eliminar Servicio?",
      mensaje: "Esta acción no se puede deshacer. ¿Estás seguro?",
      tipo: "error", // Rojo para advertencia
      textoBoton: "Sí, eliminar",
      onConfirm: () => ejecutarEliminacion(id)
    });
  };

  // 2. Ejecuta la petición a la API
  const ejecutarEliminacion = async (id: number) => {
    try {
      await ServicioService.eliminar(id);
      await cargarDatos(); 
      
      setModalConfig({
        isOpen: true,
        titulo: "¡Eliminado!",
        mensaje: "El Servicio fue eliminado correctamente.",
        tipo: "success",
      });
    } catch (error) {
      console.error("Error al eliminar servicio:", error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al eliminar el Servicio.",
        tipo: "error",
      });
    }
  };

  return {
    servicios, proveedores, loading, formData, setFormData, estadoInicialForm,
    modalConfig, setModalConfig, cerrarModal,
    handleInputChange, guardarServicio, confirmarEliminacion
  };
};