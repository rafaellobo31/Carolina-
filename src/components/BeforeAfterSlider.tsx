/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from "react";
import { Sparkles, MoveHorizontal } from "lucide-react";

interface RegionConfig {
  id: string;
  name: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  accentColor: string;
}

export default function BeforeAfterSlider() {
  const [activeRegion, setActiveRegion] = useState<string>("testa");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const regions: RegionConfig[] = [
    {
      id: "testa",
      name: "Linhas da Testa",
      description: "Suavização das linhas horizontais causadas pelo músculo frontal, devolvendo um aspecto sereno.",
      accentColor: "#745946",
      beforeImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485542387-9NURM79UP8G0NEX2C6TI/forehead-before.jpg",
      afterImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485547432-I7K6B8P4K1H8878B7XGG/forehead-after.jpg"
    },
    {
      id: "glabela",
      name: "Glabela (Entre Sobrancelhas)",
      description: "Suaviza a expressão de preocupação ou contração constante, relaxando as marcas entre os olhos.",
      accentColor: "#c5a38d",
      beforeImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485452387-9NURM79UP8G0NEX2C6TI/glabella-before.jpg",
      afterImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485457432-I7K6B8P4K1H8878B7XGG/glabella-after.jpg"
    },
    {
      id: "olhos",
      name: "Pés de Galinha",
      description: "Relaxa suavemente as linhas radiais ao redor dos olhos sem alterar o sorriso natural.",
      accentColor: "#F4E4E0",
      beforeImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485642387-9NURM79UP8G0NEX2C6TI/crowsfeet-before.jpg",
      afterImage: "https://images.squarespace-cdn.com/content/v1/593717df37c5817d1e8cf0dd/1544485647432-I7K6B8P4K1H8878B7XGG/crowsfeet-after.jpg"
    }
  ];

  const currentRegion = regions.find((r) => r.id === activeRegion) || regions[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const onMouseUp = () => {
    isDragging.current = false;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("touchend", onMouseUp);
  };

  const startDrag = (clientX: number) => {
    isDragging.current = true;
    handleMove(clientX);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    document.addEventListener("touchmove", onTouchMove);
    document.addEventListener("touchend", onMouseUp);
  };

  return (
    <div id="before-after-simulator" className="space-y-8 bg-brand-surface p-6 lg:p-12 border border-black/10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-black/5">
        <div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/50 block mb-1">
            Simulador de Precisão
          </span>
          <h3 className="text-2xl font-serif text-charcoal-text font-bold leading-tight">
            Comportamento de Suavização Facial
          </h3>
          <p className="text-xs text-charcoal-text/70 max-w-lg mt-1 font-light leading-relaxed">
            Selecione uma região muscular e mova o marcador para simular a diminuição das contrações e o rejuvenescimento estético natural.
          </p>
        </div>

        {/* Region Selectors */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {regions.map((r) => (
            <button
              key={r.id}
              onClick={() => {
                setActiveRegion(r.id);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 border text-[10px] tracking-[0.15em] uppercase font-bold transition-all duration-300 ${
                activeRegion === r.id
                  ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                  : "bg-white text-charcoal-text/70 border-black/10 hover:border-black/30 hover:bg-brand-surface"
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        {/* Interactive canvas / graphics box */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div
            ref={containerRef}
            onMouseDown={(e) => startDrag(e.clientX)}
            onTouchStart={(e) => startDrag(e.touches[0].clientX)}
            className="relative w-full max-w-[500px] aspect-[4/3] bg-brand-surface-container overflow-hidden cursor-ew-resize select-none border border-black/15 shadow-sm"
          >
            {/* "BEFORE" SCREEN LAYER */}
            <div className="absolute inset-0">
              <div className="absolute top-4 left-4 bg-white/90 border border-black/10 px-3 py-1 text-[9px] uppercase tracking-[0.15em] font-bold text-charcoal-text z-10">
                Pele Ativa (Antes)
              </div>
              <img
                src={currentRegion.beforeImage}
                alt={`Antes - ${currentRegion.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* "AFTER" SCREEN LAYER (clipped to follow the slider status) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
            >
              <div className="absolute top-4 right-4 bg-[#1a1a1a] text-white px-3 py-1 text-[9px] uppercase tracking-[0.15em] font-bold z-10 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Suavidade Natural (Depois)
              </div>
              <img
                src={currentRegion.afterImage}
                alt={`Depois - ${currentRegion.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Glassmorphic Active Slit & Sliding Handle */}
            <div
              className="absolute top-0 bottom-0 w-[1px] bg-black/40 z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border border-black/30 shadow-md flex items-center justify-center cursor-ew-resize z-30 transition-transform hover:scale-105 active:scale-95">
                <MoveHorizontal className="w-4 h-4 text-charcoal-text" />
              </div>
            </div>
          </div>
          <span className="text-[10px] text-charcoal-text/50 uppercase tracking-widest mt-3 block font-mono">
            ‹ ARRASTE PARA COMPARAR OS LADOS ›
          </span>
        </div>

        {/* Text descriptions and clinical impact */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brand-surface border border-black/10 p-6 space-y-4">
            <h4 className="font-bold text-charcoal-text font-serif text-xl border-b border-black/5 pb-2">
              {currentRegion.name}
            </h4>
            <p className="text-xs text-charcoal-text/80 leading-relaxed mb-4 font-light">
              {currentRegion.description}
            </p>

            <ul className="space-y-3 text-[11px] text-charcoal-text/80">
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 rounded-full bg-[#1a1a1a] mt-1.5 shrink-0" />
                <span>Relaxamento do músculo alvo com exata dosagem cosmética.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 rounded-full bg-[#1a1a1a] mt-1.5 shrink-0" />
                <span>Rugas dinâmicas perdem atividade em poucos dias.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1 h-1 rounded-full bg-[#1a1a1a] mt-1.5 shrink-0" />
                <span>Aplicação milimétrica para afastar todo aspecto congelado.</span>
              </li>
            </ul>
          </div>

          <div className="p-5 border border-black/10 bg-[#efede8]/40 flex gap-4">
            <Sparkles className="w-5 h-5 text-charcoal-text shrink-0" />
            <div className="text-[11px] text-charcoal-text/80 leading-relaxed font-light">
              <strong className="font-bold block uppercase tracking-wider mb-0.5">Filosofia Natural Look:</strong> 
              A Dra. Carolina estuda as forças opostas de cada grupo muscular do terço superior, garantindo que a expressão fisiológica natural e a alegria de sorrir permaneçam intactas e preservadas.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
