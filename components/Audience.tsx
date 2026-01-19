
import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export const Audience: React.FC = () => {
  return (
    <section className="py-20 bg-soft-cream px-4 md:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            ✅ Esse desafio é para você que:
          </h3>
          <ul className="space-y-4">
            {[
              "Quer fortalecer sua fé",
              "Busca paz e direção",
              "Quer criar constância na oração",
              "Deseja uma vida espiritual mais organizada"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0" />
                <span className="text-lg text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="opacity-80">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            ❌ Não é para quem:
          </h3>
          <ul className="space-y-4">
            {[
              "Procura soluções mágicas",
              "Não acredita no poder da oração",
              "Não está disposto(a) a dedicar alguns minutos por dia"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <XCircle className="w-6 h-6 text-red-400 shrink-0" />
                <span className="text-lg text-gray-600">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
