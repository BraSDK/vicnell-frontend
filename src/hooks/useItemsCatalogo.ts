import { useState, useEffect, useCallback } from "react";
import { ItemCatalogoService } from "../services/itemCatalogoService";
import { ProveedorService } from "../services/proveedorService";
import type { ItemCatalogo } from "../types/itemCatalogo";
import type { Proveedor } from "../types/proveedor";

// Reutilizamos la interfaz de tu configuración modal
interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: "success" | "error" | "warning";
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useItemsCatalogo = () => {
  const [items, setItems] = useState<ItemCatalogo[]>([]);
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  const [historial, setHistorial] = useState<any[]>([]);
  const [loadingHistorial, setLoadingHistorial] = useState<boolean>(false);

  // Estado del modal de notificaciones global
  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false,
    titulo: "",
    mensaje: "",
    tipo: "success",
  });

  const estadoInicial: ItemCatalogo = {
    proveedor_id: '',
    nombre: '',
    tipo: 'material',
    unidad_medida: '',
    costo_base: ''
  };

  const [formData, setFormData] = useState<ItemCatalogo>(estadoInicial);
  const [editId, setEditId] = useState<number | null>(null);

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));
  
  // Carga simultánea con los nuevos Services
  const cargarDatosIniciales = useCallback(async () => {
    try {
      setLoading(true);
      const [listaItems, listaProveedores] = await Promise.all([
        ItemCatalogoService.obtenerTodos(),
        ProveedorService.obtenerTodos()
      ]);

      setItems(listaItems);
      setProveedores(listaProveedores);
    } catch(error){
      console.error("Error al cargar los datos del catalogo:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatosIniciales();
  }, [cargarDatosIniciales]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const prepararEdicion = useCallback((item: ItemCatalogo) => {
    setEditId(item.id || null);
    setFormData({
      proveedor_id: item.proveedor_id,
      nombre: item.nombre,
      tipo: item.tipo,
      unidad_medida: item.unidad_medida,
      costo_base: item.costo_base
    });
  }, []);

  const resetForm = useCallback(() => {
    setEditId(null);
    setFormData(estadoInicial);
  }, [estadoInicial]);
  
  const guardarItem = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editId) {
        await ItemCatalogoService.actualizar(editId, formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Actualizado!",
          mensaje: "Ítem actualizado con éxito. Si el costo cambió, se registró en el historial.",
          tipo: "success",
        });
      } else {
        await ItemCatalogoService.crear(formData);
        setModalConfig({
          isOpen: true,
          titulo: "¡Registrado!",
          mensaje: "El ítem ha sido agregado al catálogo correctamente.",
          tipo: "success",
        });
      }
      
      await cargarDatosIniciales();
      resetForm();
    } catch (error) {
      console.error("Error al guardar el ítem:", error);
      setModalConfig({
        isOpen: true,
        titulo: "Error",
        mensaje: "Hubo un problema al guardar el artículo.",
        tipo: "error",
      });
    }
  }, [formData, editId, cargarDatosIniciales, resetForm]);

  const verHistorial = useCallback(async (id: number) => {
    try {
      setLoadingHistorial(true);
      const data = await ItemCatalogoService.obtenerHistorial(id);
      setHistorial(data);
    } catch (error) {
      console.error('Error al cargar historial:', error);
      setHistorial([]);
    } finally {
      setLoadingHistorial(false);
    }
  }, []);

  return {
    items, proveedores, loading, formData, editId, historial, loadingHistorial,
    modalConfig, cerrarModal, // <-- Exportamos estado del Modal global
    handleInputChange, guardarItem, prepararEdicion, resetForm, verHistorial
  };
};