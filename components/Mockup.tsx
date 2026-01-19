
import React from 'react';

export const Mockup: React.FC = () => {
  // Nova imagem do produto com fundo transparente
  const imageUrl = "https://i.ibb.co/fdn53PCc/capa-fundo-trans.png";

  return (
    <div className="relative w-full max-w-2xl mx-auto py-10 px-4 md:px-0">
      {/* Vista de Notebook (Centralizada) */}
      <div className="relative mx-auto border-gray-800 bg-gray-800 border-[8px] md:border-[12px] rounded-t-xl h-[180px] max-w-[280px] sm:h-[240px] sm:max-w-[380px] md:h-[340px] md:max-w-[580px] shadow-2xl overflow-hidden">
        <div className="h-full w-full bg-[#1a1a1a] flex items-center justify-center">
          {/* Capa ajustada para não distorcer no notebook */}
          <img 
            src={imageUrl} 
            className="h-[90%] w-auto object-contain shadow-lg" 
            alt="Ebook Preview Notebook" 
          />
        </div>
      </div>
      {/* Base do Notebook */}
      <div className="relative mx-auto bg-gray-900 rounded-b-xl rounded-t-sm h-[14px] max-w-[320px] sm:h-[18px] sm:max-w-[440px] md:h-[24px] md:max-w-[680px] shadow-xl">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 rounded-b-xl w-[40px] h-[4px] md:w-[100px] md:h-[8px] bg-gray-800"></div>
      </div>

      {/* Tablet Flutuante (Esquerda) */}
      <div className="absolute -bottom-4 -left-2 sm:left-2 md:-left-12 border-gray-800 bg-gray-800 border-[6px] rounded-[1.5rem] md:rounded-[2rem] h-[150px] w-[100px] sm:h-[200px] sm:w-[140px] md:h-[280px] md:w-[200px] shadow-2xl z-20 transition-transform duration-700 hover:-translate-y-2">
        <div className="h-full w-full rounded-[1.2rem] md:rounded-[1.6rem] overflow-hidden bg-white">
          <img src={imageUrl} className="h-full w-full object-cover" alt="Ebook Tablet View" />
        </div>
      </div>

      {/* Smartphone Flutuante (Direita) */}
      <div className="absolute -bottom-10 -right-2 sm:right-2 md:-right-16 border-gray-800 bg-gray-800 border-[5px] rounded-[1.5rem] h-[130px] w-[65px] sm:h-[170px] sm:w-[85px] md:h-[240px] md:w-[120px] shadow-2xl z-30 transition-transform duration-700 hover:-translate-y-2">
        <div className="h-full w-full rounded-[1.2rem] overflow-hidden bg-white">
          <img src={imageUrl} className="h-full w-full object-cover" alt="Ebook Mobile View" />
        </div>
      </div>

      {/* Efeito de brilho espiritual no fundo */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-full max-w-md h-full bg-yellow-400/10 blur-[100px] -z-10 pointer-events-none"></div>
    </div>
  );
};
