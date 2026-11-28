import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, MapPin, Video, Zap } from 'lucide-react';

const Consultation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { rootMargin: '0px 0px 200px 0px', threshold: 0 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const steps = [
    {
      number: "01",
      icon: <MapPin className="w-6 h-6 text-orange-500" />,
      text: "Sprawdzę Twoją aktualną pozycję na mapie Google"
    },
    {
      number: "02",
      icon: <Video className="w-6 h-6 text-orange-500" />,
      text: "Przeprowadzę szybki audyt przekazany Ci w formie video"
    },
    {
      number: "03",
      icon: <Zap className="w-6 h-6 text-orange-500" />,
      text: "Pokażę konkretne kroki, jak możemy poprawić Twoją widoczność"
    }
  ];

  return (
    <section id="consultation" ref={sectionRef} className="py-16 md:py-20 bg-navy text-white relative overflow-hidden scroll-mt-0">
      {/* Dekoracyjne elementy tła */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-blue-600/5 blur-[100px] pointer-events-none"></div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className={`transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="section-title mb-4">
            Umów darmową <span className="text-orange-500">konsultację</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Wypełnij krótki formularz – przeanalizuję Twój profil i wrócę do Ciebie z konkretnymi wnioskami w ciągu 8 godzin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 transition-all duration-500 transform hover:border-orange-500/30 hover:bg-white/10 hover:-translate-y-1 group
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
              `}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-gray-800/50 rounded-2xl flex items-center justify-center group-hover:bg-orange-500/10 transition-colors">
                  {step.icon}
                </div>
                <div className="text-3xl font-black text-white/10 group-hover:text-orange-500/20 transition-colors">
                  {step.number}
                </div>
              </div>
              <p className="text-left text-lg font-semibold leading-relaxed group-hover:text-white transition-colors">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className={`transition-all duration-500 delay-150 transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <a
            href="https://tally.so/r/nPLK7Q"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white overflow-hidden rounded-2xl transition-all"
          >
            <div className="absolute inset-0 bg-orange-600 transition-all group-hover:bg-orange-700"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-800/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative flex items-center">
              Wypełnij formularz zgłoszeniowy
              <ArrowRight className="ml-3 w-6 h-6 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
          <p className="mt-6 text-gray-400 text-sm font-medium">To nic nie kosztuje i do niczego nie zobowiązuje.</p>
        </div>
      </div>
    </section>
  );
};

export default Consultation;