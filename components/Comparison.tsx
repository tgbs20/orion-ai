import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-orion-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">O impacto da clareza no seu negócio</h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Before */}
          <div className="p-8 rounded-2xl bg-orion-card border border-red-500/10 opacity-70 hover:opacity-100 transition-opacity">
            <h3 className="text-xl font-bold text-gray-400 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Antes do ORION
            </h3>
            <ul className="space-y-4">
              {[
                "Dúvida constante sobre o que fazer",
                "Marketing baseado apenas em 'achismo'",
                "Medo constante de errar e perder dinheiro",
                "Sensação de recursos sendo desperdiçados",
                "Cansaço mental por decidir tudo sozinho"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-500">
                  <XCircle className="w-5 h-5 text-red-900/50 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="p-8 rounded-2xl bg-orion-card border border-orion-accent/30 shadow-[0_0_30px_rgba(37,99,235,0.1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-orion-accent/10 blur-[40px]"></div>
            
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orion-accent shadow-[0_0_10px_#2563eb]"></span>
              Depois do ORION
            </h3>
            <ul className="space-y-4">
              {[
                "Clareza semanal do próximo passo",
                "Decisões guiadas por dados reais",
                "Mais segurança para investir",
                "Controle total sobre o marketing",
                "Tempo livre para focar na estratégia"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-200">
                  <CheckCircle2 className="w-5 h-5 text-orion-accent shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};