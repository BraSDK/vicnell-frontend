import React from 'react';

interface Props {
  titulo: string;
  valor: string | number;
  subtitulo: string;
  icono: React.ReactNode;
  colorBorde?: string;
}

const TarjetaMetrica: React.FC<Props> = ({
  titulo,
  valor,
  subtitulo,
  icono,
  colorBorde = 'border-blue-600'
}) => {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border border-gray-200 border-l-4 ${colorBorde} hover:shadow-md transition duration-200 flex items-start justify-between`}>
      <div className="space-y-1">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{titulo}</p>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-mono tracking-tight">{valor}</h3>
        <p className="text-xs text-gray-500 font-medium">{subtitulo}</p>
      </div>
      <div className="p-3 bg-gray-50 rounded-xl text-gray-700 border border-gray-100 shadow-inner">
        {icono}
      </div>
    </div>
  );
};

export default TarjetaMetrica;