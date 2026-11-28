import React, { useRef } from 'react';

/**
 * Animowana siatka w tle sekcji Hero – czysty CSS, bez framer-motion.
 * Siatka przesuwa się animacją CSS, a „latarka” podąża za kursorem przez zmienne CSS
 * ustawiane bezpośrednio na elemencie (bez re-renderów Reacta).
 * Przy prefers-reduced-motion animacja jest wyłączona (patrz index.css).
 */
const InfiniteGrid = ({ className = '' }: { className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const { left, top } = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - left}px`);
    el.style.setProperty('--my', `${e.clientY - top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`infinite-grid relative w-full h-full overflow-hidden bg-white ${className}`}
    >
      {/* Warstwa 1: delikatna siatka zawsze widoczna */}
      <div className="infinite-grid__lines absolute inset-0 text-gray-400 opacity-30" />

      {/* Warstwa 2: pomarańczowa siatka odsłaniana pod kursorem */}
      <div className="infinite-grid__lines infinite-grid__spotlight absolute inset-0 text-orange-500" />

      {/* Dekoracyjne rozmyte plamy */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <div className="absolute right-[-10%] top-[-10%] w-[50%] h-[50%] rounded-full bg-orange-100/60 blur-[100px]" />
        <div className="absolute left-[-10%] bottom-[-10%] w-[40%] h-[40%] rounded-full bg-orange-50/60 blur-[120px]" />
      </div>
    </div>
  );
};

export default InfiniteGrid;
