import React from 'react';
import { AlertCircle, Activity, TrendingUp, HelpCircle, EyeOff } from 'lucide-react';

export const PainPoints: React.FC = () => {
  const pains = [
    {
      icon: <Activity className="w-6 h-6 text-orange-400" />,
      text: "Trabalha mais no operacional do que na estratégia"
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-orange-400" />,
      text: "Posta conteúdos sem saber se realmente funcionam"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-orange-400" />,
      text: "Vê concorrentes crescendo “do nada”"
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-orange-400" />,
      text: "Sente que poderia vender mais, mas não sabe onde focar"
    },
    {
      icon: <EyeOff className="w-6 h-6 text-orange-400" />,
      text: "Decide marketing no feeling por falta de tempo"
    }
  ];

  return (
    <section className="py-24 bg-orion-dark relative">
      <div className="container mx-auto px-4">
        {/* Identification */}
        <div className="max-w-3xl mx-auto mb-24">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
            Se você é dono de um pequeno negócio, <br className="hidden md:block" />
            isso provavelmente é seu dia a dia:
          </h2>
          
          <div className="grid gap-4">
            {pains.map((pain, idx) => (
              <div key={idx} className="flex items-center p-4 bg-orion-card border border-white/5 rounded-lg hover:border-white/10 transition-colors">
                <div className="p-2 bg-orange-500/10 rounded-md mr-4 shrink-0">
                  {pain.icon}
                </div>
                <p className="text-gray-300 font-medium">{pain.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xl md:text-2xl font-bold text-white">
              O problema não é falta de esforço. <br/>
              <span className="text-orion-accent">É falta de clareza.</span>
            </p>
          </div>
        </div>

        {/* The Villain */}
        <div className="max-w-4xl mx-auto text-center border-t border-white/10 pt-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            O maior erro da maioria dos negócios locais
          </h2>
          
          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Não é falta de clientes. Não é falta de postar. É tomar decisões sem entender o que realmente está funcionando no próprio mercado.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Marketing no escuro", desc: "Apostar sem ver os números." },
              { title: "Cópia sem contexto", desc: "Imitar concorrentes cegamente." },
              { title: "Desperdício", desc: "Tempo e dinheiro jogados fora." }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-gradient-to-b from-red-900/10 to-transparent border border-red-500/20">
                 <h3 className="text-red-400 font-bold mb-2">{item.title}</h3>
                 <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};