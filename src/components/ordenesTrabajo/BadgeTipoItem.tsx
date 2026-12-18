import React from 'react';
import { Box, Settings, Cpu } from 'lucide-react';

interface Props {
  tipo: string;
}

const BadgeTipoItem: React.FC<Props> = ({ tipo }) => {
  if (tipo === 'medida_material') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
        <Box size={10} /> MATERIAL
      </span>
    );
  }

  if (tipo === 'maquina') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
        <Cpu size={10} /> MÁQUINA
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
      <Settings size={10} /> SERVICIO
    </span>
  );
};

export default BadgeTipoItem;