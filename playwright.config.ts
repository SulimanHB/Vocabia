import { defineConfig, devices } from '@playwright/test';

// E2E sobre la demo estática: la API corre en el navegador, así que no hace falta base de datos.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://127.0.0.1:3001', trace: 'off', locale: 'es-ES' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run start:demo', url: 'http://127.0.0.1:3001', reuseExistingServer: !process.env.CI },
});
