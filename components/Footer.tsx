import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black text-center text-gray-600 text-sm border-t border-white/5">
      <div className="container mx-auto px-4">
        <p className="mb-2 font-bold text-gray-500 tracking-widest">ORION INTELLIGENCE</p>
        <p className="mb-4">&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
        
        <div className="mb-6 opacity-30 hover:opacity-100 transition-opacity text-xs max-w-md mx-auto">
          <p>Esse produto está em desenvolvimento, a data limite de conclusão é até o dia 14 de janeiro de 2026.</p>
        </div>

        <div className="flex justify-center gap-4">
          <a href="#" className="hover:text-gray-400">Termos de Uso</a>
          <a href="#" className="hover:text-gray-400">Privacidade</a>
          <a href="#" className="hover:text-gray-400">Suporte</a>
        </div>
      </div>
    </footer>
  );
};