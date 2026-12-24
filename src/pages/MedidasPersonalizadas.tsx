import React from 'react';
import { Plus, Search, Ruler } from 'lucide-react';
import { useMedidasPersonalizadas } from '../hooks/useMedidasPersonalizadas';
import TablaFormatosCorte from '../components/formatosCorte/TablaFormatosCorte';
import DrawerFormatosCorte from '../components/formatosCorte/DrawerFormatosCorte';
import ModalConfirmacion from '../components/ui/ModalConfirmacion';

const MedidasPersonalizadas: React.FC = () => {
  const {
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
  } = useMedidasPersonalizadas();

  return (
    <div className="fade-in space-y-6">
      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-700 rounded-xl">
            <Ruler size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              Medidas Personalizadas
            </h2>
            <p className="text-gray-500 text-sm mt-0.5">
              Pliegos y cortes vinculados a proveedores, materiales y escalas de precio.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={abrirCrear}
          className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          <span>Nueva Medida</span>
        </button>
      </div>

      {/* Buscador y Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, proveedor o material..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-lg self-start sm:self-auto">
          {(
            [
              { id: 'todos', label: 'Todos' },
              { id: 'pliego', label: 'Pliegos' },
              { id: 'corte', label: 'Cortes' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFiltroTipo(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                filtroTipo === tab.id
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <TablaFormatosCorte
        formatos={formatosFiltrados}
        loading={loading}
        onEditar={abrirEditar}
        onEliminar={confirmarEliminacion}
      />

      <DrawerFormatosCorte
        isOpen={isDrawerOpen}
        onClose={cerrarDrawer}
        formatoEditar={formatoEditar}
        proveedores={proveedores}
        materiales={materiales}
        onGuardar={handleGuardar}
      />

      <ModalConfirmacion
        isOpen={modalConfig.isOpen}
        onClose={cerrarModal}
        titulo={modalConfig.titulo}
        mensaje={modalConfig.mensaje}
        tipo={modalConfig.tipo}
        onConfirm={modalConfig.onConfirm}
        textoBoton={modalConfig.textoBoton}
      />
    </div>
  );
};

export default MedidasPersonalizadas;