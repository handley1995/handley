
import React from 'react';
import { X, Check } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Transformação (Antes x Depois)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Before */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg border-t-4 border-red-400">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="text-red-500">🚫</span> Antes do Desafio
              </h3>
              <ul className="space-y-4">
                {[
                  "Falta de constância na oração",
                  "Ansiedade e inquietação",
                  "Sensação de afastamento espiritual"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <X className="w-5 h-5 text-red-400 mt-1 shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* After */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg border-t-4 border-[#B8860B]">
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="text-[#B8860B]">✅</span> Depois de 21 dias
              </h3>
              <ul className="space-y-4">
                {[
                  "Rotina de oração estabelecida",
                  "Mais calma e equilíbrio interior",
                  "Fé fortalecida no dia a dia"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-800 font-medium">
                    <Check className="w-5 h-5 text-[#B8860B] mt-1 shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
