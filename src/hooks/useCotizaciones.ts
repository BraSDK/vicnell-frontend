import { useState, useEffect, useCallback, useMemo } from 'react';
import { CotizacionService } from '../services/cotizacionService';
import { ClienteService } from '../services/clienteService';
import { MedidaMaterialService } from '../services/MedidaMaterialService';
import { ServicioService } from '../services/ServicioService';
import { ProveedorService } from '../services/proveedorService';
import type { ItemUnificado, CotizacionDetallePolimorfico } from '../types/cotizacion';

export const useCotizaciones = () => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [proveedores, setProveedores] = useState<any[]>([]);
  const [catalogo, setCatalogo] = useState<ItemUnificado[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [clienteId, setClienteId] = useState<string>('');
  const [tiempoEntrega, setTiempoEntrega] = useState<number>(5);

  const [detalles, setDetalles] = useState<CotizacionDetallePolimorfico[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string>(''); 
  const [cantidadInput, setCantidadInput] = useState<number>(1);

  // 1. Carga Inicial delegada a los Servicios
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        
        // Ejecutamos los 3 servicios maestros en paralelo
        const [listaClientes, listaMedidas, listaServicios, listaProveedores] = await Promise.all([
          ClienteService.obtenerTodos(),
          MedidaMaterialService.obtenerTodos(),
          ServicioService.obtenerTodos(),
          ProveedorService.obtenerTodos()
        ]);

        const catalogoMedidas: ItemUnificado[] = listaMedidas.map((m: any) => ({
          unique_id: `medida_material-${m.id}`,
          id: m.id,
          tipo_item: 'medida_material',
          nombre: `${m.material?.nombre || 'Material'} - ${m.dimensiones} (${m.unidad_medida})`,
          costo_base: Number(m.costo_base),
          proveedor_id: Number(m.proveedor_id)
        }));

        const catalogoServicios: ItemUnificado[] = listaServicios.map((s: any) => ({
          unique_id: `servicio-${s.id}`,
          id: s.id,
          tipo_item: 'servicio',
          nombre: `${s.nombre} (${s.unidad_medida})`,
          costo_base: Number(s.costo_base),
          proveedor_id: Number(s.proveedor_id)
        }));

        setClientes(listaClientes);
        setProveedores(listaProveedores);
        setCatalogo([...catalogoMedidas, ...catalogoServicios]);
        
      } catch (error) {
        console.error("Error al inicializar el motor de cotizaciones:", error);
      } finally {
        setLoading(false);
      }
    };
    cargarDatos();
  }, []);

  // 2. Gestión del Carrito
  const agregarDetalle = useCallback(() => {
    if (!selectedItemId || cantidadInput <= 0) return;

    const itemOriginal = catalogo.find(i => i.unique_id === selectedItemId);
    if (!itemOriginal) return;

    setDetalles((prevDetalles) => {
      const existe = prevDetalles.find(d => d.unique_id === itemOriginal.unique_id);
      
      if (existe) {
        return prevDetalles.map(d => d.unique_id === itemOriginal.unique_id
          ? { 
              ...d, 
              cantidad: d.cantidad + cantidadInput, 
              subtotal_costo: (d.cantidad + cantidadInput) * d.costo_unitario 
            }
          : d
        );
      } else {
        const nuevoDetalle: CotizacionDetallePolimorfico = {
          unique_id: itemOriginal.unique_id,
          tipo_item: itemOriginal.tipo_item,
          item_id: itemOriginal.id,          
          nombre_item: itemOriginal.nombre,
          cantidad: cantidadInput,
          costo_unitario: itemOriginal.costo_base,
          subtotal_costo: cantidadInput * itemOriginal.costo_base
        };
        return [...prevDetalles, nuevoDetalle];
      }
    });

    setSelectedItemId('');
    setCantidadInput(1);
  }, [selectedItemId, cantidadInput, catalogo]);

  const eliminarDetalle = useCallback((index: number) => {
    setDetalles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // 3. Motor Matemático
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

  // 4. Envío al Backend delegado a CotizacionService
  const enviarCotizacion = useCallback(async () => {
    if (!clienteId || detalles.length === 0) {
      alert("Por favor, selecciona un cliente y agrega al menos un insumo/servicio.");
      return;
    }

    const userString = localStorage.getItem('vicnell_user_data');
    const usuarioActual = userString ? JSON.parse(userString) : null;

    const payload = {
      cliente_id: Number(clienteId),
      usuario_id: usuarioActual?.id ? Number(usuarioActual.id) : null,
      tiempo_entrega_dias: Number(tiempoEntrega),
      incluye_igv: false, 
      porcentaje_margen_1: 33,
      porcentaje_margen_2: 38,
      porcentaje_margen_3: 43,
      detalles: detalles.map(d => ({
        tipo_item: d.tipo_item, 
        item_id: d.item_id,     
        descripcion_elemento: d.nombre_item,
        cantidad: d.cantidad,
        costo_unitario_proveedor: d.costo_unitario,
        subtotal_proveedor: d.subtotal_costo
      }))
    };

    try {
      // Llamada limpia al servicio
      await CotizacionService.crear(payload);
      
      alert("¡Cotización generada y guardada con éxito!");
      setClienteId('');
      setDetalles([]);
    } catch (error) {
      console.error("Error al procesar la cotización:", error);
      alert("Error crítico al guardar la cotización.");
    }
  }, [clienteId, tiempoEntrega, detalles]);

  return {
    clientes, proveedores, catalogo, loading, clienteId, setClienteId, tiempoEntrega, setTiempoEntrega,
    detalles, selectedItemId, setSelectedItemId, cantidadInput, setCantidadInput,
    agregarDetalle, eliminarDetalle, costoTotalProveedores,
    precioEscala33, precioEscala38, precioEscala43, enviarCotizacion
  };
};