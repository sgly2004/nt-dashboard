import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 必须与部署时的 nginx location 保持一致，否则静态资源 404。
// 现网旧大屏用的是 /nantong-dashboard/；本项目改为 /nt-dashboard/。
export default defineConfig({
  plugins: [vue()],
  base: '/nt-dashboard/',
  server: {
    port: 3000
  },
  build: {
    outDir: 'dist'
  }
})
