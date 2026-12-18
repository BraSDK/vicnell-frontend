import { useState, useEffect, useCallback, useMemo } from 'react';
import { CotizacionService } from '../services/cotizacionService';
import { ClienteService } from '../services/clienteService';
import { MedidaMaterialService } from '../services/MedidaMaterialService';
import { ServicioService } from '../services/ServicioService';
import { ProveedorService } from '../services/proveedorService';
import type { MedidaMaterial } from '@/types/materiales';
import type { ItemUnificado, CotizacionDetallePolimorfico } from '../types/cotizacion';

export const useCotizaciones = () => {
  const [clientes, setClientes] = useState<any[]>([]);
  const [proveedores, setProveedores] = useState<any[]>([]);
  //const [maquinas, setMaquinas] = useState<any[]>([]);
  const [catalogo, setCatalogo] = useState<ItemUnificado[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [clienteId, setClienteId] = useState<string>('');
  const [tiempoEntrega, setTiempoEntrega] = useState<number>(5);

  const [formaPago, setFormaPago] = useState<string>('Contado');
  const [incluyeIgv, setIncluyeIgv] = useState<boolean>(false);

  const [detalles, setDetalles] = useState<CotizacionDetallePolimorfico[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string>(''); 
  const [cantidadInput, setCantidadInput] = useState<number>(1);

  // Estados dinámicos de márgenes (arrancan con los estándares generales)
  const [porcentajeMargen1, setPorcentajeMargen1] = useState<number>(33);
  const [porcentajeMargen2, setPorcentajeMargen2] = useState<number>(38);
  const [porcentajeMargen3, setPorcentajeMargen3] = useState<number>(43);
  const [esMargenPersonalizado, setEsMargenPersonalizado] = useState<boolean>(false);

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

        const catalogoMedidas: ItemUnificado[] = listaMedidas.map((m: MedidaMaterial) => ({
          unique_id: `medida_material-${m.id}`,
          id: m.id!,
          tipo_item: 'medida_material',
          nombre: `${m.material?.nombre || 'Material'} - ${m.ancho_cm}×${m.alto_cm} cm (${m.unidad_medida})`,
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

  useEffect(() => {
    const clienteSeleccionado = clientes.find((c) => c.id === Number(clienteId));
    const tienePersonalizado =
      clienteSeleccionado?.margen_1 != null ||
      clienteSeleccionado?.margen_2 != null ||
      clienteSeleccionado?.margen_3 != null;

    setEsMargenPersonalizado(Boolean(tienePersonalizado));
    setPorcentajeMargen1(clienteSeleccionado?.margen_1 != null ? Number(clienteSeleccionado.margen_1) : 33);
    setPorcentajeMargen2(clienteSeleccionado?.margen_2 != null ? Number(clienteSeleccionado.margen_2) : 38);
    setPorcentajeMargen3(clienteSeleccionado?.margen_3 != null ? Number(clienteSeleccionado.margen_3) : 43);
  }, [clienteId, clientes]);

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
          formato: '',
          material: '',
          impresion: '',
          acabados: '',
          unidad_medida: 'unid.',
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

  const actualizarCampoDetalle = useCallback((index: number, campo: string, valor: any) => {
    setDetalles((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [campo]: valor } : item))
    );
  }, []);

  const agregarDetalleMaquina = useCallback((detalleMaquina: {
    tipo_item: 'maquina';
    item_id: number;
    descripcion_elemento: string;
    cantidad: number;
    costo_unitario_proveedor: number;
  }) => {
    setDetalles((prev) => [
      ...prev,
      {
        unique_id: `maquina-${detalleMaquina.item_id}-${Date.now()}`,
        tipo_item: 'maquina',
        item_id: detalleMaquina.item_id,
        nombre_item: detalleMaquina.descripcion_elemento,
        formato: '',
        material: '',
        impresion: '',
        acabados: '',
        unidad_medida: 'unid.',
        cantidad: detalleMaquina.cantidad,
        costo_unitario: detalleMaquina.costo_unitario_proveedor,
        subtotal_costo: detalleMaquina.cantidad * detalleMaquina.costo_unitario_proveedor,
      },
    ]);
  }, []);

  // 3. Motor Matemático (Margen Bruto Dinámico)
  const costoTotalProveedores = useMemo(() => {
    return detalles.reduce((sum, d) => sum + Number(d.subtotal_costo), 0);
  }, [detalles]);

  const precioEscala1 = useMemo(() => {
    const divisor = 1 - porcentajeMargen1 / 100;
    return costoTotalProveedores > 0 && divisor > 0 ? costoTotalProveedores / divisor : 0;
  }, [costoTotalProveedores, porcentajeMargen1]);

  const precioEscala2 = useMemo(() => {
    const divisor = 1 - porcentajeMargen2 / 100;
    return costoTotalProveedores > 0 && divisor > 0 ? costoTotalProveedores / divisor : 0;
  }, [costoTotalProveedores, porcentajeMargen2]);

  const precioEscala3 = useMemo(() => {
    const divisor = 1 - porcentajeMargen3 / 100;
    return costoTotalProveedores > 0 && divisor > 0 ? costoTotalProveedores / divisor : 0;
  }, [costoTotalProveedores, porcentajeMargen3]);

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
      forma_pago: formaPago.trim() || null,
      incluye_igv: incluyeIgv, 
      porcentaje_margen_1: porcentajeMargen1,
      porcentaje_margen_2: porcentajeMargen2,
      porcentaje_margen_3: porcentajeMargen3,
      detalles: detalles.map(d => ({
        tipo_item: d.tipo_item, 
        item_id: d.item_id,     
        descripcion_elemento: d.nombre_item,
        formato: d.formato?.trim() || null,               
        material: d.material?.trim() || null,             
        impresion: d.impresion?.trim() || null,          
        acabados: d.acabados?.trim() || null,
        cantidad: d.cantidad,
        unidad_medida: d.unidad_medida?.trim() || 'unid.',
        costo_unitario_proveedor: d.costo_unitario,
        subtotal_proveedor: d.subtotal_costo
      }))
    };

    try {
      // Llamada limpia al servicio
      await CotizacionService.crear(payload);
      
      alert("¡Cotización generada y guardada con éxito!");
      setClienteId('');
      setFormaPago('Contado');
      setIncluyeIgv(false);
      setDetalles([]);
    } catch (error) {
      console.error("Error al procesar la cotización:", error);
      alert("Error crítico al guardar la cotización.");
    }
  }, [clienteId, tiempoEntrega, formaPago, incluyeIgv, detalles, porcentajeMargen1, porcentajeMargen2, porcentajeMargen3]);

  return {
    clientes, proveedores, catalogo, loading, clienteId, setClienteId, tiempoEntrega, setTiempoEntrega,
    formaPago, setFormaPago, incluyeIgv, setIncluyeIgv, actualizarCampoDetalle,
    detalles, selectedItemId, setSelectedItemId, cantidadInput, setCantidadInput,
    agregarDetalle, eliminarDetalle, agregarDetalleMaquina, costoTotalProveedores,
    porcentajeMargen1, porcentajeMargen2, porcentajeMargen3,
    precioEscala1, precioEscala2, precioEscala3, esMargenPersonalizado, enviarCotizacion
  };
};