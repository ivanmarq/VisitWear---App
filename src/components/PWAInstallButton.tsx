import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="Instalar VisitWear en el dispositivo"
        className="min-h-[40px] px-3 rounded-lg bg-[#09090B] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Instalar</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Cómo instalar VisitWear en iPhone o iPad"
          className="min-h-[40px] px-3 rounded-lg border border-zinc-300 bg-white text-[#09090B] text-xs font-medium inline-flex items-center gap-1.5 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Instalar</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Instalar VisitWear en iOS"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
          >
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    Aplicación web progresiva
                  </p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#09090B] mt-0.5">
                    Instalar VisitWear en iOS
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar instrucciones"
                  className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center text-zinc-500 hover:text-[#09090B]"
                >
                  <X className="w-5 h-5" strokeWidth={1.75} />
                </button>
              </div>

              <ol className="space-y-3 text-sm text-zinc-700 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-zinc-400 pt-0.5">
                    01.
                  </span>
                  <span>
                    Pulsa el botón{' '}
                    <strong className="inline-flex items-center gap-1 font-medium text-[#09090B]">
                      Compartir <Share className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </strong>{' '}
                    en la barra de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-zinc-400 pt-0.5">
                    02.
                  </span>
                  <span>
                    Desliza hacia abajo y selecciona{' '}
                    <strong className="font-medium text-[#09090B]">
                      Añadir a pantalla de inicio
                    </strong>
                    .
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-[#09090B] text-white text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
