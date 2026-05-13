import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Configuramos el proxy para que las llamadas a /api 
      // se redirijan a tu propia instancia de AWS EC2
      '/api': {
        target: 'http:98.84.113.186:8080', // Cambia esto por la URL de tu backend
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})