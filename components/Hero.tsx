
import React from 'react';

export const Hero: React.FC = () => {
  const checkoutLink = "https://pay.kiwify.com.br/C8pcPsN";
  const imageUrl = "https://i.ibb.co/fdn53PCc/capa-fundo-trans.png";

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 md:px-8 overflow-hidden bg-white">
      {/* Elementos decorativos de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-50 rounded-full blur-3xl -z-10 opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl -z-10 opacity-40"></div>
      
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge Superior */}
        <div className="inline-block px-4 py-1.5 bg-yellow-100 text-[#B8860B] rounded-full text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm">
          Acesso imediato ao conteúdo
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6 px-2">
          21 dias para fortalecer sua fé, organizar sua vida e encontrar mais paz através da <span className="text-[#B8860B]">oração do Rosário</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 px-4">
          Um desafio simples e guiado para quem sente que precisa se reconectar com Deus, criar constância na oração e viver dias com mais tranquilidade espiritual.
        </p>

        {/* Imagem do Produto Direta (Sem Mockup) */}
        <div className="relative mb-10 md:mb-14 flex justify-center">
          <div className="relative group max-w-[280px] md:max-w-[360px]">
            {/* Brilho suave atrás da imagem */}
            <div className="absolute inset-0 bg-yellow-200/30 blur-3xl rounded-full transform scale-90"></div>
            <img 
              src={imageUrl} 
              alt="Capa do Ebook Desafio do Rosário" 
              className="relative w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] transform transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Informação de Preço e CTA */}
        <div className="flex flex-col items-center">
          <div className="mb-6 flex flex-col items-center">
            <span className="text-gray-400 line-through text-sm md:text-base mb-1">De R$ 67,00</span>
            <div className="flex items-baseline gap-2">
              <span className="text-gray-900 font-medium text-lg italic font-serif">Por apenas</span>
              <span className="text-[#B8860B] text-4xl md:text-5xl font-bold">R$ 19,90</span>
            </div>
            <span className="text-gray-500 text-xs mt-1 uppercase tracking-wider">Pagamento Único</span>
          </div>

          <a 
            href={checkoutLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full md:w-auto px-12 py-5 bg-[#B8860B] hover:bg-[#9a7009] text-white rounded-2xl text-xl md:text-2xl font-bold transition-all transform hover:scale-105 shadow-[0_15px_35px_rgba(184,134,11,0.3)] items-center justify-center gap-2 no-underline"
          >
            👉 Quero começar o Desafio do Rosário
          </a>
          
          <p className="mt-6 text-sm md:text-base text-gray-500 font-medium flex items-center gap-2">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              ))}
            </span>
            Acesso imediato enviado para o seu e-mail
          </p>
        </div>
      </div>
    </section>
  );
};
