import React, { useEffect } from 'react';
import { ExternalLink, Trash2, X } from 'lucide-react';
import { formatEur, type Garment } from '../data/garments';
import { GarmentVisual } from './GarmentVisual';

interface SavedDrawerProps {
  isOpen: boolean;
  savedGarments: Garment[];
  onClose: () => void;
  onSelectGarment: (garment: Garment) => void;
  onRemoveSaved: (id: string) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  isOpen,
  savedGarments,
  onClose,
  onSelectGarment,
  onRemoveSaved,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Prendas guardadas"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col">
        <header className="h-14 px-5 flex items-center justify-between border-b border-zinc-200 shrink-0">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-[#09090B]">
              Prendas guardadas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guardados"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-600 hover:text-[#09090B] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          {savedGarments.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <p className="font-editorial text-2xl text-[#09090B]">
                Tu selección está vacía
              </p>
              <p className="text-sm text-zinc-500 mt-2 max-w-xs">
                Toca el icono de marcador en cualquier prenda del catálogo para
                comparar medidas, materiales o comprarla más tarde.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {savedGarments.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectGarment(item);
                    }}
                    className="w-20 aspect-[3/4] rounded-lg overflow-hidden bg-zinc-100 shrink-0"
                  >
                    <GarmentVisual garment={item} viewType="studio" />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                        {item.brand}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectGarment(item);
                        }}
                        className="text-sm font-medium text-[#09090B] text-left hover:underline line-clamp-2 mt-0.5"
                      >
                        {item.name}
                      </button>
                      <p className="text-sm font-semibold text-[#09090B] tabular-nums mt-1">
                        {formatEur(item.priceEur)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <a
                        href={item.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#09090B] underline underline-offset-4 hover:text-zinc-600"
                      >
                        <span>Comprar</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemoveSaved(item.id)}
                        aria-label={`Quitar ${item.name}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-end text-zinc-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
