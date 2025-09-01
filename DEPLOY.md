# 游戏部署指南

## 1. 前端部署准备

1. 构建前端项目：

```bash
# 安装依赖
pnpm install

# 构建项目
pnpm build
```

构建完成后，`dist` 目录中包含了所有静态文件。

## 2. 后端部署准备

1. 安装 PM2 用于进程管理：

```bash
npm install -g pm2
```

2. 在服务器上创建项目目录：

```bash
mkdir -p /var/www/draw-guess-game
```

3. 将前端构建文件和后端代码上传到服务器：

```bash
# 本地执行
scp -r dist/* user@your-server:/var/www/draw-guess-game/dist/
scp -r server/* user@your-server:/var/www/draw-guess-game/server/
```

## 3. Nginx 配置

创建 Nginx 配置文件：`/etc/nginx/conf.d/draw-guess.conf`

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名

    # 前端静态文件
    location / {
        root /var/www/draw-guess-game/dist;
        try_files $uri $uri/ /index.html;
        expires 1h;
        add_header Cache-Control "public, no-transform";
    }

    # WebSocket 和 API 反向代理
    location /socket.io/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 4. 启动服务

1. 进入服务器后端目录：

```bash
cd /var/www/draw-guess-game/server
```

2. 安装依赖：

```bash
pnpm install
```

3. 使用 PM2 启动服务：

```bash
pm2 start index.js --name "draw-guess-game"
```

## 5. 重启 Nginx

```bash
sudo systemctl restart nginx
```

## 维护命令

- 查看服务状态：

```bash
pm2 status
```

- 查看日志：

```bash
pm2 logs draw-guess-game
```

- 重启服务：

```bash
pm2 restart draw-guess-game
```

## 注意事项

1. 确保服务器防火墙允许 80 端口（HTTP）访问。
2. 如果使用域名，记得配置 DNS 解析。
3. 建议配置 SSL 证书启用 HTTPS。
4. 定期备份服务器数据。

## 可选：配置 HTTPS

如果需要配置 HTTPS，可以使用 Let's Encrypt：

1. 安装 certbot：

```bash
sudo apt install certbot python3-certbot-nginx
```

2. 获取证书：

```bash
sudo certbot --nginx -d your-domain.com
```

Certbot 会自动修改 Nginx 配置启用 HTTPS。

## 可选：开机自启动

确保 PM2 开机自启动：

```bash
pm2 startup
pm2 save
```

## 故障排查

1. 检查 Nginx 错误日志：

```bash
sudo tail -f /var/log/nginx/error.log
```

2. 检查应用日志：

```bash
pm2 logs draw-guess-game
```

3. 检查 Nginx 配置是否正确：

```bash
sudo nginx -t
```
