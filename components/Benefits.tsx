
import React from 'react';
import { Check } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefits = [
    "Mais paz interior",
    "Mais clareza para decisões",
    "Fortalecimento da fé",
    "Constância na oração, sem peso",
    "Sensação de proximidade com Deus",
    "Uma rotina espiritual mais organizada"
  ];

  return (
    <section className="py-20 bg-white px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          O que esse desafio pode gerar em você:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-3 p-4 bg-yellow-50/50 rounded-xl border border-yellow-100">
              <div className="bg-[#B8860B] rounded-full p-1 shrink-0">
                <Check className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-medium text-gray-800">{benefit}</span>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center text-xl italic text-gray-600">
          "Não é sobre mudar tudo de uma vez. <br/> <span className="font-bold text-gray-900">É sobre dar um passo por dia.</span>"
        </div>
      </div>
    </section>
  );
};
