import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 lg:bottom-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-800 px-4 py-2.5 text-xs font-medium text-white shadow-lg border border-neutral-700"
    >
      <WifiOff className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
      <span>Offline Mode — Saved SME guides & directory remain available.</span>
    </div>
  );
};
