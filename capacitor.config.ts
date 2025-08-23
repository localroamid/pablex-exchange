import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pablex.exchange',
  appName: 'Pablex Exchange',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https',
    url: 'https://1d69d0e7-4b5f-4c41-a529-3622ce38c16c-00-1cb24m7n1ud0c.janeway.replit.dev',
    cleartext: true,
    allowNavigation: ['*']
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      backgroundColor: "#1e1e1e",
      showSpinner: true,
      androidSpinnerStyle: "large",
      spinnerColor: "#999999"
    },
    StatusBar: {
      style: 'dark'
    }
  }
};

export default config;
