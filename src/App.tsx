import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  BRAND_METADATA,
  BRANDS,
  GARMENTS,
  type BrandName,
  type CategoryName,
  type Garment,
} from './data/garments';
import { GarmentCard } from './components/GarmentCard';
import { GarmentDetailModal } from './components/GarmentDetailModal';
import { SavedDrawer } from './components/SavedDrawer';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const CATEGORIES: Array<'Todas' | CategoryName> = [
  'Todas',
  'Chaquetas',
  'Abrigos',
  'Camisas',
  'Sudaderas',
  'Punto',
  'Pantalones',
];

const SAVED_STORAGE_KEY = 'visitwear_saved_v1';

export default function App() {
  const [selectedBrand, setSelectedBrand] = useState<'Todas' | BrandName>('Todas');
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | CategoryName>('Todas');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGarment, setActiveGarment] = useState<Garment | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredGarments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = GARMENTS.filter((item) => {
      if (selectedBrand !== 'Todas' && item.brand !== selectedBrand) {
        return false;
      }
      if (selectedCategory !== 'Todas' && item.category !== selectedCategory) {
        return false;
      }
      if (query) {
        const searchable = [
          item.name,
          item.brand,
          item.category,
          item.description,
          ...item.materials.map((m) => m.composition),
        ]
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) {
          return false;
        }
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceEur - b.priceEur);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceEur - a.priceEur);
    }
    return list;
  }, [selectedBrand, selectedCategory, sortBy, searchQuery]);

  const savedGarments = useMemo(
    () => GARMENTS.filter((item) => savedIds.includes(item.id)),
    [savedIds],
  );

  const resetFilters = () => {
    setSelectedBrand('Todas');
    setSelectedCategory('Todas');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      {/* Barra superior fija compacta (56px, contrato 3 zonas) */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zona 1: Wordmark */}
          <a
            href="#catalogo"
            onClick={(e) => {
              e.preventDefault();
              resetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#09090B] whitespace-nowrap shrink-0"
          >
            VisitWear
          </a>

          {/* Zona 2: Enlaces de navegación en escritorio */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm text-zinc-600"
          >
            <a
              href="#catalogo"
              onClick={() => {
                setSelectedBrand('Todas');
                setSelectedCategory('Todas');
              }}
              className="hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0"
            >
              Catálogo
            </a>
            <a
              href="#marcas"
              className="hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0"
            >
              Firmas
            </a>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('Todas');
                setSelectedCategory('Chaquetas');
                document
                  .getElementById('catalogo')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0"
            >
              Sastrería
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('Nike');
                setSelectedCategory('Todas');
                document
                  .getElementById('catalogo')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0"
            >
              Técnico
            </button>
          </nav>

          {/* Zona 3: Acción contextual (Instalar PWA + Buscar + Guardados) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Cerrar búsqueda' : 'Buscar prendas'}
              aria-expanded={searchOpen}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#09090B] hover:text-zinc-600 transition-colors"
            >
              {searchOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Search className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSavedDrawerOpen(true)}
              aria-label={`Abrir prendas guardadas (${savedIds.length})`}
              className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#09090B] hover:text-zinc-600 transition-colors whitespace-nowrap shrink-0"
            >
              <Bookmark
                className="w-4 h-4"
                strokeWidth={1.75}
                fill={savedIds.length > 0 ? '#09090B' : 'none'}
              />
              <span className="tabular-nums text-xs">{savedIds.length}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Barra de búsqueda desplegable */}
      {searchOpen && (
        <div className="bg-white border-b border-zinc-200 px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" strokeWidth={1.75} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar prenda, marca o material (ej. cachemira, seda, Dior, Nike)..."
              autoFocus
              className="w-full bg-transparent text-sm text-[#09090B] placeholder:text-zinc-400 focus:outline-none min-h-[36px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-zinc-500 hover:text-[#09090B] whitespace-nowrap px-2 py-1"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Cabecera editorial del catálogo */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 sm:pt-10 sm:pb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 pb-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
                Selección curada · 7 Casas de Moda
              </p>
              <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#09090B] leading-[1.08] text-balance">
                Catálogo de prendas seleccionadas
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Explora cada pieza con galería detallada, medidas por talla,
                composición de materiales y acceso directo a la tienda oficial.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-500 tabular-nums shrink-0">
              <span>{filteredGarments.length} prendas disponibles</span>
            </div>
          </div>
        </section>

        {/* Controles táctiles de marca y categoría */}
        <section
          id="catalogo"
          aria-label="Filtros del catálogo"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 pb-6"
        >
          {/* Rail horizontal de marcas para pulgar móvil */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
            role="tablist"
            aria-label="Filtrar por marca"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedBrand === 'Todas'}
              onClick={() => setSelectedBrand('Todas')}
              className={`min-h-[44px] px-4 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                selectedBrand === 'Todas'
                  ? 'bg-[#09090B] text-white'
                  : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400'
              }`}
            >
              <span>Todas las marcas</span>
              <span className={`text-xs tabular-nums ${selectedBrand === 'Todas' ? 'text-white/70' : 'text-zinc-400'}`}>
                {GARMENTS.length}
              </span>
            </button>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              const brandCount = GARMENTS.filter((g) => g.brand === brand).length;
              return (
                <button
                  key={brand}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedBrand(brand)}
                  className={`min-h-[44px] px-4 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#09090B] text-white'
                      : 'bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  <span>{brand}</span>
                  <span className={`text-xs tabular-nums ${active ? 'text-white/70' : 'text-zinc-400'}`}>
                    {brandCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subfiltros por categoría y ordenación */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-1">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[36px] text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 border-b-2 pb-1 ${
                      active
                        ? 'border-[#09090B] text-[#09090B]'
                        : 'border-transparent text-zinc-500 hover:text-[#09090B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-zinc-500"
                strokeWidth={1.75}
              />
              <label htmlFor="sort-select" className="sr-only">
                Ordenar catálogo
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-medium text-[#09090B] py-1.5 pr-1 focus:outline-none cursor-pointer"
              >
                <option value="featured">Orden: Destacados</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
              </select>
            </div>
          </div>
        </section>

        {/* Rejilla de prendas */}
        <section
          aria-label="Listado de prendas"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
        >
          {filteredGarments.length === 0 ? (
            <div className="border border-zinc-200 rounded-2xl bg-white py-16 px-6 text-center space-y-3">
              <p className="font-editorial text-2xl text-[#09090B]">
                No se encontraron prendas con esos filtros
              </p>
              <p className="text-sm text-zinc-500 max-w-md mx-auto">
                Prueba con otra búsqueda o restablece los filtros para ver todo
                el catálogo de las siete marcas.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[44px] px-5 rounded-lg bg-[#09090B] text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
                >
                  Mostrar todas las prendas
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
              {filteredGarments.map((garment) => (
                <GarmentCard
                  key={garment.id}
                  garment={garment}
                  isSaved={savedIds.includes(garment.id)}
                  onToggleSave={toggleSave}
                  onSelect={setActiveGarment}
                />
              ))}
            </div>
          )}
        </section>

        {/* Directorio de casas oficiales */}
        <section
          id="marcas"
          aria-labelledby="brands-heading"
          className="border-t border-zinc-200 bg-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
                  Casas oficiales
                </p>
                <h2
                  id="brands-heading"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-[#09090B] mt-1"
                >
                  Firmas incluidas en el archivo
                </h2>
              </div>
              <p className="text-xs text-zinc-500">
                Cada prenda enlaza con el sitio web oficial de su firma.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-zinc-200">
              {BRANDS.map((brand) => {
                const meta = BRAND_METADATA[brand];
                const count = GARMENTS.filter((g) => g.brand === brand).length;
                return (
                  <div
                    key={brand}
                    className="border-r border-b border-zinc-200 p-4 flex flex-col justify-between gap-4 bg-[#FAFAFA]/40 hover:bg-zinc-50 transition-colors"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBrand(brand);
                          setSelectedCategory('Todas');
                          document
                            .getElementById('catalogo')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="font-editorial text-xl font-semibold text-[#09090B] hover:underline text-left"
                      >
                        {brand}
                      </button>
                      <p className="text-xs text-zinc-500 mt-1">
                        {meta.city} · {meta.founded}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-100">
                      <span className="text-zinc-500 tabular-nums">
                        {count} {count === 1 ? 'pieza' : 'piezas'}
                      </span>
                      <a
                        href={meta.officialHome}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Sitio oficial de ${brand}`}
                        className="inline-flex items-center gap-1 text-[#09090B] font-medium hover:underline"
                      >
                        <span>Web</span>
                        <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p className="font-editorial text-base text-[#09090B]">
            VisitWear
          </p>
          <p>
            Dior · Hermès · Versace · Gucci · Balenciaga · Prada · Nike
          </p>
        </div>
      </footer>

      {/* Modal detalle de prenda con carrusel, medidas, materiales y botón Comprar */}
      {activeGarment && (
        <GarmentDetailModal
          garment={activeGarment}
          isSaved={savedIds.includes(activeGarment.id)}
          onToggleSave={toggleSave}
          onClose={() => setActiveGarment(null)}
        />
      )}

      {/* Cajón lateral de prendas guardadas */}
      <SavedDrawer
        isOpen={savedDrawerOpen}
        savedGarments={savedGarments}
        onClose={() => setSavedDrawerOpen(false)}
        onSelectGarment={setActiveGarment}
        onRemoveSaved={(id) =>
          setSavedIds((prev) => prev.filter((item) => item !== id))
        }
      />

      <OfflineIndicator />
    </div>
  );
}
