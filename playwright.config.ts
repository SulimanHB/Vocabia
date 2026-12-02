import { defineConfig, devices } from '@playwright/test';

// E2E sobre la demo estática: la API corre en el navegador, así que no hace falta base de datos.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  // Puerto propio: el 3001 es el de la API local y chocaría con `npm run dev`.
  use: { baseURL: 'http://127.0.0.1:4174', trace: 'off', locale: 'es-ES' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Compila antes de servir: sin esto se probaría el build anterior de frontend/dist.
  webServer: { command: 'npm run build:demo && npm exec -w frontend -- vite preview --host 127.0.0.1 --port 4174 --strictPort',
    url: 'http://127.0.0.1:4174', timeout: 120_000 },
});
