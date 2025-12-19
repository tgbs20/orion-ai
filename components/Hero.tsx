import React from 'react';
import { Check, BarChart3, Lock, Zap } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-[0.05]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orion-accent/20 blur-[120px] rounded-full opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-orion-black to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10 relative text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orion-card border border-white/10 text-sm text-orion-muted mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Inteligência de Mercado para Negócios Locais
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white leading-[1.1]">
          Pare de decidir o marketing do seu negócio <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">no escuro.</span>
        </h1>

        <h2 className="text-lg md:text-xl text-orion-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          Receba clareza semanal sobre o que está funcionando no seu mercado, nos seus concorrentes e no comportamento dos seus clientes.
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm md:text-base text-gray-300">
          {[
            "Clareza semanal de mercado",
            "Decisões baseadas em dados",
            "Relatórios via WhatsApp",
            "Menos dúvida. Mais controle"
          ].map((item, index) => (
            <div key={index} className="flex items-center bg-white/5 px-4 py-2 rounded-lg border border-white/5 backdrop-blur-sm">
              <Check className="w-4 h-4 text-orion-accent mr-2" />
              {item}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4">
          <Button href="https://pay.kiwify.com.br/byZNIfM" fullWidth={false} className="md:min-w-[300px] text-lg py-5 shadow-2xl shadow-blue-900/20">
            Quero ter clareza no meu negócio
          </Button>
          <p className="text-sm text-orion-muted flex items-center gap-2 opacity-80">
            <Lock className="w-3 h-3" /> Acesso fundador por tempo limitado • Garantia de 7 dias
          </p>
        </div>
      </div>
    </section>
  );
};