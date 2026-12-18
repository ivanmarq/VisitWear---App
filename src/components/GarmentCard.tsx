import React from 'react';
import { Bookmark } from 'lucide-react';
import { formatEur, type Garment } from '../data/garments';
import { GarmentVisual } from './GarmentVisual';

interface GarmentCardProps {
  garment: Garment;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (garment: Garment) => void;
}

export const GarmentCard: React.FC<GarmentCardProps> = ({
  garment,
  isSaved,
  onToggleSave,
  onSelect,
}) => {
  return (
    <article className="group relative flex flex-col">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(garment)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(garment);
          }
        }}
        aria-label={`Ver detalles de ${garment.name} de ${garment.brand}, ${formatEur(garment.priceEur)}`}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09090B]"
      >
        {/* Contenedor de fotografía 3:4 */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-zinc-100 transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
          <GarmentVisual
            garment={garment}
            viewType="studio"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />

          {/* Botón guardar discreto */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(garment.id);
            }}
            aria-label={
              isSaved
                ? `Quitar ${garment.name} de guardados`
                : `Guardar ${garment.name}`
            }
            aria-pressed={isSaved}
            className="absolute top-2 right-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/85 backdrop-blur-sm text-[#09090B] transition-transform duration-150 active:scale-95 hover:bg-white shadow-sm"
          >
            <Bookmark
              className="w-4 h-4"
              strokeWidth={1.75}
              fill={isSaved ? '#09090B' : 'none'}
            />
          </button>
        </div>

        {/* Debajo de la foto: Marca, Nombre de la prenda y Precio */}
        <div className="pt-3 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-zinc-500">
            <span className="font-medium text-zinc-700 truncate">
              {garment.brand}
            </span>
            <span className="shrink-0 text-zinc-400">{garment.category}</span>
          </div>

          <h3 className="text-[15px] leading-snug font-medium text-[#09090B] line-clamp-2 group-hover:underline decoration-zinc-300 underline-offset-4">
            {garment.name}
          </h3>

          <p className="text-[15px] font-semibold text-[#09090B] tabular-nums pt-0.5">
            {formatEur(garment.priceEur)}
          </p>
        </div>
      </div>
    </article>
  );
};
