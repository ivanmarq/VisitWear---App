import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/usePWAInstall';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-lg bg-[#09090B] px-3.5 py-2 text-xs font-medium text-white shadow-lg border border-zinc-700"
    >
      <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={1.75} />
      <span>Modo sin conexión · Catálogo en caché</span>
    </div>
  );
};
