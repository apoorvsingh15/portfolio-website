import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Three pages: the portfolio (/) and the game pages for Jugaad Truck vs Zombies (/jugaad/) and Sand Sort (/sandsort/)
      input: {
        main: 'index.html',
        jugaad: 'jugaad/index.html',
        sandsort: 'sandsort/index.html',
      },
    },
  },
});
