import type { CapacitorConfig } from '@capacitor/cli';

// appId is a placeholder until Patrick decides on the final one. It cannot be changed
// once the app is published in a store.
const config: CapacitorConfig = {
  appId: 'com.hustleheights.game',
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
