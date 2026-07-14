import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.busreservas.app',
  appName: 'Bus Reservas',
  webDir: 'www',
  server: {
    androidScheme: 'https',
  },
};

export default config;
