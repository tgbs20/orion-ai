import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-amber-500 text-black py-2 px-4 text-center relative z-50">
      <div className="container mx-auto flex items-center justify-center gap-2 text-[10px] md:text-xs font-black tracking-wider uppercase">
        <AlertTriangle className="w-4 h-4" />
        <span>Atenção, somente para negócios locais que faturam + de 7k por mês com lucro</span>
        <AlertTriangle className="w-4 h-4" />
      </div>
    </div>
  );
};