
import React from 'react';

export const Solution: React.FC = () => {
  return (
    <section className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">
          O que é o Desafio do Rosário?
        </h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          <p className="text-xl leading-relaxed text-gray-700">
            O Desafio do Rosário é um caminho simples de 21 dias para te ajudar a criar o hábito da oração do Rosário e fortalecer sua vida espiritual de forma leve, possível e guiada.
          </p>
          <div className="h-px w-24 bg-[#B8860B] mx-auto my-8"></div>
          <p className="text-2xl font-serif text-[#B8860B] italic leading-relaxed">
            "Não é sobre rezar mais rápido.<br className="hidden md:block"/>
            É sobre rezar com constância, intenção e propósito."
          </p>
        </div>
      </div>
    </section>
  );
};
