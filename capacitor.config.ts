import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'UngaSevai',
  webDir: 'dist',
  server: {
    //url: 'http://192.168.29.197:5173', // Dev server during development
    cleartext: true // Allow non-HTTPS in development
  }
};

export default config;
