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
      { rootMargin: '0px 0px 200px 0px', threshold: 0 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);


  const benefits = [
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
  ];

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
    <section ref={sectionRef} className="pt-12 lg:pt-20 pb-8 lg:pb-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className={`text-center mb-10 md:mb-14 transition-all duration-500 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="section-title text-gray-900">Korzyści ze współpracy</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Sprawdź, jakie rezultaty osiągają moi klienci dzięki profesjonalnej optymalizacji.
          </p>
        </div>

        {/* Korzyści – równa siatka kart */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 pb-2 sm:m-0 sm:p-0 [scrollbar-width:none]">
          {benefits.map((item, i) => (
            <div
              key={i}
              className={`flex gap-4 shrink-0 w-[82%] sm:w-auto snap-center rounded-2xl bg-gray-50 border border-gray-100 p-5 md:p-6 transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="shrink-0 w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base md:text-lg leading-snug mb-1.5">{item.title}</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="sm:hidden mt-2 text-center text-sm text-gray-500">Przesuń w bok, aby zobaczyć więcej →</p>

        {/* Efekty – liczby w jednym rzędzie */}
        <div className={`mt-16 md:mt-20 transition-all duration-500 delay-100 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h3 className="text-2xl md:text-3xl font-black tracking-tight text-gray-900 mb-8 text-center">
            Efekty, które <span className="text-orange-600">osiągniesz</span>
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 p-5 md:p-8 rounded-3xl shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] hover:border-orange-200 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 md:w-16 md:h-16 ${stat.bg} rounded-2xl flex items-center justify-center mb-4 md:mb-6`}>
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2 leading-none">{stat.value}</div>
                <div className="text-sm md:text-base font-bold text-gray-800 mb-1 tracking-tight">{stat.label}</div>
                <div className="text-xs md:text-sm font-medium text-gray-600">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`text-center mt-10 transition-all duration-500 delay-150 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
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