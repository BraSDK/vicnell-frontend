import { useState, useEffect, useMemo } from 'react';
import { useFormatosCorte } from './useFormatosCorte';
import { ProveedorService } from '../services/proveedorService';
import { MaterialService } from '../services/MaterialService';
import type { FormatoCorte, TipoFormatoCorte } from '../types/formatoCorte';
import type { Proveedor } from '../types/proveedor';
import type { Material } from '../types/materiales';

interface ModalConfigState {
  isOpen: boolean;
  titulo: string;
  mensaje: string;
  tipo: 'success' | 'error' | 'warning';
  onConfirm?: () => void;
  textoBoton?: string;
}

export const useMedidasPersonalizadas = () => {
  const {
    formatos,
    loading,
    crearFormato,
    actualizarFormato,
    eliminarFormato,
  } = useFormatosCorte();

  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [materiales, setMateriales] = useState<Material[]>([]);

  const [busqueda, setBusqueda] = useState('');
  const [filtroTipo, setFiltroTipo] = useState<'todos' | TipoFormatoCorte>('todos');

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [formatoEditar, setFormatoEditar] = useState<FormatoCorte | null>(null);

  const [modalConfig, setModalConfig] = useState<ModalConfigState>({
    isOpen: false,
    titulo: '',
    mensaje: '',
    tipo: 'success',
  });

  const cerrarModal = () =>
    setModalConfig((prev) => ({ ...prev, isOpen: false, onConfirm: undefined }));

  useEffect(() => {
    const cargarCatalogos = async () => {
      try {
        const [listaProveedores, listaMateriales] = await Promise.all([
          ProveedorService.obtenerTodos('material'),
          MaterialService.obtenerTodos(),
        ]);
        setProveedores(listaProveedores);
        setMateriales(Array.isArray(listaMateriales) ? listaMateriales : []);
      } catch (error) {
        console.error('Error al cargar proveedores o materiales:', error);
      }
    };
    cargarCatalogos();
  }, []);

  const formatosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return formatos.filter((f) => {
      const coincideTipo = filtroTipo === 'todos' || f.tipo === filtroTipo;
      const coincideTexto =
        !termino ||
        f.nombre.toLowerCase().includes(termino) ||
        f.proveedor?.razon_social?.toLowerCase().includes(termino) ||
        f.material?.nombre?.toLowerCase().includes(termino);
      return coincideTipo && coincideTexto;
    });
  }, [formatos, busqueda, filtroTipo]);

  const abrirCrear = () => {
    setFormatoEditar(null);
    setIsDrawerOpen(true);
  };

  const abrirEditar = (formato: FormatoCorte) => {
    setFormatoEditar(formato);
    setIsDrawerOpen(true);
  };

  const cerrarDrawer = () => setIsDrawerOpen(false);

  const handleGuardar = async (payload: FormatoCorte, id?: number): Promise<void> => {
    if (!payload.nombre.trim()) {
      setModalConfig({
        isOpen: true,
        titulo: 'Nombre requerido',
        mensaje: 'Ingresa un nombre para identificar la medida personalizada.',
        tipo: 'warning',
      });
      throw new Error('Nombre requerido');
    }

    if (payload.ancho <= 0 || payload.alto <= 0) {
      setModalConfig({
        isOpen: true,
        titulo: 'Dimensiones inválidas',
        mensaje: 'El ancho y el alto deben ser mayores a 0 cm.',
        tipo: 'warning',
      });
      throw new Error('Dimensiones inválidas');
    }

    try {
      if (id) {
        await actualizarFormato(id, payload);
        setModalConfig({
          isOpen: true,
          titulo: '¡Actualizado!',
          mensaje: 'La medida personalizada ha sido actualizada con éxito.',
          tipo: 'success',
        });
      } else {
        await crearFormato(payload);
        setModalConfig({
          isOpen: true,
          titulo: '¡Registrado!',
          mensaje: 'La medida personalizada ha sido guardada correctamente.',
          tipo: 'success',
        });
      }
    } catch (error) {
      console.error('Error al guardar la medida personalizada:', error);
      setModalConfig({
        isOpen: true,
        titulo: 'Error',
        mensaje: 'Hubo un problema al procesar el registro.',
        tipo: 'error',
      });
      throw error; // Evita que el drawer se cierre si falla
    }
  };

  const confirmarEliminacion = (formato: FormatoCorte) => {
    if (!formato.id) return;
    const id = formato.id;

    setModalConfig({
      isOpen: true,
      titulo: '¿Eliminar medida?',
      mensaje: `¿Estás seguro de eliminar "${formato.nombre}"? Esta acción no se puede deshacer.`,
      tipo: 'warning',
      textoBoton: 'Sí, eliminar',
      onConfirm: async () => {
        try {
          await eliminarFormato(id);
          setModalConfig({
            isOpen: true,
            titulo: '¡Eliminado!',
            mensaje: 'La medida personalizada ha sido eliminada con éxito.',
            tipo: 'success',
          });
        } catch (error) {
          console.error('Error al eliminar la medida personalizada:', error);
          setModalConfig({
            isOpen: true,
            titulo: 'Error',
            mensaje: 'No se pudo eliminar la medida personalizada.',
            tipo: 'error',
          });
        }
      },
    });
  };

  return {
    formatosFiltrados,
    loading,
    proveedores,
    materiales,
    busqueda,
    setBusqueda,
    filtroTipo,
    setFiltroTipo,
    isDrawerOpen,
    formatoEditar,
    abrirCrear,
    abrirEditar,
    cerrarDrawer,
    handleGuardar,
    confirmarEliminacion,
    modalConfig,
    cerrarModal,
  };
};