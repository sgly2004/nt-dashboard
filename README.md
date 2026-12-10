---

## 四、部署说明

- 构建：`npm install && npm run build` → `dist/`。
- `dist/` 为静态产物，直接由 nginx 托管，**不经由旧站应用**（与旧大屏同构），
  不占用旧站的容器与数据库资源。
- nginx location 见 `nginx.conf`。**最终路径待定**，先按 `/var/www/nt-dashboard/` 预留。
- 参考：旧大屏现网 `/etc/nginx/sites-available/<旧站配置文件>:62-68` 是 `alias` 写法，
  新增 location 必须放在 `location / {}` 之前。

## 五、参考材料