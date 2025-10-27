import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
    base: '/front/',  // Replace with your actual repo name
  plugins: [react()],
})
