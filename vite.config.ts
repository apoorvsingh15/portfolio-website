import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Two pages: the portfolio (/) and the Jugaad Truck vs Zombies game page (/jugaad/)
      input: {
        main: 'index.html',
        jugaad: 'jugaad/index.html',
      },
    },
  },
});
