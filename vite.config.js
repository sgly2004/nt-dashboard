import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/nantong-dashboard/', // 设置公共基础路径为指定的路由
  server: {
    port: 3000
  },
  build: {
    outDir: 'dist'
  }
})
