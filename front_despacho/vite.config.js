import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const host = (env.VITE_API_HOST || '127.0.0.1').trim().replace(/^https?:\/\//i, '').split('/')[0].split(':')[0]
  
  const ventasTarget = `http://${host}:8080`
  const despachosTarget = `http://${host}:8081` // <--- Agregamos el target de despachos

  return {
    plugins: [react()],
    server: {
      proxy: {
        // Proxy para Ventas
        '/api/ventas': {
          target: ventasTarget,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api\/ventas/, '')
        },
        // Proxy para Despachos
        '/api/despachos': {
          target: despachosTarget,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api\/despachos/, '')
        }
      }
    }
  }
})
