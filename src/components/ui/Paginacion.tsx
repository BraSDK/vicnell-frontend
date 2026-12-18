import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginacionProps {
  page: number;
  lastPage: number;
  total: number;
  from: number;
  to: number;
  onPageChange: (nuevaPagina: number) => void;
  etiqueta?: string;
}

const Paginacion: React.FC<PaginacionProps> = ({
  page,
  lastPage,
  total,
  from,
  to,
  onPageChange,
  etiqueta = 'registros',
}) => {
  if (total <= 0) return null;

  const cambiarPagina = (nuevaPagina: number) => {
    if (nuevaPagina < 1 || nuevaPagina > lastPage || nuevaPagina === page) return;
    onPageChange(nuevaPagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white px-5 py-3.5 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-xs text-gray-500">
        Mostrando <span className="font-bold text-gray-800">{from}</span> a{' '}
        <span className="font-bold text-gray-800">{to}</span> de{' '}
        <span className="font-bold text-gray-800">{total}</span> {etiqueta}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => cambiarPagina(page - 1)}
          disabled={page <= 1}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none transition"
        >
          <ChevronLeft size={15} />
          Anterior
        </button>

        <span className="px-3 py-1.5 text-xs font-bold text-gray-700 bg-gray-50 rounded-lg border border-gray-200">
          Página {page} de {lastPage}
        </span>

        <button
          type="button"
          onClick={() => cambiarPagina(page + 1)}
          disabled={page >= lastPage}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none transition"
        >
          Siguiente
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};

export default Paginacion;