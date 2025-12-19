import React from 'react';
import { Check, ShieldCheck, Gift, Star, Lock } from 'lucide-react';
import { Button } from './Button';

export const PricingAndOffer: React.FC = () => {
  const basePrice = 37;
  const checkoutUrl = "https://pay.kiwify.com.br/byZNIfM";

  return (
    <section id="pricing" className="py-24 bg-orion-dark relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Offer Stack Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">O que você recebe ao entrar no ORION</h2>
          <p className="text-orion-muted">Um ecossistema completo de inteligência para o seu negócio.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Left: The Stack */}
          <div className="space-y-6">
             <div className="bg-orion-card p-6 rounded-xl border border-white/10">
                <ul className="space-y-4">
                  {[
                    { text: "1 relatório automático semanal com direção prática", type: 'check' },
                    { text: "1 relatório mensal estratégico aprofundado", type: 'check' },
                    { text: "Entrega direta e conveniente via WhatsApp", type: 'check' },
                    { text: "IA de apoio para criação de conteúdo baseada nos dados", type: 'gift' },
                    { text: "Acesso antecipado a novas funcionalidades (Beta)", type: 'gift' }
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`${item.type === 'gift' ? 'bg-amber-500/20' : 'bg-orion-accent/20'} p-1 rounded-full mt-0.5`}>
                        {item.type === 'gift' ? (
                           <Gift className="w-4 h-4 text-amber-500" />
                        ) : (
                           <Check className="w-4 h-4 text-orion-accent" />
                        )}
                      </div>
                      <span className={`${item.type === 'gift' ? 'text-white font-medium' : 'text-gray-200'}`}>
                        {item.text}
                        {item.type === 'gift' && <span className="ml-2 text-[10px] bg-amber-500 text-black font-bold px-1.5 py-0.5 rounded">BÔNUS</span>}
                      </span>
                    </li>
                  ))}
                </ul>
             </div>

             {/* SPECIAL BONUS */}
             <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-black/40 border border-amber-500/50 p-6 rounded-xl overflow-hidden backdrop-blur-sm">
                  <div className="absolute top-0 right-0 bg-amber-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg">
                    APENAS PARA OS 25 PRIMEIROS
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 bg-amber-500/10 p-2 rounded-lg h-fit shrink-0">
                      <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Analise de Processo Personalizada</h4>
                      <p className="text-sm text-gray-300 mb-2">
                        Eu mesmo vou analisar seu negócio e automatizar um processo repetitivo para você.
                      </p>
                      <p className="text-xs text-amber-500 italic">
                        * Eu cobro caro por essa consultoria, mas será um presente de incentivo para os fundadores ágeis.
                      </p>
                    </div>
                  </div>
                </div>
             </div>
             
             {/* Guarantee Block */}
             <div className="bg-orion-card p-6 rounded-xl border border-white/5 flex items-start gap-4">
                <ShieldCheck className="w-10 h-10 text-green-500 shrink-0" />
                <div>
                  <h4 className="text-white font-bold mb-1">Garantia Incondicional de 7 Dias</h4>
                  <p className="text-sm text-gray-400">Teste o ORION por uma semana. Se a clareza que entregamos não fizer sentido para o seu momento, devolvemos 100% do seu investimento. Sem letras miúdas.</p>
                </div>
             </div>
          </div>

          {/* Right: Pricing Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-orion-accent/20 blur-[60px] rounded-full pointer-events-none"></div>
            
            <div className="relative bg-[#121212] border border-orion-accent rounded-2xl p-8 shadow-2xl flex flex-col h-full justify-center">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orion-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                Oferta Fundador
              </div>

              <div className="text-center mb-8 border-b border-white/10 pb-8">
                <p className="text-gray-400 text-sm mb-2">O ORION será um produto mensal no futuro.</p>
                <p className="text-gray-400 text-sm mb-4">Agora, os primeiros fundadores garantem acesso por 1 ano.</p>
                <div className="flex items-center justify-center gap-2">
                   <span className="text-4xl font-bold text-white">R$ {basePrice}</span>
                   <span className="text-gray-500 text-sm self-end mb-2">/ ano</span>
                </div>
              </div>

              <div className="mb-8">
                <Button fullWidth href={checkoutUrl} withIcon className="mb-4">
                  Quero ser fundador do ORION
                </Button>
                
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2 text-xs text-red-400 font-medium bg-red-900/10 py-1 rounded">
                     <span>🔥</span> Apenas 50 acessos fundadores disponíveis
                  </div>
                  <p className="text-xs text-gray-500">Pagamento seguro • Acesso imediato</p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Final Scarcity */}
        <div className="text-center max-w-3xl mx-auto mt-12 pt-12 border-t border-white/5">
          <h3 className="text-2xl font-bold text-white mb-4">O preço vai mudar.</h3>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Essa condição de fundador é exclusiva para os primeiros 50 inscritos. Depois disso, o ORION custará <span className="text-white font-bold">muito mais caro</span> e entrará no modelo de <span className="text-white font-bold">recorrência mensal</span>, sem exceções.
          </p>
          <Button variant="outline" href={checkoutUrl}>
            Quero clareza no meu negócio
          </Button>
        </div>

      </div>
    </section>
  );
};