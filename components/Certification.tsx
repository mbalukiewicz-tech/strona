import React from 'react';
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react';

const Certification: React.FC = () => {
  return (
    <section className="pt-12 pb-12 lg:pt-12 lg:pb-32 bg-white relative overflow-hidden">
      {/* Subtelne elementy dekoracyjne w tle */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50/50 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-50/30 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 border border-gray-100 shadow-[0_40px_70px_-20px_rgba(0,0,0,0.1)] relative group hover:shadow-[0_50px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-500">

          {/* Ozdobny narożnik */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-500/5 to-transparent rounded-tr-[2.5rem] pointer-events-none"></div>

          <div className="shrink-0 relative">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-lg shadow-orange-500/20 transition-transform duration-500">
              <Award className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
            {/* Dodatkowa odznaka */}
            <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-md border border-gray-50 transition-transform duration-500">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-wider rounded-full mb-6">
              <Award size={14} />
              Gwarancja jakości
            </div>

            <h2 className="section-title text-gray-900 mb-6">
              Certyfikacja i <span className="text-orange-600">kompetencje</span>
            </h2>

            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              Jestem <span className="text-gray-900 font-bold">certyfikowanym specjalistą Localo</span>. To potwierdzenie moich umiejętności w optymalizacji Profilu Firmy w Google na najwyższym poziomie.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                "Oficjalny certyfikat Localo",
                "Zweryfikowana wiedza",
                "Dostęp do zaawansowanych narzędzi",
                "Gwarancja standardów Google"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                  {item}
                </div>
              ))}
            </div>

            <a
              href="https://credsverse.com/credentials/f38bbb7a-0c63-4a94-8a0b-b7d82d268409"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-orange-600 transition-all group/btn shadow-lg shadow-gray-900/10"
            >
              Dowiedz się więcej
              <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;