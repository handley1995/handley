
import React from 'react';
import { Star, Quote, MessageCircle } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      text: "Passei a rezar todos os dias sem falhar. Hoje me sinto mais tranquila e confiante.",
      author: "Depoimento de participante",
      role: "Participante da 1ª Edição"
    },
    {
      text: "O desafio me ajudou a voltar a ter disciplina espiritual.",
      author: "M. Fernandes",
      role: "Aluna do Desafio"
    }
  ];

  return (
    <section className="py-20 bg-white px-4 md:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-serif">
            O que dizem os participantes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Histórias reais de quem decidiu dar um passo em direção a uma vida espiritual mais profunda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-soft-cream p-10 rounded-3xl relative border border-yellow-100 shadow-sm transition-all hover:shadow-md group">
              <Quote className="absolute top-6 right-8 w-12 h-12 text-yellow-200/40 group-hover:text-yellow-200/60 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-xl italic text-gray-800 leading-relaxed mb-6 font-serif">
                  “{t.text}”
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center text-[#B8860B] font-bold text-lg">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.author}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simulação de "Prints" / Relatos Reais (Layout Estilo WhatsApp) */}
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
            Relatos Diretos do nosso Grupo
          </p>
          <div className="space-y-4">
            <div className="flex justify-start">
              <div className="bg-[#E7FFDB] p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] border-l-4 border-green-500 flex flex-col">
                <span className="text-xs text-green-700 font-bold mb-1 flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" /> Maria Santos
                </span>
                <p className="text-gray-800 text-sm md:text-base">
                  Bom dia gente! Hoje completei o 15º dia e sinto uma paz que não sentia há anos. O guia diário ajuda muito a não desistir! 🙏✨
                </p>
                <span className="text-[10px] text-gray-400 self-end mt-1">10:45 AM</span>
              </div>
            </div>
            <div className="flex justify-start">
              <div className="bg-[#E7FFDB] p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] border-l-4 border-green-500 flex flex-col">
                <span className="text-xs text-green-700 font-bold mb-1 flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" /> João Paulo
                </span>
                <p className="text-gray-800 text-sm md:text-base">
                  Finalmente consegui criar disciplina. Rezar o rosário virou o melhor momento do meu dia. Obrigado pelo desafio!
                </p>
                <span className="text-[10px] text-gray-400 self-end mt-1">08:12 AM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-gray-400 italic">
            📌 Resultados individuais podem variar de acordo com a dedicação e fé de cada participante.
          </p>
        </div>
      </div>
    </section>
  );
};
