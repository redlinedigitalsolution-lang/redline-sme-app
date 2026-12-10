/**
 * Google AdMob Preparation Layer for Redline SME App (Android APK + Web Dev).
 *
 * During development and web preview:
 * - No live advertisements are served.
 * - Components render a clearly labeled AdMob test banner placeholder.
 *
 * When packaging for Android with Capacitor (`@capacitor-community/admob`):
 * 1. Install `@capacitor-community/admob` and run `npx cap sync android`.
 * 2. Replace `TEST_BANNER_AD_UNIT_ID` with Redline Digital Solution's live AdMob Unit ID.
 * 3. Set `isTesting: false` only for the final signed Play Store release build.
 */

export const ADMOB_CONFIG = {
  // Official Google AdMob test IDs — safe for development, never triggers policy violations.
  androidAppId: 'ca-app-pub-3940256099942544~3347511713',
  testBannerAdUnitId: 'ca-app-pub-3940256099942544/6300978111',
  isTesting: true,
  sdkTargetPackage: '@capacitor-community/admob',
} as const;

export interface AdMobRuntimeState {
  isNativeAndroid: boolean;
  isTesting: boolean;
  bannerReady: boolean;
}

export function isCapacitorAndroidRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    Capacitor?: { getPlatform?: () => string; isNativePlatform?: () => boolean };
  };
  return Boolean(
    win.Capacitor?.isNativePlatform?.() && win.Capacitor?.getPlatform?.() === 'android'
  );
}

export async function initializeAdMob(): Promise<AdMobRuntimeState> {
  const isNativeAndroid = isCapacitorAndroidRuntime();

  // In browser/PWA preview mode, return test placeholder state immediately.
  if (!isNativeAndroid) {
    return {
      isNativeAndroid: false,
      isTesting: true,
      bannerReady: true,
    };
  }

  // Native Android hook point for @capacitor-community/admob when installed in Android project.
  try {
    const win = window as unknown as {
      Capacitor?: { Plugins?: { AdMob?: { initialize?: (opts: Record<string, unknown>) => Promise<void> } } };
    };
    const adMobPlugin = win.Capacitor?.Plugins?.AdMob;
    if (adMobPlugin?.initialize) {
      await adMobPlugin.initialize({
        initializeForTesting: ADMOB_CONFIG.isTesting,
      });
    }
    return {
      isNativeAndroid: true,
      isTesting: ADMOB_CONFIG.isTesting,
      bannerReady: true,
    };
  } catch {
    return {
      isNativeAndroid,
      isTesting: true,
      bannerReady: false,
    };
  }
}
