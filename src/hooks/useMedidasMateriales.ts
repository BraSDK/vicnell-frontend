import { useState, useEffect, useCallback } from "react";
import { MedidaMaterialService } from "../services/MedidaMaterialService";
import { MaterialService } from "../services/MaterialService";
import { MaquinaService } from "../services/MaquinaService";
import { ProveedorService } from "../services/proveedorService"; // Ajusta la ruta si es necesario
import type { MedidaMaterial, Material } from "../types/materiales";
import type { Proveedor } from "../types/proveedor";
import type { Maquina } from "../types/maquina";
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
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const estadoInicialForm: Partial<MedidaMaterial> = { 
    material_id: 0, proveedor_id: 0, ancho_cm: 0, alto_cm: 0, maquina_id: null, pdf_corte_base: null 
  };
  const [formData, setFormData] = useState<Partial<MedidaMaterial>>(estadoInicialForm);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false, titulo: "", mensaje: "", tipo: "success",
  });

  const cerrarModal = () => setModalConfig(prev => ({ ...prev, isOpen: false }));

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);
      const [dataMedidas, dataMateriales, dataProveedores, dataMaquinas] = await Promise.all([
        MedidaMaterialService.obtenerTodos(),
        MaterialService.obtenerTodos(),
        ProveedorService.obtenerTodos('material'),
        MaquinaService.obtenerTodas()
      ]);
      setMedidas(dataMedidas);
      setMateriales(dataMateriales);
      setProveedores(dataProveedores);
      setMaquinas(dataMaquinas);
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
      // Convertimos formData a FormData nativo para enviar el PDF
      const payload = new FormData();
      
      payload.append('material_id', String(formData.material_id));
      payload.append('proveedor_id', String(formData.proveedor_id));
      payload.append('ancho_cm', String(formData.ancho_cm));
      payload.append('alto_cm', String(formData.alto_cm));

      if (formData.maquina_id) {
        payload.append('maquina_id', String(formData.maquina_id));
      }

      // CORRECCIÓN: Le decimos a TS que ignore la comprobación de tipo aquí
      if ((formData.pdf_corte_base as any) instanceof File) {
        payload.append('pdf_corte_base', formData.pdf_corte_base as any);
      }

      if (formData.id) {
        // En Laravel, a veces las peticiones PUT con FormData fallan, 
        // una buena práctica es enviar POST y añadir _method = PUT
        payload.append('_method', 'PUT'); 
        
        await MedidaMaterialService.actualizar(formData.id, payload);
        setModalConfig({ isOpen: true, titulo: "¡Actualizada!", mensaje: "Medida actualizada con éxito.", tipo: "success" });
      } else {
        await MedidaMaterialService.crear(payload);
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


    const aplicarDesdeCalculadora = (datos: {
      ancho_cm: number;
      alto_cm: number;
      material_id?: number | null;
      proveedor_id?: number | null;
    }) => {
      setFormData((prev) => ({
        ...prev,
        ancho_cm: datos.ancho_cm,
        alto_cm: datos.alto_cm,
        // Solo sobrescribe si la medida personalizada trae esos IDs vinculados
        ...(datos.material_id ? { material_id: Number(datos.material_id) } : {}),
        ...(datos.proveedor_id ? { proveedor_id: Number(datos.proveedor_id) } : {}),
      }));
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
    medidas, materiales, proveedores, maquinas, loading, formData, setFormData, estadoInicialForm,
    modalConfig, setModalConfig, cerrarModal, aplicarDesdeCalculadora,
    handleInputChange, guardarMedida, confirmarEliminacion
  };
};