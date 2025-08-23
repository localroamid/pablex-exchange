import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pablex.exchange',
  appName: 'Pablex Exchange',
  webDir: 'dist/public',
  server: {
    androidScheme: 'https',
    url: 'https://a24c21a6-cc5b-45e6-b3b6-ad8be9e13700-00-9lf33bh59n6q.global.replit.dev',
    cleartext: true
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
