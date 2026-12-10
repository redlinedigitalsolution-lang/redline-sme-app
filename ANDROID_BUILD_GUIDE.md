# Redline SME App — Android APK & Google AdMob Build Guide

This project is pre-configured with **Vite PWA**, **Capacitor (`capacitor.config.ts`)**, and an **AdMob SDK preparation layer (`src/services/admob.ts`)** so you can test immediately in a browser or Android Chrome and package a native Android APK / AAB for Google Play.

---

## 1. Build the Web Bundle

```bash
npm install
npm run build
```

This generates the production web assets inside `dist/`.

---

## 2. Package as an Android Project with Capacitor

Install Capacitor CLI and Android platform tools inside your local environment:

```bash
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npx cap add android
npx cap sync android
```

Open the generated `android/` project in Android Studio:

```bash
npx cap open android
```

From Android Studio, choose **Build → Build Bundle(s) / APK(s) → Build APK(s)** to generate a testable `.apk` file for Android phones.

---

## 3. Enable Live Google AdMob Banners (Production Only)

During development, the app uses `src/components/AdMobBanner.tsx` with Google's official test AdMob IDs and never displays real advertisements.

When you are ready to enable live AdMob ads in your Android APK:

1. Install the Capacitor AdMob plugin:
   ```bash
   npm install @capacitor-community/admob
   npx cap sync android
   ```
2. Add your production **AdMob App ID** to `android/app/src/main/AndroidManifest.xml`:
   ```xml
   <meta-data
       android:name="com.google.android.gms.ads.APPLICATION_ID"
       android:value="ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"/>
   ```
3. Update `src/services/admob.ts` and `capacitor.config.ts`:
   - Replace `ca-app-pub-3940256099942544~3347511713` with your real AdMob App ID.
   - Replace `ca-app-pub-3940256099942544/6300978111` with your real Banner Ad Unit ID.
   - Set `isTesting: false` only for your signed release build.
