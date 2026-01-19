
import React from 'react';
import { Smartphone, Calendar, MessageSquare, BookOpen, Sunrise } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    { number: "1️⃣", title: "Acesso Digital", desc: "Você recebe acesso ao desafio (100% digital)" },
    { number: "2️⃣", title: "Orientação Diária", desc: "Todos os dias, uma orientação simples" },
    { number: "3️⃣", title: "Oração Guiada", desc: "Oração guiada do Rosário" },
    { number: "4️⃣", title: "Reflexões", desc: "Pequenas reflexões para aplicar na sua vida" },
    { number: "5️⃣", title: "Constância", desc: "Em 21 dias, você cria constância e disciplina espiritual" },
  ];

  return (
    <section className="py-20 bg-soft-cream px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Como funciona o Desafio do Rosário:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm text-center flex flex-col items-center border border-gray-100">
              <span className="text-4xl mb-4">{step.number.charAt(0)}</span>
              <h3 className="text-lg font-bold mb-2 text-[#B8860B]">{step.title}</h3>
              <p className="text-gray-600 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-gray-500">
            Tudo pensado para caber na sua rotina.
          </p>
        </div>
      </div>
    </section>
  );
};
