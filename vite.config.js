import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 必须与部署时的 nginx location 保持一致，否则静态资源 404。
// 现网沿用旧南通大屏的对外路径 /nantong-dashboard/（URL 不变），base 与之一致。
export default defineConfig({
  plugins: [vue()],
  base: '/nantong-dashboard/',
  server: {
    port: 3000
  },
  build: {
    outDir: 'dist'
  }
})
