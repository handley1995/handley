
import React from 'react';

export const Footer: React.FC = () => {
  const checkoutLink = "https://pay.kiwify.com.br/C8pcPsN";

  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 italic font-serif">
            "Talvez esse seja o momento de parar, respirar e recomeçar com Deus."
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Um passo simples pode transformar seus próximos dias.
          </p>
          <a 
            href={checkoutLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full md:w-auto px-10 py-5 bg-[#B8860B] hover:bg-[#9a7009] text-white rounded-2xl text-xl font-bold transition-all transform hover:scale-105 shadow-xl items-center justify-center gap-2 mx-auto no-underline"
          >
            👉 Quero viver o Desafio do Rosário
          </a>
        </div>
        
        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2024 Desafio do Rosário. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#B8860B] transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-[#B8860B] transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
