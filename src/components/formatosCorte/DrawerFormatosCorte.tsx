import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Ruler } from 'lucide-react';
import SeccionDatosFormato from './SeccionDatosFormato';
import SeccionPreciosFormato from './SeccionPreciosFormato';
import type {
  FormatoCorte,
  FormatoCortePrecio,
  TipoFormatoCorte,
} from '../../types/formatoCorte';
import type { Proveedor } from '../../types/proveedor';
import type { Material } from '../../types/materiales';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formatoEditar?: FormatoCorte | null;
  proveedores: Proveedor[];
  materiales: Material[];
  onGuardar: (payload: FormatoCorte, id?: number) => Promise<void>;
}

const PRECIO_INICIAL: FormatoCortePrecio = {
  unidad_medida: 'millar',
  cantidad: 1,
  precio: 0,
};

const DrawerFormatosCorte: React.FC<Props> = ({
  isOpen,
  onClose,
  formatoEditar,
  proveedores,
  materiales,
  onGuardar,
}) => {
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState<TipoFormatoCorte>('corte');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [proveedorId, setProveedorId] = useState('');
  const [materialId, setMaterialId] = useState('');
  const [precios, setPrecios] = useState<FormatoCortePrecio[]>([]);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (formatoEditar) {
      setNombre(formatoEditar.nombre);
      setTipo(formatoEditar.tipo);
      setAncho(String(formatoEditar.ancho));
      setAlto(String(formatoEditar.alto));
      setProveedorId(formatoEditar.proveedor_id ? String(formatoEditar.proveedor_id) : '');
      setMaterialId(formatoEditar.material_id ? String(formatoEditar.material_id) : '');
      setPrecios(
        formatoEditar.precios?.map((p) => ({
          id: p.id,
          unidad_medida: p.unidad_medida,
          cantidad: Number(p.cantidad),
          precio: Number(p.precio),
        })) ?? []
      );
    } else {
      setNombre('');
      setTipo('corte');
      setAncho('');
      setAlto('');
      setProveedorId('');
      setMaterialId('');
      setPrecios([]);
    }
  }, [isOpen, formatoEditar]);

  if (!isOpen) return null;

  const agregarPrecio = () => setPrecios((prev) => [...prev, { ...PRECIO_INICIAL }]);
  const eliminarPrecio = (index: number) =>
    setPrecios((prev) => prev.filter((_, i) => i !== index));
  const actualizarPrecio = (
    index: number,
    campo: keyof FormatoCortePrecio,
    valor: string | number | null
  ) =>
    setPrecios((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [campo]: valor } : item))
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !ancho || !alto) return;

    const payload: FormatoCorte = {
      nombre: nombre.trim(),
      tipo,
      ancho: parseFloat(ancho),
      alto: parseFloat(alto),
      proveedor_id: proveedorId ? Number(proveedorId) : null,
      material_id: materialId ? Number(materialId) : null,
      precios: precios.map((p) => ({
        unidad_medida: p.unidad_medida,
        cantidad: Number(p.cantidad) || 1,
        precio: Number(p.precio) || 0,
      })),
    };

    try {
      setGuardando(true);
      await onGuardar(payload, formatoEditar?.id);
      onClose();
    } finally {
      setGuardando(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-white shadow-2xl border-l border-gray-200 flex flex-col justify-between animate-[slideInRight_200ms_ease-out]">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
                <Ruler size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {formatoEditar ? 'Editar Medida Personalizada' : 'Nueva Medida Personalizada'}
                </h3>
                <p className="text-xs text-gray-500">
                  {tipo === 'pliego'
                    ? 'Dimensiones, proveedor, material y escalas de precio'
                    : 'Dimensiones de referencia para el tamaño final'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition"
            >
              <X size={20} />
            </button>
          </div>

          <form
            id="form-formato-corte"
            onSubmit={handleSubmit}
            className="p-6 space-y-4 overflow-y-auto flex-1"
          >
            <SeccionDatosFormato
              tipo={tipo}
              setTipo={setTipo}
              nombre={nombre}
              setNombre={setNombre}
              ancho={ancho}
              setAncho={setAncho}
              alto={alto}
              setAlto={setAlto}
              proveedorId={proveedorId}
              setProveedorId={setProveedorId}
              materialId={materialId}
              setMaterialId={setMaterialId}
              proveedores={proveedores}
              materiales={materiales}
            />

            {tipo === 'pliego' && (
            <SeccionPreciosFormato
              precios={precios}
              onAgregar={agregarPrecio}
              onEliminar={eliminarPrecio}
              onActualizar={actualizarPrecio}
            />
            )}
          </form>

          <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-800 hover:bg-gray-200/60 rounded-lg transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="form-formato-corte"
              disabled={guardando}
              style={{ background: 'var(--color-primary, #1F3A8C)' }}
              className="px-6 py-2.5 text-sm font-semibold text-white rounded-lg shadow-sm hover:opacity-90 transition disabled:opacity-60"
            >
              {guardando
                ? 'Guardando...'
                : formatoEditar
                  ? 'Actualizar Medida'
                  : 'Guardar Medida'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DrawerFormatosCorte;