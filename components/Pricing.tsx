import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Pakiet „Start”',
      price: '497 zł',
      period: 'jednorazowo',
      description: 'Idealny na początek, aby zaistnieć na mapie.',
      features: [
        'Utworzenie Profilu Firmy w Google',
        'Jednorazowa pełna konfiguracja',
        'Uzupełnienie danych teleadresowych',
        'Dodanie logo i zdjęć',
      ],
      highlight: false,
    },
    {
      name: 'Pakiet „Standard”',
      price: '447 zł',
      period: '/mies.',
      description: 'Ciągłe wsparcie i aktywność na profilu.',
      features: [
        'Aktualizacje istniejącego profilu',
        'Regularne posty i zdjęcia',
        'Zarządzanie opiniami',
        'Raport miesięczny',
      ],
      highlight: false,
    },
    {
      name: 'Pakiet „Kwartał”',
      price: '397 zł',
      period: '/mies.',
      description: 'Zoptymalizowany dla realnych efektów.',
      features: [
        'Wszystko z pakietu Standard',
        'Minimalny czas dla algorytmów Google',
        'Efektywne wypozycjonowanie',
        'Niższa cena przy zobowiązaniu',
      ],
      highlight: true,
      tag: 'Najczęściej wybierany'
    },
    {
      name: 'Pakiet „Premium”',
      price: '597 zł',
      pricePrefix: 'od',
      period: '/mies.',
      description: 'Maksymalna widoczność i dominacja.',
      features: [
        'Wszystko z pakietu Standard',
        'Analiza konkurencji & SEO lokalne',
        'Strategia pozyskiwania opinii',
        'Prosta darmowa strona internetowa',
      ],
      highlight: false,
    },
  ];

  return (
    <section className="pt-16 pb-12 lg:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-24">
          <h2 className="section-title text-gray-900">Cennik usług</h2>
          <p className="mt-4 text-lg text-gray-600">Przejrzyste zasady, brak ukrytych kosztów.</p>
        </div>

        <div className="flex md:grid md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 pt-5 pb-4 md:m-0 md:p-0 [scrollbar-width:none]">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col shrink-0 w-[82%] sm:w-[60%] md:w-auto snap-center p-6 md:p-8 bg-white rounded-2xl transition-all duration-300 group ${plan.highlight
                ? 'border-2 border-orange-500 shadow-2xl xl:scale-105 z-10 order-first xl:order-none'
                : 'border border-gray-100 shadow-lg hover:shadow-2xl hover:border-orange-200 hover:-translate-y-1 z-0'
                }`}
            >
              {plan.tag && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-600 text-white text-xs font-bold px-4 py-1.5 rounded-full tracking-wide shadow-md whitespace-nowrap">
                  {plan.tag}
                </div>
              )}

              <div className="mb-5">
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">{plan.name}</h4>
                <p className="text-sm text-gray-600 min-h-[40px]">{plan.description}</p>
              </div>

              <div className="mb-6 flex items-baseline flex-wrap">
                {plan.pricePrefix && <span className="mr-1.5 text-gray-600 text-base font-semibold">{plan.pricePrefix}</span>}
                <span className="text-4xl font-extrabold text-gray-900 whitespace-nowrap">{plan.price}</span>
                <span className="ml-1.5 text-gray-600 text-sm font-medium whitespace-nowrap">{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-orange-500 mr-2 shrink-0" />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#consultation"
                className={`w-full block text-center py-3 rounded-xl font-bold transition-all duration-300 shadow-md ${plan.highlight
                  ? 'bg-orange-600 text-white hover:bg-orange-700 hover:shadow-orange-200'
                  : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                  }`}
              >
                Wybieram
              </a>
            </div>
          ))}
        </div>
        <p className="md:hidden mt-2 text-center text-sm text-gray-500">Przesuń w bok, aby zobaczyć wszystkie pakiety →</p>
      </div>
    </section>
  );
};

export default Pricing;