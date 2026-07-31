import { useState, useEffect, useMemo, useCallback } from 'react';
import api from '../api/axios';
import type { Cliente } from '../types/cliente';
import type { ItemCatalogo } from '../types/itemCatalogo';
import type { Cotizacion, CotizacionDetalle } from '../types/cotizacion';

export const useCotizaciones = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [catalogo, setCatalogo] = useState<ItemCatalogo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Estados de la cabecera
  const [clienteId, setClienteId] = useState<string>('');
  const [tiempoEntrega, setTiempoEntrega] = useState<number>(5);

  // El "Carrito" de detalles agregados
  const [detalles, setDetalles] = useState<CotizacionDetalle[]>([]);

  // Estado para el insumo que se está seleccionando en el mini-formulario
  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [cantidadInput, setCantidadInput] = useState<number>(1);

  // Carga inicial en paralelo
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const [resClientes, resCatalogo] = await Promise.all([
          api.get<Cliente[]>('/clientes'),
          api.get<ItemCatalogo[]>('/items-catalogo')
        ]);

        const listaClientes = Array.isArray(resClientes.data) 
          ? resClientes.data 
          : (resClientes.data as any)?.data || [];

        const listaCatalogo = Array.isArray(resCatalogo.data) 
          ? resCatalogo.data 
          : (resCatalogo.data as any)?.data || [];

        setClientes(listaClientes);
        setCatalogo(listaCatalogo);
      } catch (error) {
        console.error("Error al inicializar el motor de cotizaciones:", error);
      } finally {
        setLoading(false);
      }
    };
    cargarDatos();
  }, []);

  // 1. FUNCIONES MEMORIZADAS CON useCallback (Evitan re-renderizar tablas y formularios)
  const agregarDetalle = useCallback(() => {
    if (!selectedItemId || cantidadInput <= 0) return;

    const itemOriginal = catalogo.find(i => Number(i.id) === Number(selectedItemId));
    if (!itemOriginal) return;

    setDetalles((prevDetalles) => {
      const existe = prevDetalles.find(d => d.items_catalogo_id === Number(itemOriginal.id));
      
      if (existe) {
        return prevDetalles.map(d => d.items_catalogo_id === Number(itemOriginal.id)
          ? { 
              ...d, 
              cantidad: d.cantidad + cantidadInput, 
              subtotal_costo: (d.cantidad + cantidadInput) * Number(d.costo_unitario) 
            }
          : d
        );
      } else {
        const nuevoDetalle: CotizacionDetalle = {
          items_catalogo_id: Number(itemOriginal.id),
          nombre_item: itemOriginal.nombre,
          cantidad: cantidadInput,
          costo_unitario: Number(itemOriginal.costo_base),
          subtotal_costo: cantidadInput * Number(itemOriginal.costo_base)
        };
        return [...prevDetalles, nuevoDetalle];
      }
    });

    // Resetear inputs de insumo
    setSelectedItemId('');
    setCantidadInput(1);
  }, [selectedItemId, cantidadInput, catalogo]);

  const eliminarDetalle = useCallback((index: number) => {
    setDetalles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // 2. MOTOR MATEMÁTICO BLINDADO CON useMemo (Solo se calcula si cambia el carrito)
  const costoTotalProveedores = useMemo(() => {
    return detalles.reduce((sum, d) => sum + Number(d.subtotal_costo), 0);
  }, [detalles]);

  const precioEscala33 = useMemo(() => {
    return costoTotalProveedores > 0 ? costoTotalProveedores / (1 - 0.33) : 0;
  }, [costoTotalProveedores]);

  const precioEscala38 = useMemo(() => {
    return costoTotalProveedores > 0 ? costoTotalProveedores / (1 - 0.38) : 0;
  }, [costoTotalProveedores]);

  const precioEscala43 = useMemo(() => {
    return costoTotalProveedores > 0 ? costoTotalProveedores / (1 - 0.43) : 0;
  }, [costoTotalProveedores]);

  // 3. ACCIÓN DE ENVÍO
  const enviarCotizacion = useCallback(async () => {
    if (!clienteId || detalles.length === 0) {
      alert("Por favor, selecciona un cliente y agrega al menos un insumo.");
      return;
    }

    const payload = {
      cliente_id: Number(clienteId),
      // usuario_id: id_del_usuario_logeado (Opcional si usas Auth::id() en backend)
      tiempo_entrega_dias: Number(tiempoEntrega),
      incluye_igv: false, // O un estado si decides agregar un checkbox en la vista
      
      // Enviamos los porcentajes que queremos aplicar
      porcentaje_margen_1: 33,
      porcentaje_margen_2: 38,
      porcentaje_margen_3: 43,

      // Formateamos los detalles para que coincidan con la validación de Laravel
      detalles: detalles.map(d => ({
        item_catalogo_id: d.items_catalogo_id,
        descripcion_elemento: d.nombre_item || 'Sin descripción',
        cantidad: d.cantidad,
        costo_unitario_proveedor: d.costo_unitario
      }))
    };

    try {
      await api.post('/cotizaciones', payload);
      alert("¡Cotización generada y guardada con éxito en Laravel!");
      setClienteId('');
      setDetalles([]);
    } catch (error) {
      console.error("Error al procesar la cotización:", error);
      alert("Error crítico al guardar la cotización.");
    }
  }, [clienteId, tiempoEntrega, detalles]);

  return {
    clientes,
    catalogo,
    loading,
    clienteId,
    setClienteId,
    tiempoEntrega,
    setTiempoEntrega,
    detalles,
    selectedItemId,
    setSelectedItemId,
    cantidadInput,
    setCantidadInput,
    agregarDetalle,
    eliminarDetalle,
    costoTotalProveedores,
    precioEscala33,
    precioEscala38,
    precioEscala43,
    enviarCotizacion
  };
};