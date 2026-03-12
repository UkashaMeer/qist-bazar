'use client';

import { useServiceWorker } from '@/app/hooks/usePWA';
import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function UpdatePrompt() {
  const { isUpdateAvailable, updateServiceWorker } = useServiceWorker();

  if (!isUpdateAvailable) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-in slide-in-from-right-4 fade-in duration-300">
      <div className="bg-primary text-white rounded-lg shadow-lg p-4 max-w-xs">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h3 className="font-semibold text-sm">Update Available</h3>
            <p className="text-xs text-white/80 mt-1">
              A new version is available. Update now for the latest features.
            </p>
          </div>
        </div>
        <div className="mt-3">
          <Button
            onClick={updateServiceWorker}
            variant="secondary"
            size="sm"
            className="w-full gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Update Now
          </Button>
        </div>
      </div>
    </div>
  );
}
