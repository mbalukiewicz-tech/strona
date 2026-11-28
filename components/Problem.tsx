import React, { useEffect, useState, useRef } from 'react';
import { Eye, TrendingDown, AlertTriangle, ArrowRight } from 'lucide-react';

const Problem: React.FC = () => {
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

    const points = [
        {
            icon: <Eye className="w-8 h-8 text-orange-500" />,
            title: "Niewidoczność w Mapach",
            description: "Klienci szukają usług \"blisko mnie\" - jeśli Cię nie widzą, wybierają konkurencję",
            stat: "46%",
            statDesc: "wyszukiwań w Google ma intencję lokalną"
        },
        {
            icon: <TrendingDown className="w-8 h-8 text-orange-500" />,
            title: "Stracone połączenia",
            description: "Niezoptymalizowana wizytówka generuje nawet 5x mniej zapytań telefonicznych",
            stat: "76%",
            statDesc: "osób dzwoni w ciągu 24h po znalezieniu firmy"
        },
        {
            icon: <AlertTriangle className="w-8 h-8 text-orange-500" />,
            title: "Słabe opinie = brak zaufania",
            description: "Firmy bez aktywnego zarządzania opiniami tracą klientów na rzecz konkurencji",
            stat: "88%",
            statDesc: "klientów ufa opiniom jak rekomendacjom"
        }
    ];

    return (
        <section ref={sectionRef} className="py-16 bg-navy relative overflow-hidden">
            {/* Subtelna siatka w tle */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            {/* Dekoracyjne blaski w tle */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className={`text-center mb-12 px-4 transition-all duration-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <h2 className="section-title text-white mb-6">
                        Niewidoczność w Mapach Google <span className="text-orange-500">kosztuje Cię pieniądze</span>
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        Każdego dnia setki potencjalnych klientów szuka usług w Twojej okolicy. Pytanie brzmi: czy znajdują Ciebie, czy Twoją konkurencję?
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                    {points.map((point, index) => (
                        <div
                            key={index}
                            className={`bg-slate-800/40 border border-gray-800 p-6 md:p-8 rounded-3xl backdrop-blur-xs transition-all duration-700 transform hover:border-orange-500/50 hover:bg-slate-800/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/10 group flex flex-col h-full
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
              `}
                            style={{ transitionDelay: `${index * 60}ms` }}
                        >
                            <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-800/50 rounded-2xl flex items-center justify-center mb-5 md:mb-8 group-hover:bg-orange-500/10 transition-all duration-300">
                                <div>
                                    {point.icon}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                                {point.title}
                            </h3>

                            <p className="text-gray-300 text-base leading-relaxed mb-6">
                                {point.description}
                            </p>

                            <div className="mt-auto pt-5 md:pt-8 border-t border-gray-800 group-hover:border-orange-500/20 transition-colors">
                                <div className="text-4xl font-black text-white mb-2 group-hover:text-orange-500 transition-colors duration-500">
                                    {point.stat}
                                </div>
                                <div className="text-gray-400 text-sm leading-snug">
                                    {point.statDesc}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={`mt-12 text-center transition-all duration-500 delay-150 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <a
                        href="#consultation"
                        className="inline-flex items-center text-orange-500 font-bold text-lg hover:text-orange-400 transition-colors group"
                    >
                        Rozwiązanie jest prostsze niż myślisz
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Problem;
