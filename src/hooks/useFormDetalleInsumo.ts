import { useState, useMemo } from 'react';

interface UseFormDetalleParams {
  catalogo: any[];
  proveedores: any[];
  maquinas: any[];
  setSelectedItemId: (val: string) => void;
  onAgregarMaquina: (detalleMaquina: {
    tipo_item: 'maquina';
    item_id: number;
    descripcion_elemento: string;
    cantidad: number;
    costo_unitario_proveedor: number;
  }) => void;
}

export const useFormDetalleInsumo = ({
  catalogo,
  proveedores,
  maquinas,
  setSelectedItemId,
  onAgregarMaquina,
}: UseFormDetalleParams) => {
  const [tipoFiltro, setTipoFiltro] = useState<'medida_material' | 'servicio' | 'maquina'>('medida_material');
  const [proveedorFiltro, setProveedorFiltro] = useState<string>('');
  const [selectedMaquinaId, setSelectedMaquinaId] = useState<string>('');
  const [selectedPlacaId, setSelectedPlacaId] = useState<string>('');
  const [cantPlacas, setCantPlacas] = useState<number>(4);
  const [cantMillares, setCantMillares] = useState<number>(1);

  const handleCambioTipo = (tipo: 'medida_material' | 'servicio' | 'maquina') => {
    setTipoFiltro(tipo);
    setProveedorFiltro('');
    setSelectedItemId('');
    setSelectedMaquinaId('');
    setSelectedPlacaId('');
  };

  const handleCambioProveedor = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProveedorFiltro(e.target.value);
    setSelectedItemId('');
    setSelectedMaquinaId('');
    setSelectedPlacaId('');
  };

  const handleCambioMaquina = (maquinaId: string) => {
    setSelectedMaquinaId(maquinaId);
    setSelectedPlacaId('');
  };

  const proveedoresDisponibles = useMemo(() => {
    if (tipoFiltro === 'maquina') {
      const ids = new Set(maquinas.map((m) => m.proveedor_id).filter(Boolean));
      return proveedores.filter((p) => ids.has(p.id));
    }
    const idsValidos = new Set(
      catalogo.filter((item) => item.tipo_item === tipoFiltro).map((item) => item.proveedor_id)
    );
    return proveedores.filter((p) => idsValidos.has(p.id));
  }, [catalogo, maquinas, proveedores, tipoFiltro]);

  const catalogoFiltrado = useMemo(() => {
    return catalogo.filter((item) => {
      const cumpleTipo = item.tipo_item === tipoFiltro;
      const cumpleProveedor = proveedorFiltro ? item.proveedor_id === Number(proveedorFiltro) : true;
      return cumpleTipo && cumpleProveedor;
    });
  }, [catalogo, tipoFiltro, proveedorFiltro]);

  const maquinasFiltradas = useMemo(() => {
    return maquinas.filter((m) => (proveedorFiltro ? m.proveedor_id === Number(proveedorFiltro) : true));
  }, [maquinas, proveedorFiltro]);

  const maquinaSeleccionada = useMemo(
    () => maquinas.find((m) => m.id === Number(selectedMaquinaId)),
    [maquinas, selectedMaquinaId]
  );

  const placaSeleccionada = useMemo(
    () => maquinaSeleccionada?.placas?.find((p: any) => p.id === Number(selectedPlacaId)),
    [maquinaSeleccionada, selectedPlacaId]
  );

  const subtotalMaquina = useMemo(() => {
    if (!maquinaSeleccionada) return 0;
    const costoPlacas = placaSeleccionada ? cantPlacas * Number(placaSeleccionada.costo) : 0;
    const costoTiraje = cantMillares * Number(maquinaSeleccionada.costo_millar || 0);
    return costoPlacas + costoTiraje;
  }, [maquinaSeleccionada, placaSeleccionada, cantPlacas, cantMillares]);

  const handleConfirmarMaquina = () => {
    if (!maquinaSeleccionada || subtotalMaquina <= 0) return;

    const detallePlacas =
      placaSeleccionada && cantPlacas > 0
        ? `${cantPlacas} placa(s) ${placaSeleccionada.tipo_placa}`
        : 'Sin placas';

    onAgregarMaquina({
      tipo_item: 'maquina',
      item_id: maquinaSeleccionada.id,
      descripcion_elemento: `Impresión ${maquinaSeleccionada.nombre} — ${detallePlacas} + ${cantMillares} millar(es)`,
      cantidad: 1,
      costo_unitario_proveedor: Number(subtotalMaquina.toFixed(2)),
    });

    setSelectedMaquinaId('');
    setSelectedPlacaId('');
    setCantPlacas(4);
    setCantMillares(1);
  };

  return {
    tipoFiltro,
    proveedorFiltro,
    selectedMaquinaId,
    selectedPlacaId,
    setSelectedPlacaId,
    cantPlacas,
    setCantPlacas,
    cantMillares,
    setCantMillares,
    proveedoresDisponibles,
    catalogoFiltrado,
    maquinasFiltradas,
    maquinaSeleccionada,
    subtotalMaquina,
    handleCambioTipo,
    handleCambioProveedor,
    handleCambioMaquina,
    handleConfirmarMaquina,
  };
};