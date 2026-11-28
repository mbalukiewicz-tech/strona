import React from 'react';
import {
    MapPin,
    Mail,
    Phone,
    ArrowUpRight
} from 'lucide-react';
import { Instagram } from './icons';
import { openConsentBanner } from './consent';

interface FooterProps {
    onOpenPrivacy?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
        e.preventDefault();
        const element = document.querySelector(target);
        if (element) {
            const offset = 80; // Navbar height
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const menuLinks = [
        { label: 'Główna', href: '#hero' },
        { label: 'Oferta', href: '#services' },
        { label: 'Cennik', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
    ];

    return (
        <footer className="bg-navy text-white pt-12 pb-8 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-600/5 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-8">
                    {/* Section 1: Info (Left) */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
                                <MapPin className="text-white w-6 h-6" />
                            </div>
                            <span className="text-lg font-semibold tracking-tight">Maciej Balukiewicz</span>
                        </div>
                        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
                            <a href="mailto:maciejbalukiewicz@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition-colors group">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-orange-500/10 transition-colors">
                                    <Mail size={16} />
                                </div>
                                <span className="text-sm">maciejbalukiewicz@gmail.com</span>
                            </a>
                            <a href="tel:+48793024509" className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition-colors group">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-orange-500/10 transition-colors">
                                    <Phone size={16} />
                                </div>
                                <span className="text-sm">+48 793 024 509</span>
                            </a>
                        </div>
                    </div>

                    {/* Section 2: Horizontal Menu (Center/Right) */}
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-12">
                        <ul className="flex flex-wrap gap-x-8 gap-y-4">
                            {menuLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleScroll(e, link.href)}
                                        className="text-gray-400 hover:text-orange-500 transition-colors font-medium text-sm whitespace-nowrap"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <button
                                    type="button"
                                    onClick={onOpenPrivacy}
                                    className="text-gray-400 hover:text-orange-500 transition-colors font-medium text-sm whitespace-nowrap"
                                >
                                    Prywatność
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    onClick={openConsentBanner}
                                    className="text-gray-400 hover:text-orange-500 transition-colors font-medium text-sm whitespace-nowrap"
                                >
                                    Cookies
                                </button>
                            </li>
                        </ul>

                        {/* Socials */}
                        <div className="flex gap-4">
                            <a href="https://instagram.com/maciejbalukiewicz" target="_blank" rel="noopener noreferrer" aria-label="Instagram – @maciejbalukiewicz" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-orange-600 transition-all transform hover:-translate-y-1 group border border-white/5">
                                <Instagram size={18} className="text-gray-400 group-hover:text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA Box */}
                <div className="relative rounded-3xl overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-slate-800/40 backdrop-blur-xs"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-transparent"></div>
                    <div className="relative px-8 py-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/5">
                        <div className="text-center md:text-left">
                            <h3 className="text-xl md:text-2xl font-black mb-2 text-white">Gotowy na więcej klientów?</h3>
                            <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
                                Umów bezpłatną konsultację i sprawdź, jaki potencjał drzemie w Twojej wizytówce Google.
                            </p>
                        </div>
                        <a
                            href="https://tally.so/r/nPLK7Q"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 bg-white text-navy px-6 py-3 rounded-xl font-bold hover:bg-orange-600 hover:text-white transition-all shadow-xl whitespace-nowrap group"
                        >
                            Umów rozmowę
                            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/5 text-gray-400 text-sm">
                    <p>© {new Date().getFullYear()} Maciej Balukiewicz. Wszelkie prawa zastrzeżone.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <span className="hover:text-gray-300 cursor-default">Realizacja: MB</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
