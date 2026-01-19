
import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-20 bg-soft-cream px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
        <div className="shrink-0">
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-200 blur-2xl rounded-full opacity-40 animate-pulse"></div>
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3596/3596091.png" 
              alt="7 Dias de Garantia" 
              className="w-32 h-32 relative z-10"
            />
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Garantia Incondicional de 7 dias</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-4">
            Se por qualquer motivo você sentir que esse desafio não é para você, basta solicitar o reembolso dentro do prazo de 7 dias. 
          </p>
          <p className="text-xl font-bold text-gray-900">
            Risco Zero. Sem burocracia.
          </p>
        </div>
      </div>
    </section>
  );
};
