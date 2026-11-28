import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { getConsent, onConsentChange } from './consent';

/**
 * Mapa Google ładowana dopiero po zgodzie („Akceptuję” w banerze) albo po kliknięciu.
 * Do tego czasu nie łączymy się z Google – brak cookies i szybsze ładowanie strony.
 */
const MapEmbed: React.FC = () => {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (getConsent() === 'all') setLoad(true);
    return onConsentChange((c) => c === 'all' && setLoad(true));
  }, []);

  return (
    <div className="h-full min-h-[400px] bg-gray-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative">
      {load ? (
        <iframe
          src="https://maps.google.com/maps?q=Olsztyn&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: '400px' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa: Olsztyn – obszar działania Macieja Balukiewicza"
          className="w-full h-full border-0"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center bg-[radial-gradient(circle,#fed7aa_1px,transparent_1px)] [background-size:24px_24px]">
          <div className="w-16 h-16 rounded-full bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-200">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <p className="text-2xl font-bold text-gray-900">Olsztyn i okolice</p>
          <p className="text-sm text-gray-500 max-w-xs">
            Mapa jest dostarczana przez Google. Po kliknięciu Google może zapisać pliki cookies.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoad(true)}
              className="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-semibold hover:bg-orange-700 transition-colors"
            >
              Pokaż mapę
            </button>
            <a
              href="https://www.google.com/maps/place/Olsztyn"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white font-semibold text-gray-700 hover:border-orange-300 transition-colors"
            >
              Otwórz w Mapach Google
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapEmbed;
