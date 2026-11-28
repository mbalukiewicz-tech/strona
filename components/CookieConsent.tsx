import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import { getConsent, setConsent, OPEN_CONSENT_EVENT, type Consent } from './consent';

const CookieConsent: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const open = () => setIsVisible(true);
        window.addEventListener(OPEN_CONSENT_EVENT, open);
        let timer: number | undefined;
        if (!getConsent()) {
            // Opóźnienie dla płynniejszego wejścia
            timer = window.setTimeout(open, 1500);
        }
        return () => {
            window.removeEventListener(OPEN_CONSENT_EVENT, open);
            clearTimeout(timer);
        };
    }, []);

    const handleConsent = (type: Consent) => {
        setConsent(type);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div role="dialog" aria-label="Ustawienia prywatności" className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="max-w-4xl mx-auto">
                <div className="bg-navy/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/50 relative overflow-hidden group">
                    {/* Dekoracyjna poświata */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-600/10 blur-[60px] rounded-full pointer-events-none group-hover:bg-orange-600/20 transition-colors duration-700"></div>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 relative z-10">
                        <div className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center shrink-0">
                            <Cookie className="w-6 h-6 text-orange-500" />
                        </div>

                        <div className="flex-1">
                            <h3 className="text-white font-bold text-lg mb-2">Dbamy o Twoją prywatność</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Strona sama nie używa śledzących cookies. Zgoda dotyczy treści zewnętrznych – np. mapy Google w sekcji kontakt, która może zapisywać własne pliki cookies. Bez zgody mapę możesz włączyć ręcznie jednym kliknięciem.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 w-full md:w-auto">
                            <button
                                onClick={() => handleConsent('none')}
                                className="px-5 py-2.5 text-sm font-semibold text-gray-400 hover:text-white transition-colors border border-white/5 hover:border-white/20 rounded-xl"
                            >
                                Odrzuć
                            </button>
                            <button
                                onClick={() => handleConsent('necessary')}
                                className="px-5 py-2.5 text-sm font-semibold text-white/80 hover:text-white transition-colors bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl"
                            >
                                Tylko niezbędne
                            </button>
                            <button
                                onClick={() => handleConsent('all')}
                                className="px-8 py-2.5 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-lg shadow-orange-900/20 transition-all"
                            >
                                Akceptuję
                            </button>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsVisible(false)}
                        aria-label="Zamknij baner cookies"
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;
