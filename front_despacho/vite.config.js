import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const host = (env.VITE_API_HOST || '127.0.0.1').trim().replace(/^https?:\/\//i, '').split('/')[0].split(':')[0]
  const ventasTarget = `http://${host}:8080`

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: ventasTarget,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    }
  }
})
