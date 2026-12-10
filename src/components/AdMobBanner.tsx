import React, { useEffect, useState } from 'react';
import { ADMOB_CONFIG, initializeAdMob, type AdMobRuntimeState } from '../services/admob';

interface AdMobBannerProps {
  visible: boolean;
  placementLabel?: string;
}

export const AdMobBanner: React.FC<AdMobBannerProps> = ({
  visible,
  placementLabel = 'Home & Guide Feed',
}) => {
  const [runtime, setRuntime] = useState<AdMobRuntimeState>({
    isNativeAndroid: false,
    isTesting: true,
    bannerReady: false,
  });

  useEffect(() => {
    let active = true;
    initializeAdMob().then((state) => {
      if (active) setRuntime(state);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Advertisement placeholder"
      className="w-full rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-100/80 dark:bg-neutral-900/70 px-4 py-3"
    >
      <div className="mx-auto flex max-w-[728px] flex-col items-center justify-center gap-1 text-center min-h-[50px]">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
          <span className="font-semibold text-neutral-700 dark:text-neutral-200">AdMob Test Banner</span>
          <span aria-hidden="true">·</span>
          <span>{runtime.isNativeAndroid ? 'Android SDK Ready' : 'Development Placeholder'}</span>
          <span aria-hidden="true">·</span>
          <span>{placementLabel}</span>
        </div>
        <p className="font-mono-tabular text-[11px] text-neutral-500 dark:text-neutral-400 truncate max-w-full">
          Unit ID: {ADMOB_CONFIG.testBannerAdUnitId}
        </p>
      </div>
    </aside>
  );
};
