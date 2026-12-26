import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Four pages: the portfolio (/), the game pages for Jugaad Truck vs Zombies (/jugaad/) and Sand Sort (/sandsort/), and the Pavanputra launch sign-up (/pavanputra/)
      input: {
        main: 'index.html',
        jugaad: 'jugaad/index.html',
        sandsort: 'sandsort/index.html',
        pavanputra: 'pavanputra/index.html',
      },
    },
  },
});
