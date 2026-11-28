import React, { useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import InfiniteGrid from './ui/infinite-grid-integration';
import ChatWidget from './ChatWidget';

const Hero: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <section className="relative bg-white min-h-[650px] overflow-hidden flex items-start pt-12 lg:pt-2">
      {/* Tło z Infinite Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <InfiniteGrid className="h-full w-full" />
      </div>

      {/* Dodatkowa warstwa gradientu, aby tekst był bardziej czytelny na siatce */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-white via-white/80 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

          {/* Lewa strona - Treść */}
          <div className="flex-1 text-left z-20 lg:pr-8 lg:-translate-y-[48px]">


            <div>
              <h1 className="text-[2.6rem] sm:text-5xl md:text-6xl xl:text-7xl font-black text-gray-900 leading-[1.05] mb-5 tracking-tight">
                Bądź <span className="text-orange-600 underline decoration-orange-100 decoration-8 underline-offset-[-2px]">numerem jeden</span> w okolicy dzięki Profilowi Firmy w Google
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-xl leading-relaxed font-medium">
                Profesjonalna obecność w sieci, która buduje zaufanie i przyciąga klientów.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#consultation"
                className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold text-white bg-orange-600 rounded-2xl hover:bg-orange-700 transition-colors shadow-xl shadow-orange-300/40"
              >
                Darmowa konsultacja
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a
                href="tel:+48793024509"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 text-lg font-bold text-gray-800 bg-white/80 border-2 border-gray-200 rounded-2xl hover:border-orange-300 transition-colors backdrop-blur-xs"
              >
                <Phone className="w-5 h-5 text-orange-600" />
                Zadzwoń
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-gray-600 hover:text-orange-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-orange-600" />
              <span>Masz pytanie? Napisz do asystenta AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Prawa strona - Zdjęcie postaci */}
          <div className="flex-1 relative w-full flex justify-center items-end lg:h-[700px] pointer-events-none">
            <div className="relative w-full max-w-[800px] flex items-end justify-center -translate-y-16 lg:-translate-y-[9.15rem]">

              {/* Delikatna poświata na dole zamiast pełnego koła (zdjęcie ma białe tło i mix-blend-multiply) */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[40%] bg-gradient-to-t from-orange-100/80 to-transparent rounded-full -z-10 blur-3xl"></div>

              {/* Dekoracyjne elementy obok, nie za zdjęciem */}
              <div className="absolute top-20 right-0 w-24 h-24 bg-orange-50 rounded-full blur-xl -z-10 opacity-60"></div>

              {/* Główny obraz postaci */}
              <div className="relative z-10 w-full overflow-visible flex items-end justify-center">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/maciej-420.avif 420w, /maciej-640.avif 640w, /maciej-827.avif 827w"
                    sizes="(min-width: 1024px) 676px, 100vw"
                  />
                  <img
                    src="/maciej-827.webp"
                    srcSet="/maciej-420.webp 420w, /maciej-640.webp 640w, /maciej-827.webp 827w"
                    sizes="(min-width: 1024px) 676px, 100vw"
                    width={827}
                    height={860}
                    fetchPriority="high"
                    decoding="async"
                    alt="Maciej Balukiewicz – specjalista od Profilu Firmy w Google"
                    className="w-full h-auto object-contain drop-shadow-2xl mix-blend-multiply"
                    style={{ maxHeight: '700px' }}
                  />
                </picture>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Delikatna linia na dole sekcji */}
      <div className="absolute bottom-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent z-20"></div>

      <ChatWidget isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
    </section>
  );
};

export default Hero;