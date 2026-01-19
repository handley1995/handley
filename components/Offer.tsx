
import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';

export const Offer: React.FC = () => {
  const checkoutLink = "https://pay.kiwify.com.br/C8pcPsN";
  const imageUrl = "https://i.ibb.co/fdn53PCc/capa-fundo-trans.png";

  return (
    <section id="offer" className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#1a1a1a] text-white rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          {/* Efeito de luz suave no fundo */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#B8860B]/20 blur-3xl rounded-full"></div>
          
          <div className="p-8 md:p-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Visual do Produto (Ebook) */}
              <div className="order-2 lg:order-1 flex justify-center">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#B8860B] to-yellow-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                  <img 
                    src={imageUrl} 
                    alt="Capa do Ebook Desafio do Rosário" 
                    className="relative rounded-2xl w-full max-w-[320px] shadow-2xl transform transition duration-500 hover:scale-105"
                  />
                  {/* Selo Digital */}
                  <div className="absolute -top-4 -right-4 bg-[#B8860B] text-white p-4 rounded-full shadow-lg font-bold flex flex-col items-center justify-center leading-tight">
                    <span className="text-[10px] uppercase">Acesso</span>
                    <span className="text-sm">IMEDIATO</span>
                  </div>
                </div>
              </div>

              {/* Detalhes da Oferta */}
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center lg:text-left">
                  O que você vai receber hoje:
                </h2>
                
                <div className="space-y-4 mb-10">
                  {[
                    "Acesso completo ao Desafio do Rosário",
                    "Orientações diárias por 21 dias",
                    "Oração guiada",
                    "Reflexões simples e práticas"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-lg border-b border-white/10 pb-3">
                      <Check className="text-[#B8860B] w-6 h-6 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center lg:text-left bg-[#B8860B]/10 p-6 md:p-8 rounded-3xl border border-[#B8860B]/30">
                  <p className="text-yellow-400 font-bold uppercase tracking-widest mb-2 text-sm">Valor Promocional</p>
                  <div className="flex flex-col items-center lg:items-start">
                    <span className="text-gray-400 line-through text-lg">De R$ 67,00 por apenas</span>
                    <div className="flex items-end gap-1 my-2">
                      <span className="text-2xl font-bold mb-2">R$</span>
                      <span className="text-5xl md:text-6xl font-bold text-[#B8860B]">19,90</span>
                    </div>
                    <p className="text-gray-400 text-xs">Pagamento único • Sem mensalidades</p>
                  </div>
                  
                  <a 
                    href={checkoutLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full mt-8 px-8 py-5 bg-[#B8860B] hover:bg-[#9a7009] text-white rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(184,134,11,0.4)] items-center justify-center gap-3 no-underline text-center"
                  >
                    👉 Quero participar agora
                  </a>
                  
                  <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-green-500" /> Compra 100% Segura
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="w-4 h-4 text-green-500" /> Entrega via E-mail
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
