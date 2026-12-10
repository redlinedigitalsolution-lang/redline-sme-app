// Capacitor configuration for wrapping the built Vite web bundle (`dist/`)
// into a native Android APK / AAB with Google Mobile Ads SDK support.
// Run `npx cap add android` and `npx cap sync android` when building the APK.

export interface CapacitorConfig {
  appId: string;
  appName: string;
  webDir: string;
  server?: {
    androidScheme?: string;
    cleartext?: boolean;
  };
  plugins?: {
    SplashScreen?: {
      launchShowDuration?: number;
      backgroundColor?: string;
      androidScaleType?: string;
      showSpinner?: boolean;
    };
    StatusBar?: {
      style?: string;
      backgroundColor?: string;
    };
    AdMob?: {
      appIdAndroid?: string;
      testingDevices?: string[];
      initializeForTesting?: boolean;
    };
  };
}

const config: CapacitorConfig = {
  appId: 'pg.com.redlinedigital.smeapp',
  appName: 'Redline SME App',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#D91E2A',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#D91E2A',
    },
    AdMob: {
      // Official Google AdMob Test App ID for Android development.
      // Replace with Redline Digital Solution's live AdMob App ID before Play Store release.
      appIdAndroid: 'ca-app-pub-3940256099942544~3347511713',
      initializeForTesting: true,
    },
  },
};

export default config;
