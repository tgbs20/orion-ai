import React from 'react';
import { Smartphone, ArrowRight, Database, BrainCircuit, FileText } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-orion-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Veja como o ORION funciona na prática</h2>
          <p className="text-gray-400">Do caos à clareza em 4 passos simples</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Steps List */}
          <div className="space-y-8">
            {[
              {
                icon: <Database className="w-6 h-6" />,
                title: "1. Coleta de Dados",
                desc: "O ORION observa seu mercado e concorrentes silenciosamente."
              },
              {
                icon: <BrainCircuit className="w-6 h-6" />,
                title: "2. Processamento",
                desc: "Identifica padrões do que está funcionando de verdade."
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: "3. Simplificação",
                desc: "Organiza os insights de forma simples, sem 'economês'."
              },
              {
                icon: <Smartphone className="w-6 h-6" />,
                title: "4. Entrega",
                desc: "Entrega um relatório direto no seu WhatsApp toda semana."
              }
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-orion-card border border-white/10 flex items-center justify-center text-orion-accent shrink-0 z-10">
                    {step.icon}
                  </div>
                  {i !== 3 && <div className="w-px h-full bg-white/10 my-2"></div>}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Mockup */}
          <div className="relative mx-auto">
             <div className="absolute inset-0 bg-orion-accent/20 blur-[80px] rounded-full"></div>
             
             {/* Phone Mockup */}
             <div className="relative bg-black border-[8px] border-gray-800 rounded-[3rem] w-[300px] h-[600px] shadow-2xl overflow-hidden mx-auto">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-gray-800 rounded-b-xl z-20"></div>
                
                {/* Screen Content */}
                <div className="bg-[#0f1519] w-full h-full pt-10 px-4 flex flex-col font-sans">
                  {/* Header */}
                  <div className="flex items-center gap-3 pb-4 border-b border-white/5 mb-4">
                    <div className="w-8 h-8 rounded-full bg-orion-accent flex items-center justify-center text-xs font-bold">O</div>
                    <div>
                      <div className="text-sm font-bold text-white">ORION Intelligence</div>
                      <div className="text-[10px] text-green-500">Online</div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="space-y-4">
                    <div className="bg-[#1f2c34] p-3 rounded-lg rounded-tl-none max-w-[85%]">
                      <p className="text-xs text-gray-300 mb-2">🤖 <strong>Relatório Semanal Pronto</strong></p>
                      <p className="text-xs text-gray-400 mb-2">Olá! Aqui está o resumo do seu mercado esta semana:</p>
                      <ul className="text-xs text-gray-300 space-y-2 mb-2">
                        <li className="flex gap-2">
                          <span className="text-green-400">⬆️</span>
                          <span>Concorrente A aumentou engajamento com vídeos curtos de bastidores.</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-yellow-400">⚠️</span>
                          <span>Padrão de busca por "entrega rápida" cresceu 15% na sua região.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-[#1f2c34] p-3 rounded-lg rounded-tl-none max-w-[85%]">
                      <p className="text-xs text-gray-300 font-bold mb-1">🎯 Sugestão de Ação:</p>
                      <p className="text-xs text-gray-400">Foque seus stories de terça e quinta em mostrar a velocidade da sua entrega. Use a copy sugerida abaixo...</p>
                    </div>
                    
                    <div className="bg-[#005c4b] p-3 rounded-lg rounded-tr-none ml-auto max-w-[80%]">
                      <p className="text-xs text-white">Perfeito! Vou aplicar isso hoje.</p>
                      <div className="flex justify-end mt-1">
                        <span className="text-[10px] text-white/70">10:42 ✓✓</span>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};