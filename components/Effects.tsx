import React, { useEffect, useState, useRef } from 'react';
import { TrendingUp, Users, MousePointer, Eye, CheckCircle2, ArrowRight } from 'lucide-react';

const Effects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: disconnect if you only want the animation to run once
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1, // Trigger when 10% of the component is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);


  const stats = [
    {
      label: "Wzrost widoczności",
      value: "+120%",
      desc: "Więcej wyświetleń w Mapach",
      icon: <Eye className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50"
    },
    {
      label: "Nowi klienci",
      value: "3x",
      desc: "Więcej zapytań o trasę",
      icon: <Users className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50"
    },
    {
      label: "Interakcje",
      value: "+85%",
      desc: "Więcej połączeń telefonicznych",
      icon: <MousePointer className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50"
    },
    {
      label: "Pozycja",
      value: "TOP 3",
      desc: "W lokalnych wynikach wyszukiwania",
      icon: <TrendingUp className="w-6 h-6 text-orange-600" />,
      bg: "bg-orange-50"
    }
  ];

  return (
    <section ref={sectionRef} className="pt-12 lg:pt-20 pb-0 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className={`text-center mb-16 transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="section-title text-gray-900">Korzyści ze współpracy</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Sprawdź, jakie rezultaty osiągają moi klienci dzięki profesjonalnej optymalizacji.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-6 mb-8 lg:pt-14">
              {[
                {
                  title: "Zwiększona widoczność w \"Local Pack\"",
                  desc: "Pojawienie się w pierwszej trójce wyników na mapie nad standardowymi wynikami wyszukiwania drastycznie zwiększa szansę, że klient wybierze właśnie Twoją ofertę."
                },
                {
                  title: "Darmowe źródło wartościowego ruchu",
                  desc: "W przeciwieństwie do kampanii Google Ads, kliknięcia w profil firmy są bezpłatne, co pozwala na pozyskiwanie klientów bez ponoszenia kosztów za każde przejście na stronę."
                },
                {
                  title: "Wysoka konwersja dzięki intencji zakupowej",
                  desc: "Osoby szukające lokalnych usług (np. \"fryzjer blisko mnie\") są zazwyczaj zdecydowane na zakup \"tu i teraz\". Dobrze wypozycjonowany profil trafia do klienta w idealnym momencie."
                },
                {
                  title: "Budowanie dowodu społecznego (Social Proof)",
                  desc: "Regularne pozyskiwanie i odpowiadanie na opinie w profilu buduje autorytet. Pozytywne recenzje są dla nowych klientów najsilniejszym argumentem sprzedażowym."
                },
                {
                  title: "Skrócenie drogi klienta do Twojej firmy",
                  desc: "Dzięki przyciskom „Zadzwoń”, „Wyznacz trasę” czy „Strona internetowa”, klient może skontaktować się z Tobą lub odwiedzić Twój lokal jednym kliknięciem na smartfonie."
                },
                {
                  title: "Prezentacja oferty bez wchodzenia na stronę",
                  desc: "Dzięki sekcjom \"Produkty\" i \"Usługi\" oraz regularnym wpisom, możesz poinformować o nowościach i promocjach bezpośrednio w wynikach wyszukiwania."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group/item">
                  <div className="shrink-0 w-6 h-6 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mt-1 group-hover/item:bg-orange-600 group-hover/item:text-white transition-colors">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-1 group-hover/item:text-orange-600 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div className={`mt-12 lg:mt-0 transition-all duration-1000 delay-300 ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900 mb-8 text-center lg:text-left">
              Efekty, które <span className="text-orange-600">osiągniesz</span>
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className={`group relative bg-white border border-gray-200 p-8 rounded-[2rem] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] hover:border-orange-200 transition-all duration-700 ease-out flex flex-col items-center text-center transform hover:-translate-y-1
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
                `}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  {/* Subtle background glow on hover */}
                  <div className={`absolute inset-0 ${stat.bg} opacity-0 group-hover:opacity-10 transition-opacity rounded-[2rem] -z-10`}></div>

                  <div className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-500`}>
                    {stat.icon}
                  </div>
                  <div className="inline-block text-4xl font-black text-gray-900 mb-2 leading-none">{stat.value}</div>
                  <div className="text-base font-bold text-gray-800 mb-2 tracking-tight">{stat.label}</div>
                  <div className="text-sm font-medium text-gray-600">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`text-center mt-8 transition-all duration-1000 delay-500 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border border-orange-500 text-orange-600 font-bold rounded-2xl hover:bg-orange-50 hover:border-orange-600 hover:shadow-lg transition-all duration-300 group text-lg"
          >
            Rozpocznij wzrost już dziś
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Effects;