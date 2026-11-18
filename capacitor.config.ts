import type { CapacitorConfig } from '@capacitor/cli';

// appId chosen by Patrick on 2026-11-18 (com.hustleheights.game was taken at Apple). It cannot be changed once the app is published.
const config: CapacitorConfig = {
  appId: 'de.sarpendigital.hustleheights',
  appName: 'Hustle Heights',
  webDir: 'dist',
  backgroundColor: '#0b0a12',
  ios: { contentInset: 'never', backgroundColor: '#0b0a12' },
  android: { backgroundColor: '#0b0a12' },
  plugins: {
    SplashScreen: { launchShowDuration: 0, backgroundColor: '#0b0a12' },
    // light icons on the dark game; index.html has viewport-fit=cover
    SystemBars: { style: 'DARK', initialViewportFitValueHint: 'cover' },
  },
};

export default config;
