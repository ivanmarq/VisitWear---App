import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Ruler,
  Sparkles,
  Info,
  X,
} from 'lucide-react';
import {
  formatEur,
  SIZES,
  type Garment,
  type SizeKey,
} from '../data/garments';
import { GarmentVisual } from './GarmentVisual';

interface GarmentDetailModalProps {
  garment: Garment;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export const GarmentDetailModal: React.FC<GarmentDetailModalProps> = ({
  garment,
  isSaved,
  onToggleSave,
  onClose,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeKey>('M');
  const touchStartX = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const slides = garment.carouselSlides;
  const currentSlide = slides[activeSlide] ?? slides[0];
  const currentMeasurements = garment.measurements[selectedSize];

  useEffect(() => {
    setActiveSlide(0);
    setSelectedSize('M');
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [garment.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 42) {
      if (diff > 0) {
        setActiveSlide((prev) => (prev + 1) % slides.length);
      } else {
        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    touchStartX.current = null;
  };

  const goPrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Ficha de ${garment.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex flex-col w-full h-full lg:h-auto lg:max-h-[92vh] lg:max-w-5xl bg-white lg:rounded-2xl overflow-hidden shadow-2xl">
        {/* Cabecera fija móvil / escritorio */}
        <header className="shrink-0 h-14 px-3 sm:px-5 flex items-center justify-between border-b border-zinc-200 bg-white/95 backdrop-blur-md z-20">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] px-2 -ml-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] hover:text-zinc-600 transition-colors"
            aria-label="Volver al catálogo"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
            <span className="lg:hidden">Catálogo</span>
          </button>

          <div className="text-center min-w-0 px-2">
            <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500 font-medium truncate">
              {garment.brand} · {garment.collection}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onToggleSave(garment.id)}
              aria-label={
                isSaved ? 'Quitar de guardados' : 'Guardar prenda'
              }
              aria-pressed={isSaved}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#09090B] hover:text-zinc-600 transition-colors"
            >
              <Bookmark
                className="w-5 h-5"
                strokeWidth={1.75}
                fill={isSaved ? '#09090B' : 'none'}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha"
              className="hidden lg:flex min-h-[44px] min-w-[44px] items-center justify-center text-zinc-500 hover:text-[#09090B] transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </header>

        {/* Cuerpo desplazable: Carrusel a la izquierda en escritorio / arriba en móvil */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Columna Carrusel de fotos */}
            <div className="lg:col-span-6 lg:sticky lg:top-0 bg-[#FAFAFA] lg:border-r lg:border-zinc-200 p-4 sm:p-6">
              <div
                className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-xl bg-zinc-100 select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <GarmentVisual
                  garment={garment}
                  viewType={currentSlide.viewType}
                  objectPosition={currentSlide.objectPosition}
                  zoomScale={currentSlide.zoomScale}
                  selectedSize={selectedSize}
                />

                {/* Botones Prev / Next */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Foto anterior"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/85 backdrop-blur-sm text-[#09090B] shadow-sm hover:bg-white transition-transform active:scale-95"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Foto siguiente"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/85 backdrop-blur-sm text-[#09090B] shadow-sm hover:bg-white transition-transform active:scale-95"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
                </button>

                {/* Indicador numérico en esquina superior izquierda */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/85 backdrop-blur-sm text-[11px] font-mono tabular-nums text-[#09090B]">
                  {activeSlide + 1} / {slides.length}
                </div>
              </div>

              {/* Pie de foto activo y puntos de navegación */}
              <div className="max-w-md mx-auto mt-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#09090B] truncate">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {currentSlide.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Vistas de la prenda">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Ver ${slide.title}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlide
                          ? 'w-5 bg-[#09090B]'
                          : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Tira de miniaturas seleccionables */}
              <div className="max-w-md mx-auto mt-3 grid grid-cols-4 gap-2">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`group flex flex-col text-left rounded-lg overflow-hidden border transition-all min-h-[44px] ${
                        isActive
                          ? 'border-[#09090B] ring-1 ring-[#09090B]'
                          : 'border-zinc-200 hover:border-zinc-400 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                        <GarmentVisual
                          garment={garment}
                          viewType={slide.viewType}
                          objectPosition={slide.objectPosition}
                          zoomScale={slide.zoomScale}
                          selectedSize={selectedSize}
                        />
                      </div>
                      <span className="px-1.5 py-1 text-[10px] font-medium text-zinc-700 truncate bg-white">
                        {slide.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Columna Información, Medidas, Materiales y CTA Comprar */}
            <div className="lg:col-span-6 p-5 sm:p-7 pb-28 lg:pb-8 space-y-7">
              {/* Encabezado de prenda */}
              <div className="space-y-2 border-b border-zinc-200 pb-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-zinc-500">
                  <span className="font-semibold text-[#09090B]">
                    {garment.brand}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{garment.category}</span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#09090B] leading-tight text-balance">
                  {garment.name}
                </h2>

                <div className="flex items-baseline justify-between pt-1">
                  <p className="text-xl font-semibold text-[#09090B] tabular-nums">
                    {formatEur(garment.priceEur)}
                  </p>
                  <p className="text-xs font-mono text-zinc-500">
                    Ref. {garment.referenceCode}
                  </p>
                </div>
              </div>

              {/* Más información */}
              <section className="space-y-3" aria-labelledby="info-heading">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#09090B]">
                  <Info className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
                  <h3 id="info-heading">Más información</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-zinc-700">
                  {garment.description}
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
                  <div className="border-t border-zinc-100 pt-2.5">
                    <dt className="text-xs text-zinc-500">Corte y ajuste</dt>
                    <dd className="font-medium text-[#09090B] mt-0.5">
                      {garment.fit}
                    </dd>
                  </div>
                  <div className="border-t border-zinc-100 pt-2.5">
                    <dt className="text-xs text-zinc-500">Origen</dt>
                    <dd className="font-medium text-[#09090B] mt-0.5">
                      {garment.origin}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 border-t border-zinc-100 pt-2.5">
                    <dt className="text-xs text-zinc-500">Cuidado de la prenda</dt>
                    <dd className="text-zinc-700 mt-0.5">{garment.care}</dd>
                  </div>
                </dl>
              </section>

              {/* Medidas por talla */}
              <section
                className="space-y-3 border-t border-zinc-200 pt-6"
                aria-labelledby="measures-heading"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#09090B]">
                    <Ruler className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
                    <h3 id="measures-heading">Medidas exactas</h3>
                  </div>
                  <span className="text-xs font-mono text-zinc-500">
                    {currentMeasurements.euEquivalent}
                  </span>
                </div>

                {/* Selector de talla */}
                <div
                  className="grid grid-cols-5 gap-2"
                  role="radiogroup"
                  aria-label="Seleccionar talla para consultar medidas"
                >
                  {SIZES.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#09090B] text-white'
                            : 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {/* Tabla de medidas */}
                <div className="rounded-xl border border-zinc-200 divide-y divide-zinc-200 text-sm">
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-zinc-600">
                      {currentMeasurements.chestOrWaistLabel}
                    </span>
                    <span className="font-mono font-medium text-[#09090B] tabular-nums">
                      {currentMeasurements.chestOrWaist}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-zinc-600">
                      {currentMeasurements.shoulderOrHipLabel}
                    </span>
                    <span className="font-mono font-medium text-[#09090B] tabular-nums">
                      {currentMeasurements.shoulderOrHip}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-zinc-600">Largo total</span>
                    <span className="font-mono font-medium text-[#09090B] tabular-nums">
                      {currentMeasurements.length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3">
                    <span className="text-zinc-600">
                      {currentMeasurements.sleeveOrInseamLabel}
                    </span>
                    <span className="font-mono font-medium text-[#09090B] tabular-nums">
                      {currentMeasurements.sleeveOrInseam}
                    </span>
                  </div>
                </div>
              </section>

              {/* Materiales */}
              <section
                className="space-y-3 border-t border-zinc-200 pt-6"
                aria-labelledby="materials-heading"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#09090B]">
                  <Sparkles className="w-4 h-4 text-zinc-500" strokeWidth={1.75} />
                  <h3 id="materials-heading">Materiales y confección</h3>
                </div>
                <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {garment.materials.map((mat) => (
                    <div key={mat.part} className="py-3 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-xs uppercase tracking-wider text-zinc-500">
                          {mat.part}
                        </span>
                        <span className="text-sm font-medium text-[#09090B] text-right">
                          {mat.composition}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600">{mat.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bloque Comprar en escritorio (visible >= lg) */}
              <div className="hidden lg:block pt-2">
                <a
                  href={garment.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] px-6 rounded-xl bg-[#09090B] text-white font-medium text-sm flex items-center justify-center gap-2.5 hover:bg-zinc-800 transition-colors"
                >
                  <span>Comprar</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                </a>
                <p className="text-center text-xs text-zinc-500 mt-2.5">
                  Redirección segura al sitio oficial de {garment.brand} ({garment.officialDomain})
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barra inferior fija en móvil para botón "Comprar" */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-zinc-200 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-base font-semibold text-[#09090B] tabular-nums">
              {formatEur(garment.priceEur)}
            </p>
            <p className="text-[11px] text-zinc-500 truncate">
              Sitio oficial · {garment.officialDomain}
            </p>
          </div>

          <a
            href={garment.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-7 rounded-xl bg-[#09090B] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 active:scale-[0.98] transition-transform"
          >
            <span>Comprar</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </div>
  );
};
