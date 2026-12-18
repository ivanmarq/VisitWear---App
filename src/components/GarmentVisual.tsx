import React, { useState } from 'react';
import type { Garment, SizeMeasurements, SizeKey } from '../data/garments';

interface GarmentVisualProps {
  garment: Garment;
  viewType?: 'studio' | 'fabric' | 'construction' | 'blueprint';
  objectPosition?: string;
  zoomScale?: number;
  selectedSize?: SizeKey;
  className?: string;
}

function GarmentSilhouetteSvg({
  garment,
  detailMode = false,
}: {
  garment: Garment;
  detailMode?: boolean;
}) {
  const { primary, secondary, accent } = garment.palette;
  const type = garment.silhouette;

  return (
    <svg
      viewBox="0 0 360 480"
      className="w-full h-full select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${garment.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
        <radialGradient id={`shadow-${garment.id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,0,0,0.14)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <pattern
          id={`weave-${garment.id}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 4 L4 0 L8 4 L4 8 Z"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>

      {/* Studio floor shadow */}
      <ellipse
        cx="180"
        cy="432"
        rx="105"
        ry="14"
        fill={`url(#shadow-${garment.id})`}
      />

      <g
        transform={
          detailMode ? 'translate(-65, -35) scale(1.38)' : 'translate(0, 0)'
        }
      >
        {(type === 'blazer' || type === 'coat' || type === 'trench') && (
          <g>
            {/* Sleeves */}
            <path
              d={
                type === 'coat' || type === 'trench'
                  ? 'M116 96 L72 128 L52 308 L84 314 L106 168 Z'
                  : 'M116 96 L74 126 L58 295 L90 301 L108 164 Z'
              }
              fill={secondary}
            />
            <path
              d={
                type === 'coat' || type === 'trench'
                  ? 'M244 96 L288 128 L308 308 L276 314 L254 168 Z'
                  : 'M244 96 L286 126 L302 295 L270 301 L252 164 Z'
              }
              fill={secondary}
            />
            {/* Body */}
            <path
              d={
                type === 'coat' || type === 'trench'
                  ? 'M116 96 L152 78 L208 78 L244 96 L262 396 L98 396 Z'
                  : 'M116 96 L154 80 L206 80 L244 96 L254 344 L184 344 L180 330 L176 344 L106 344 Z'
              }
              fill={`url(#grad-${garment.id})`}
            />
            <path
              d={
                type === 'coat' || type === 'trench'
                  ? 'M116 96 L152 78 L208 78 L244 96 L262 396 L98 396 Z'
                  : 'M116 96 L154 80 L206 80 L244 96 L254 344 L106 344 Z'
              }
              fill={`url(#weave-${garment.id})`}
            />
            {/* Inner V Collar */}
            <path d="M154 80 L180 185 L206 80 Z" fill="#101012" opacity="0.4" />
            {/* Lapels */}
            <path
              d="M154 80 L132 130 L148 144 L138 158 L180 198 L164 82 Z"
              fill={primary}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <path
              d="M206 80 L228 130 L212 144 L222 158 L180 198 L196 82 Z"
              fill={primary}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            {/* Pockets & Center Seam */}
            <line
              x1="180"
              y1="198"
              x2="180"
              y2={type === 'coat' || type === 'trench' ? 396 : 332}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <rect
              x="120"
              y="246"
              width="38"
              height="10"
              rx="1"
              fill={secondary}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.8"
            />
            <rect
              x="202"
              y="246"
              width="38"
              height="10"
              rx="1"
              fill={secondary}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="0.8"
            />
            {/* Button */}
            <circle cx="180" cy="212" r="4.5" fill={accent} />
            {type !== 'blazer' && (
              <circle cx="180" cy="252" r="4.5" fill={accent} />
            )}
          </g>
        )}

        {(type === 'overshirt' || type === 'shell') && (
          <g>
            {/* Hood for technical shell */}
            {type === 'shell' && (
              <path
                d="M140 88 C140 44, 220 44, 220 88 L206 106 L154 106 Z"
                fill={secondary}
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
            )}
            {/* Sleeves */}
            <path
              d="M108 102 L66 132 L52 312 L86 318 L104 176 Z"
              fill={secondary}
            />
            <path
              d="M252 102 L294 132 L308 312 L274 318 L256 176 Z"
              fill={secondary}
            />
            {/* Body */}
            <path
              d="M108 102 L152 84 L208 84 L252 102 L256 352 L104 352 Z"
              fill={`url(#grad-${garment.id})`}
            />
            <path
              d="M108 102 L152 84 L208 84 L252 102 L256 352 L104 352 Z"
              fill={`url(#weave-${garment.id})`}
            />
            {/* Collar */}
            <path
              d="M148 84 L180 118 L212 84 L202 68 L158 68 Z"
              fill={primary}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
            />
            {/* Center zipper or placket */}
            <line
              x1="180"
              y1="108"
              x2="180"
              y2="352"
              stroke={accent}
              strokeWidth={type === 'shell' ? 2.5 : 1.5}
              strokeDasharray={type === 'shell' ? 'none' : '3 2'}
            />
            {/* Chest pockets */}
            <rect
              x="122"
              y="152"
              width="42"
              height="48"
              rx="2"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
            />
            <rect
              x="196"
              y="152"
              width="42"
              height="48"
              rx="2"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.2"
            />
            {type === 'shell' && (
              <>
                <line
                  x1="118"
                  y1="242"
                  x2="146"
                  y2="294"
                  stroke={accent}
                  strokeWidth="2.5"
                />
                <line
                  x1="242"
                  y1="242"
                  x2="214"
                  y2="294"
                  stroke={accent}
                  strokeWidth="2.5"
                />
              </>
            )}
          </g>
        )}

        {type === 'shirt' && (
          <g>
            {/* Sleeves */}
            <path
              d="M114 98 L72 128 L56 306 L86 312 L106 168 Z"
              fill={secondary}
            />
            <path
              d="M246 98 L288 128 L304 306 L274 312 L254 168 Z"
              fill={secondary}
            />
            {/* Shirt body */}
            <path
              d="M114 98 L154 80 L206 80 L246 98 L250 356 C210 368 150 368 110 356 Z"
              fill={`url(#grad-${garment.id})`}
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="1"
            />
            {/* Crisp Collar */}
            <path
              d="M154 80 L180 112 L144 114 Z"
              fill={primary}
              stroke="rgba(0,0,0,0.14)"
              strokeWidth="1"
            />
            <path
              d="M206 80 L180 112 L216 114 Z"
              fill={primary}
              stroke="rgba(0,0,0,0.14)"
              strokeWidth="1"
            />
            {/* Placket & Buttons */}
            <rect
              x="175"
              y="110"
              width="10"
              height="252"
              fill="rgba(0,0,0,0.04)"
            />
            {[126, 166, 206, 246, 286, 326].map((y) => (
              <circle
                key={y}
                cx="180"
                cy={y}
                r="2.4"
                fill={accent}
                opacity="0.85"
              />
            ))}
            {/* Pocket & Prada triangle motif if light shirt */}
            <path
              d="M202 152 H238 V194 L220 202 L202 194 Z"
              fill="none"
              stroke="rgba(0,0,0,0.14)"
              strokeWidth="1"
            />
            <polygon points="215,166 225,166 220,175" fill={accent} />
          </g>
        )}

        {type === 'hoodie' && (
          <g>
            {/* Hood */}
            <path
              d="M134 94 C134 46, 226 46, 226 94 L208 118 L152 118 Z"
              fill={secondary}
            />
            {/* Sleeves */}
            <path
              d="M104 102 L60 138 L52 316 L88 320 L106 184 Z"
              fill={secondary}
            />
            <path
              d="M256 102 L300 138 L308 316 L272 320 L254 184 Z"
              fill={secondary}
            />
            {/* Body */}
            <path
              d="M104 102 L152 92 L208 92 L256 102 L258 358 L102 358 Z"
              fill={`url(#grad-${garment.id})`}
            />
            {/* Chevron lines */}
            <path
              d="M105 182 L180 226 L255 182"
              fill="none"
              stroke={secondary}
              strokeWidth="2.5"
              opacity="0.7"
            />
            {/* Center zip */}
            <line
              x1="180"
              y1="114"
              x2="180"
              y2="358"
              stroke={accent}
              strokeWidth="2"
            />
            {/* Kangaroo pocket */}
            <path
              d="M130 264 H230 L240 332 H120 Z"
              fill="rgba(0,0,0,0.08)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
            />
            {/* Ribbed hem */}
            <rect
              x="102"
              y="344"
              width="156"
              height="16"
              fill={secondary}
              opacity="0.8"
            />
          </g>
        )}

        {type === 'knit' && (
          <g>
            {/* Turtleneck collar */}
            <rect
              x="154"
              y="56"
              width="52"
              height="36"
              rx="4"
              fill={secondary}
            />
            <line
              x1="154"
              y1="72"
              x2="206"
              y2="72"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            {/* Sleeves */}
            <path
              d="M118 96 L72 130 L60 310 L92 314 L110 170 Z"
              fill={secondary}
            />
            <path
              d="M242 96 L288 130 L300 310 L268 314 L250 170 Z"
              fill={secondary}
            />
            {/* Body */}
            <path
              d="M118 96 L154 84 L206 84 L242 96 L246 356 L114 356 Z"
              fill={`url(#grad-${garment.id})`}
            />
            <path
              d="M118 96 L154 84 L206 84 L242 96 L246 356 L114 356 Z"
              fill={`url(#weave-${garment.id})`}
            />
            {/* Ribbed cuffs & hem */}
            <rect x="114" y="340" width="132" height="16" fill={secondary} />
          </g>
        )}

        {type === 'trousers' && (
          <g>
            {/* Waistband */}
            <rect x="118" y="68" width="124" height="24" fill={secondary} />
            <rect x="122" y="72" width="22" height="7" rx="3.5" fill={accent} />
            {/* Left & Right Legs */}
            <path
              d="M118 92 L180 92 L176 190 L162 414 L110 414 L112 190 Z"
              fill={`url(#grad-${garment.id})`}
            />
            <path
              d="M180 92 L242 92 L248 190 L250 414 L198 414 L184 190 Z"
              fill={`url(#grad-${garment.id})`}
            />
            {/* Tailored front creases */}
            <line
              x1="142"
              y1="96"
              x2="136"
              y2="410"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.2"
            />
            <line
              x1="218"
              y1="96"
              x2="224"
              y2="410"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.2"
            />
            {/* Turn-up cuffs */}
            <rect x="110" y="402" width="52" height="12" fill={secondary} />
            <rect x="198" y="402" width="52" height="12" fill={secondary} />
          </g>
        )}
      </g>
    </svg>
  );
}

function TechnicalBlueprintSvg({
  garment,
  measurements,
}: {
  garment: Garment;
  measurements: SizeMeasurements;
}) {
  const isTrousers = garment.silhouette === 'trousers';

  return (
    <div className="relative w-full h-full bg-[#F5F5F4] flex flex-col justify-between p-5 select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 border-b border-zinc-200 pb-2">
        <span>PATRONAJE · {garment.referenceCode}</span>
        <span>{measurements.euEquivalent}</span>
      </div>

      <svg
        viewBox="0 0 360 360"
        className="w-full flex-1 max-h-[72%] mx-auto"
        aria-label={`Plano de medidas para ${garment.name}`}
      >
        {/* Subtle technical grid */}
        <defs>
          <pattern
            id={`grid-${garment.id}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#E4E4E7"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="360" height="360" fill={`url(#grid-${garment.id})`} />

        {isTrousers ? (
          <g stroke="#18181B" strokeWidth="1.4" fill="rgba(255,255,255,0.75)">
            <rect x="122" y="52" width="116" height="20" />
            <path d="M122 72 L180 72 L176 146 L166 312 L116 312 L118 146 Z" />
            <path d="M180 72 L238 72 L242 146 L244 312 L194 312 L184 146 Z" />
            {/* Dimension lines */}
            <g stroke="#8C6D46" strokeWidth="1.2" strokeDasharray="3 2">
              <line x1="122" y1="36" x2="238" y2="36" />
              <line x1="112" y1="138" x2="248" y2="138" />
              <line x1="274" y1="52" x2="274" y2="312" />
              <line x1="180" y1="146" x2="180" y2="312" />
            </g>
          </g>
        ) : (
          <g stroke="#18181B" strokeWidth="1.4" fill="rgba(255,255,255,0.75)">
            <path d="M114 78 L152 60 L208 60 L246 78 L286 108 L298 256 L268 262 L248 140 L248 296 L112 296 L112 140 L92 262 L62 256 L74 108 Z" />
            <path d="M152 60 L180 110 L208 60" fill="none" />
            <line x1="180" y1="110" x2="180" y2="296" strokeDasharray="4 3" />
            {/* Dimension lines */}
            <g stroke="#8C6D46" strokeWidth="1.2" strokeDasharray="3 2">
              <line x1="114" y1="44" x2="246" y2="44" />
              <line x1="112" y1="142" x2="248" y2="142" />
              <line x1="316" y1="60" x2="316" y2="296" />
              <line x1="74" y1="108" x2="62" y2="256" />
            </g>
          </g>
        )}
      </svg>

      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-200 text-[11px] font-mono tabular-nums">
        <div className="flex justify-between">
          <span className="text-zinc-500">{isTrousers ? 'Cintura' : 'Hombros'}</span>
          <span className="font-medium text-zinc-900">
            {isTrousers ? measurements.chestOrWaist : measurements.shoulderOrHip}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">{isTrousers ? 'Cadera' : 'Pecho'}</span>
          <span className="font-medium text-zinc-900">
            {isTrousers ? measurements.shoulderOrHip : measurements.chestOrWaist}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Largo total</span>
          <span className="font-medium text-zinc-900">{measurements.length}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">{isTrousers ? 'Entrepierna' : 'Manga'}</span>
          <span className="font-medium text-zinc-900">
            {measurements.sleeveOrInseam}
          </span>
        </div>
      </div>
    </div>
  );
}

export const GarmentVisual: React.FC<GarmentVisualProps> = ({
  garment,
  viewType = 'studio',
  objectPosition = '50% 50%',
  zoomScale = 1,
  selectedSize = 'M',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (viewType === 'blueprint') {
    return (
      <div className={`w-full h-full overflow-hidden ${className}`}>
        <TechnicalBlueprintSvg
          garment={garment}
          measurements={garment.measurements[selectedSize]}
        />
      </div>
    );
  }

  const hasPhoto = Boolean(garment.primaryImage) && !imgError;

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      style={{ backgroundColor: garment.palette.studioBg }}
    >
      {hasPhoto ? (
        <img
          src={garment.primaryImage}
          alt={`${garment.brand} — ${garment.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out"
          style={{
            objectPosition,
            transform: `scale(${zoomScale})`,
            transformOrigin: objectPosition,
          }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center p-4">
          <GarmentSilhouetteSvg
            garment={garment}
            detailMode={viewType === 'construction'}
          />
        </div>
      )}

      {/* Fabric macro textile grid overlay for 'fabric' slide */}
      {viewType === 'fabric' && (
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent text-white pointer-events-none">
          <p className="text-[11px] uppercase tracking-[0.14em] text-white/75">
            Composición principal
          </p>
          <p className="text-sm font-medium mt-0.5">
            {garment.materials[0]?.composition}
          </p>
          <p className="text-xs text-white/80 mt-0.5">
            {garment.materials[0]?.detail}
          </p>
        </div>
      )}
    </div>
  );
};
