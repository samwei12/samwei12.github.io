# samwei12.github.io

`samwei12/samwei12.github.io` 的个人博客源码仓库，基于 Hexo 与 NexT（`8.24.1`）主题构建，线上站点为 `https://blog.samwei12.cn`。

## 分支与目录

- `hexo`：源码分支（文章、配置与工作流），推送后由 `.github/workflows/hexo.yml`（Node.js 24）自动构建并部署至 GitHub Pages。
- `main`：`_config.yml` 保留的手动部署目标分支。
- `source/_posts/`：正式文章；`source/_drafts/`：草稿；`source/images/`：静态图片资源。
- `_config.yml`：Hexo 主配置；`_config.next.yml`：NexT 主题配置。

## 本地开发与构建

```bash
npm ci
npm run clean && npm run build
npm run server
```

访问统计由 Cloudflare Web Analytics 在边缘自动注入。项目结构与开发约定详见 [CLAUDE.md](CLAUDE.md)。
