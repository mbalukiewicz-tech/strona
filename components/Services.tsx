import React from 'react';
import {
  PenTool,
  Search,
  MessageSquare,
  MapPin,
  Bot,
  HeartHandshake
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <PenTool className="w-6 h-6" />,
      title: "Regularna publikacja",
      description: "Systematyczne dodawanie postów, zdjęć i aktualności, aby Twój profil żył i przyciągał uwagę."
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Optymalizacja Profilu",
      description: "Tworzenie i techniczna optymalizacja Profilu Firmy w Google pod kątem słów kluczowych."
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Zarządzanie opiniami",
      description: "Profesjonalne odpowiedzi na opinie, moderacja oraz strategie pozyskiwania nowych recenzji."
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Local SEO",
      description: "Kompleksowa strategia pozycjonowania lokalnego, abyś był nr 1 w swojej okolicy."
    },
    {
      icon: <Bot className="w-6 h-6" />,
      title: "Wsparcie AI",
      description: "Wykorzystanie najnowszych narzędzi sztucznej inteligencji do analizy i optymalizacji działań."
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Wsparcie Lokalne",
      description: "Dedykowane wsparcie dla lokalnych przedsiębiorców i małych firm. Twój sukces to mój cel."
    }
  ];

  return (
    <section className="pt-14 pb-10 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="section-title text-gray-900">Co oferuję?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Kompleksowe działania, które wyróżnią Twoją firmę na tle konkurencji.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative group bg-white rounded-2xl p-5 md:p-8 border border-gray-100 shadow-md md:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-orange-200 overflow-hidden"
            >
              {/* Subtle background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="relative z-10 flex md:block gap-4">
                <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center md:mb-6 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300 shadow-xs group-hover:shadow-orange-200">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1.5 md:mb-3 group-hover:text-orange-700 transition-colors">{service.title}</h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;