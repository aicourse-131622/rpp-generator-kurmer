import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // The third parameter '' ensures we load ALL env vars, not just VITE_*
  const env = loadEnv(mode, '.', '');

  // Prioritize API_KEY, fallback to GEMINI_API_KEY
  const apiKey = env.API_KEY || env.GEMINI_API_KEY || '';

  // Log to build console to verify key presence (security: don't log the full key)
  console.log(`[Vite Build] Loading Environment. API_KEY present: ${!!apiKey}`);

  return {
    plugins: [react()],
    define: {
      // Polyfill process.env.API_KEY so it can be accessed in the client-side code
      'process.env.API_KEY': JSON.stringify(apiKey),
    },
    build: {
      outDir: 'dist',
    }
  };
});