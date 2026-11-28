import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Instagram } from './icons';
import MapEmbed from './MapEmbed';

const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title text-gray-900 mb-6">Skontaktuj się</h2>
            <p className="text-gray-600 text-lg mb-8">
              Masz pytania lub chcesz rozpocząć współpracę? Jestem do Twojej dyspozycji.
            </p>

            <div className="space-y-6">
              <div className="flex items-center group">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mr-4 group-hover:bg-orange-600 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-orange-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Telefon</p>
                  <a href="tel:+48793024509" className="text-lg font-bold text-gray-900 hover:text-orange-600 transition-colors">
                    +48 793 024 509
                  </a>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mr-4 group-hover:bg-orange-600 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-orange-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Email</p>
                  <a href="mailto:maciejbalukiewicz@gmail.com" className="text-lg font-bold text-gray-900 hover:text-orange-600 transition-colors">
                    maciejbalukiewicz@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mr-4 group-hover:bg-orange-600 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-orange-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Adres</p>
                  <p className="text-lg font-bold text-gray-900">
                    Olsztyn
                  </p>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center mr-4 group-hover:bg-orange-600 transition-colors duration-300">
                  <Instagram className="w-5 h-5 text-orange-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Social Media</p>
                  <a href="https://instagram.com/maciejbalukiewicz" target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-gray-900 hover:text-orange-600 transition-colors">
                    @maciejbalukiewicz
                  </a>
                </div>
              </div>
            </div>
          </div>

          <MapEmbed />
        </div>
      </div>
    </section>
  );
};

export default Contact;