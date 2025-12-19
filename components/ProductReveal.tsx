import React from 'react';
import { Target, Search, Users, Lightbulb } from 'lucide-react';

export const ProductReveal: React.FC = () => {
  return (
    <section className="py-24 bg-orion-black relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-orion-accent font-bold tracking-widest uppercase mb-4 text-sm">A Solução</h3>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">ORION</h2>
          <p className="text-xl md:text-2xl text-white font-medium mb-6">
            Um sistema de inteligência de mercado criado para donos de negócios locais.
          </p>
          <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed">
            O ORION observa o mercado, analisa concorrentes e identifica padrões de comportamento do cliente para entregar direção clara e prática toda semana.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {[
            { 
              icon: <Search className="w-8 h-8 text-blue-400" />, 
              title: "Observação de Mercado",
              desc: "Monitoramento contínuo do nicho."
            },
            { 
              icon: <Target className="w-8 h-8 text-blue-400" />, 
              title: "Análise de Concorrentes",
              desc: "Saiba o que eles estão fazendo certo."
            },
            { 
              icon: <Users className="w-8 h-8 text-blue-400" />, 
              title: "Leitura de Comportamento",
              desc: "Entenda o que seu cliente quer."
            },
            { 
              icon: <Lightbulb className="w-8 h-8 text-blue-400" />, 
              title: "Direção Prática",
              desc: "Ações claras toda semana."
            }
          ].map((feature, i) => (
            <div key={i} className="group p-8 bg-orion-card border border-white/5 rounded-2xl hover:border-orion-accent/50 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6 p-3 bg-blue-900/20 rounded-lg w-fit group-hover:bg-blue-900/40 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};