
import React from 'react';
import { AlertCircle, Clock, HeartOff, CloudRain } from 'lucide-react';

export const PainPoints: React.FC = () => {
  const points = [
    { icon: <CloudRain className="w-6 h-6" />, text: "Sinta ansiedade, cansaço ou confusão interior" },
    { icon: <Clock className="w-6 h-6" />, text: "Queira rezar mais, mas sempre acaba adiando" },
    { icon: <HeartOff className="w-6 h-6" />, text: "Sinta que se afastou de Deus sem perceber" },
    { icon: <AlertCircle className="w-6 h-6" />, text: "Busque mais paz, direção e equilíbrio no dia a dia" },
  ];

  return (
    <section className="py-20 bg-soft-cream px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Você sente que sua vida espiritual anda fraca ou desorganizada?
          </h2>
          <p className="text-xl text-gray-600">
            Que até tenta rezar, mas não consegue manter constância?
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {points.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm flex items-start gap-4 border border-gray-100 hover:border-[#B8860B] transition-colors">
              <div className="text-[#B8860B] mt-1">{item.icon}</div>
              <p className="text-lg text-gray-700 font-medium">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center p-8 bg-white/50 rounded-3xl border border-dashed border-[#B8860B]/30">
          <p className="text-xl italic text-gray-600">
            "Se isso faz sentido para você, saiba: <span className="font-bold text-gray-900">você não está sozinho(a).</span>"
          </p>
        </div>
      </div>
    </section>
  );
};
