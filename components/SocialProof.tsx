import React from 'react';
import { Quote } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const quotes = [
    {
      text: "Empresas que usam IA e dados tomam decisões até 5x mais eficazes que a concorrência.",
      source: "Forbes Tech Council"
    },
    {
      text: "Marketing sem análise de dados é a maior causa de desperdício de recursos em PMEs.",
      source: "Estudos de Eficiência de Marketing"
    },
    {
      text: "Entender o comportamento do consumidor em tempo real aumenta a conversão em 40%.",
      source: "Journal of Business Research"
    }
  ];

  return (
    <section className="py-20 bg-orion-dark border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((quote, i) => (
            <div key={i} className="bg-orion-black/50 p-6 rounded-xl border border-white/5">
              <Quote className="w-8 h-8 text-orion-accent/30 mb-4" />
              <p className="text-gray-300 italic mb-4 text-sm leading-relaxed">"{quote.text}"</p>
              <p className="text-orion-muted text-xs font-bold uppercase tracking-wider">— {quote.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};