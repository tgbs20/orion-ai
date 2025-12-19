import React from 'react';
import { Instagram } from 'lucide-react';

export const Founder: React.FC = () => {
  return (
    <section className="py-24 bg-orion-black border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Image Container */}
          <div className="w-full md:w-1/2 relative">
            <div className="absolute inset-0 bg-orion-accent/20 blur-[50px] rounded-full transform -translate-x-4 translate-y-4"></div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl aspect-[3/4] md:aspect-auto md:h-[500px]">
              {/* IMPORTANT: Ensure 'thierry.jpg' exists in your public folder */}
              <img 
                src="./thierry.jpg" 
                alt="Thierry Gustavo" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-6">
                 <h3 className="text-white font-bold text-xl">Thierry Gustavo</h3>
                 <p className="text-orion-accent text-sm font-medium">Fundador ORION</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Quem está por trás do ORION?</h2>
            
            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                Sou formado em Análise e Desenvolvimento de Sistemas, tenho 21 anos e trabalho com tecnologia, dados e automação aplicados a decisões de negócio.
              </p>
              <p>
                O ORION foi criado para resolver um problema comum: marketing feito no achismo. Aqui, o foco é clareza, leitura de mercado e decisões melhores — semana após semana.
              </p>
            </div>

            <div className="mt-8 flex justify-center md:justify-start">
              <a 
                href="https://www.instagram.com/othierrygustavo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white hover:text-orion-accent transition-colors border border-white/10 hover:border-orion-accent px-6 py-3 rounded-full bg-white/5"
              >
                <Instagram className="w-5 h-5" />
                <span className="font-medium">@othierrygustavo</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};