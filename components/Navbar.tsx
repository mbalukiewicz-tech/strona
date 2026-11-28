import React, { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Główna', href: '#hero' },
    { name: 'Oferta', href: '#services' },
    { name: 'Efekty', href: '#effects' },
    { name: 'Cennik', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontakt', href: '#contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    // Relying on native scroll-smooth and scroll-padding-top in index.html
    // Just closing the mobile menu here
    if (href.startsWith('#')) {
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xs border-b border-gray-100 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="shrink-0 flex items-center">
            <a href="#hero" onClick={(e) => handleScroll(e, '#hero')} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
                <MapPin className="text-white w-6 h-6" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-gray-900">Maciej Balukiewicz</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-gray-800 hover:text-orange-600 font-semibold transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={(e) => handleScroll(e, '#consultation')}
              className="bg-orange-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-orange-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Darmowa Konsultacja
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-orange-600 focus:outline-hidden"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="block px-3 py-3 text-base font-semibold text-gray-800 hover:text-orange-600 hover:bg-orange-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+48793024509"
              className="block mt-4 text-center px-3 py-3 text-base font-bold text-white bg-orange-600 rounded-md"
            >
              Darmowa Konsultacja
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;