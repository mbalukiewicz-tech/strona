import React, { useState } from 'react';
import { Mail, ArrowRight, Download, FileText, Check } from 'lucide-react';

const LeadMagnet: React.FC = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const checklistItems = [
        "Kompletne dane kontaktowe (NAP)",
        "Profesjonalne zdjęcia i logo",
        "Aktywne zarządzanie opiniami",
        "Poprawne godziny otwarcia",
        "Zoptymalizowane kategorie biznesowe",
        "Regularne publikacje (Google Posts)",
        "Wypełniona sekcja Q&A",
        "Lista oferowanych usług"
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        const data = new URLSearchParams();
        data.append('fields[email]', email);
        data.append('ml-submit', '1');
        data.append('anticsrf', 'true');

        try {
            // Endpoint formularzy osadzonych MailerLite (formularz 176320857216386155).
            // Zwraca JSON i ma otwarty CORS, więc możemy sprawdzić, czy zapis się udał.
            const response = await fetch('https://assets.mailerlite.com/jsonp/2031264/forms/176320857216386155/subscribe', {
                method: 'POST',
                body: data,
            });
            const result = await response.json().catch(() => null);

            if (response.ok && result?.success) {
                setStatus('success');
                setEmail('');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Błąd zapisu:', error);
            setStatus('error');
        }
    };

    return (
        <section className="pt-10 pb-24 lg:pt-20 lg:pb-24 relative overflow-hidden bg-orange-700">
            {/* Dot Pattern Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)',
                backgroundSize: '32px 32px'
            }}></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Content */}
                    <div className="text-white">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/10">
                            <FileText size={16} className="text-white" />
                            <span className="text-sm font-medium tracking-wide">Darmowa checklista PDF</span>
                        </div>

                        <h2 className="section-title mb-6">
                            Lista kontrolna <span className="text-orange-200">idealnej<br />wizytówki</span> Google
                        </h2>

                        <p className="text-white/90 text-lg mb-10 leading-relaxed max-w-xl">
                            Sprawdź samodzielnie, czy Twoja wizytówka Google spełnia wszystkie kryteria widoczności. Pobierz bezpłatną checklistę z 20+ punktami do weryfikacji.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                            {checklistItems.map((item, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <div className="mt-0.5 shrink-0 w-5 h-5 rounded-full border border-orange-200/40 flex items-center justify-center">
                                        <Check size={12} className="text-orange-200" strokeWidth={3} />
                                    </div>
                                    <span className="text-[15px] font-medium text-white/90">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Card */}
                    <div className="relative">
                        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.35)] relative z-10">
                            <div className="bg-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-500/20">
                                {status === 'success' ? (
                                    <Check className="text-white w-8 h-8" strokeWidth={3} />
                                ) : (
                                    <Download className="text-white w-8 h-8" strokeWidth={2} />
                                )}
                            </div>

                            {status === 'success' ? (
                                <div className="text-center py-4">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Dziękuję! 🚀</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        Sprawdź swoją skrzynkę mailową. Checklista powinna tam być za moment!
                                    </p>
                                    <button
                                        onClick={() => setStatus('idle')}
                                        className="mt-6 text-orange-700 font-semibold hover:underline"
                                    >
                                        Wyślij na inny adres
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Pobierz checklistę za darmo</h3>
                                    <p className="text-gray-600 mb-8 leading-relaxed">
                                        Wpisz swój email, a wyślę Ci natychmiast pełną listę kontrolną w formacie PDF.
                                    </p>

                                    <form className="space-y-4" onSubmit={handleSubmit}>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                <Mail className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <input
                                                type="email"
                                                required
                                                name="fields[email]"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Twój adres email"
                                                aria-label="Twój adres email"
                                                autoComplete="email"
                                                className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all"
                                                disabled={status === 'loading'}
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={status === 'loading'}
                                            className="w-full flex items-center justify-center gap-2 bg-orange-700 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-orange-800 transition-all shadow-lg shadow-orange-900/10 group disabled:opacity-70"
                                        >
                                            {status === 'loading' ? 'Wysyłanie...' : 'Pobierz checklistę'}
                                            {status !== 'loading' && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                                        </button>
                                    </form>
                                    {status === 'error' && (
                                        <p role="alert" className="mt-4 text-sm text-red-600">
                                            Nie udało się zapisać adresu. Sprawdź, czy jest poprawny, i spróbuj ponownie – albo napisz na maciejbalukiewicz@gmail.com.
                                        </p>
                                    )}
                                </>
                            )}

                            <div className="mt-6 text-center">
                                <p className="text-sm text-gray-500">
                                    Bez spamu. Możesz wypisać się w każdej chwili.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default LeadMagnet;
