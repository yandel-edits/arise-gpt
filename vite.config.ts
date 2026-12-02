import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // CAMBIA 'arise-gpt' por el nombre exacto de tu repositorio en GitHub
  base: '/arise-gpt/', 
})
