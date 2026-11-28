import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
    return (
        <div
            className={`border rounded-2xl mb-4 bg-white transition-all duration-300 group ${isOpen
                ? 'border-orange-200 shadow-xl shadow-orange-100/50 -translate-y-1'
                : 'border-gray-100 shadow-xs hover:shadow-md hover:border-orange-100 hover:-translate-y-0.5'
                }`}
        >
            <button
                type="button"
                onClick={onClick}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-hidden hover:bg-orange-50/30 transition-colors"
            >
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center shrink-0">
                        <HelpCircle size={20} />
                    </div>
                    <span className="font-semibold text-gray-900 text-base md:text-lg">{question}</span>
                </div>
                <div className="text-gray-400">
                    {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </div>
            </button>
            <div
                className={`px-20 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] pb-6 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-gray-600 text-base leading-relaxed">
                    {answer}
                </p>
            </div>
        </div>
    );
};

const faqs = [
    {
        question: "Jak szybko zobaczę pierwsze efekty?",
        answer: "Pierwsze zmiany w widoczności zazwyczaj pojawiają się już po 2-4 tygodniach od wdrożenia optymalizacji. Pełna stabilizacja wyników następuje zwykle po 3 miesiącach regularnych działań, gdy algorytm Google w pełni przetworzy wprowadzone dane."
    },
    {
        question: "Czy gwarantujesz pozycję w TOP 3?",
        answer: "Nikt nie może zagwarantować konkretnego miejsca w Google, ponieważ algorytmy są niezależne. Moje doświadczenie i stosowane techniki pozwalają jednak na znaczne zbliżenie się do tego celu i utrzymanie wysokiej pozycji poprzez ciągłą pracę nad profilem."
    },
    {
        question: "Co obejmuje miesięczna współpraca?",
        answer: "Obejmuje ona kompleksowe zarządzanie profilem: optymalizację treści, publikowanie regularnych wpisów i zdjęć, zarządzanie opiniami klientów, monitorowanie ruchów konkurencji oraz przesyłanie miesięcznych raportów z wynikami."
    },
    {
        question: "Czy muszę mieć już wizytówkę Google?",
        answer: "Nie, jeśli Twoja firma nie posiada jeszcze wizytówki, zajmę się jej założeniem i pełną konfiguracją od podstaw, dbając o to, aby od pierwszego dnia była zoptymalizowana pod kątem wyszukiwań lokalnych."
    },
    {
        question: "Jak wygląda raportowanie?",
        answer: "Raz w miesiącu otrzymasz przejrzysty raport z panelu statystyk Google Business Profile. Znajdziesz w nim informacje o liczbie wyświetleń, wykonanych połączeniach telefonicznych, zapytaniach o trasę oraz kliknięciach w stronę WWW."
    },
    {
        question: "Jakie branże obsługujesz?",
        answer: "Pracuję z każdą lokalną branżą – od gastronomii i usług budowlanych po gabinety lekarskie, warsztaty samochodowe i kancelarie prawne. Każdy biznes działający lokalnie zyskuje na widoczności w Mapach Google."
    },
    {
        question: "Czy mogę zrezygnować w dowolnym momencie?",
        answer: "Tak, oferuję uczciwe warunki współpracy. Standardowo obowiązuje miesięczny okres wypowiedzenia. Wyjątkiem są pakiety promocyjne (np. Kwartał), które mają określony minimalny czas trwania w zamian za niższą cenę."
    }
];

// Dane strukturalne FAQPage – pomagają wyszukiwarkom i asystentom AI zrozumieć treść sekcji.
const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
};

const FAQ: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const faqRef = useRef<HTMLDivElement>(null);



    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (faqRef.current && !faqRef.current.contains(event.target as Node)) {
                setActiveIndex(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <section id="faq" className="py-24 bg-gray-50/50">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" ref={faqRef}>
                <div className="text-center mb-16">
                    <h2 className="section-title text-gray-900">Najczęściej zadawane pytania</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Znajdź odpowiedzi na pytania, które najczęściej zadają właściciele firm przed rozpoczęciem współpracy.
                    </p>
                </div>

                <div className="space-y-2">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={activeIndex === index}
                            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
