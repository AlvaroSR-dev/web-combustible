import { defineConfig, devices } from '@playwright/test';

// Requiere el servidor en marcha (npm run build && npm start) y, para la prueba de envío real,
// el SMTP de pruebas: node tests/smtp-sink.mjs con SMTP_HOST=127.0.0.1 SMTP_PORT=2525 en el servidor.
const launchOptions = process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {};

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  fullyParallel: false,
  workers: 2,
  reporter: [['list']],
  use: { baseURL: process.env.BASE_URL || 'http://localhost:3000', launchOptions, trace: 'off' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 }, launchOptions } },
    { name: 'mobile', use: { ...devices['Pixel 7'], launchOptions } },
  ],
});
