import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Plus, Trash2, Ruler } from 'lucide-react';
import type { FormatoCorte, TipoFormatoCorte } from '../../types/formatoCorte';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  formatos: FormatoCorte[];
  onCrear: (nuevo: FormatoCorte) => Promise<any>;
  onEliminar: (id: number) => Promise<void>;
}

const DrawerFormatosCorte: React.FC<Props> = ({ isOpen, onClose, formatos, onCrear, onEliminar }) => {
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState<TipoFormatoCorte>('corte');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [guardando, setGuardando] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !ancho || !alto) return;

    try {
      setGuardando(true);
      await onCrear({
        nombre: nombre.trim(),
        tipo,
        ancho: parseFloat(ancho),
        alto: parseFloat(alto),
      });
      setNombre('');
      setAncho('');
      setAlto('');
    } finally {
      setGuardando(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full bg-white shadow-2xl border-l border-gray-200 flex flex-col">
          
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
                <Ruler size={18} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Medidas Personalizadas</h3>
                <p className="text-xs text-gray-500">Catálogo rápido para la calculadora de cortes</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <X size={20} />
            </button>
          </div>

          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            {/* Formulario compacto de registro */}
            <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Nueva Medida</p>

              <div className="grid grid-cols-2 gap-2">
                {(['corte', 'pliego'] as TipoFormatoCorte[]).map((opcion) => (
                  <button
                    key={opcion}
                    type="button"
                    onClick={() => setTipo(opcion)}
                    className={`py-1.5 text-xs font-semibold rounded-lg border transition ${
                      tipo === opcion
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {opcion === 'corte' ? 'Tamaño Final (Corte)' : 'Material Base (Pliego)'}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nombre *</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                  placeholder={tipo === 'corte' ? 'Ej: Folder A4 c/ bolsillo' : 'Ej: Pliego Couche Especial'}
                  className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Ancho (cm) *</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={ancho}
                    onChange={(e) => setAncho(e.target.value)}
                    required
                    placeholder="0.0"
                    className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Alto (cm) *</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={alto}
                    onChange={(e) => setAlto(e.target.value)}
                    required
                    placeholder="0.0"
                    className="w-full px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={guardando}
                className="w-full py-2 text-xs font-semibold text-white rounded-lg flex items-center justify-center gap-1.5 transition"
                style={{ background: 'var(--color-primary, #1F3A8C)' }}
              >
                <Plus size={15} /> {guardando ? 'Guardando...' : 'Agregar Medida'}
              </button>
            </form>

            {/* Listado de medidas guardadas */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Medidas Guardadas ({formatos.length})
              </p>

              {formatos.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-6">Aún no hay medidas personalizadas.</p>
              ) : (
                <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
                  {formatos.map((f) => (
                    <div key={f.id} className="p-3 bg-white flex items-center justify-between hover:bg-gray-50">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-800">{f.nombre}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              f.tipo === 'pliego'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {f.tipo === 'pliego' ? 'Pliego' : 'Corte'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 font-mono mt-0.5">
                          {f.ancho} × {f.alto} cm
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => f.id && onEliminar(f.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition"
                        title="Eliminar medida"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DrawerFormatosCorte;