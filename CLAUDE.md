# Hexo 博客项目指南

这是一个基于 Hexo 和 NexT 主题的个人博客项目，`package.json` 声明 Hexo `^7.3.0`、NexT `8.24.1`（精确锁定），并使用 `package-lock.json` 锁定依赖树。

## 分支与发布

源码位于 `hexo` 分支。推送 `hexo` 分支后，由 `.github/workflows/hexo.yml`（GitHub Actions，Node.js 24，`npm ci && npm run build`）自动构建并部署到 GitHub Pages；`_config.yml` 另保留指向 `main` 分支的手动部署配置。

## 项目结构

- **主配置文件**: `_config.yml` (Hexo 主配置)
- **主题配置文件**: `_config.next.yml` (NexT 主题配置)
- **文章源码**: `source/_posts/` (按分类组织)
- **草稿**: `source/_drafts/`
- **静态文件**: `source/images/`
- **生成的网站**: `public/`

## 常用命令

### 基础操作
- **安装锁定依赖**: `npm ci`
- **本地预览**: `npm run server` 或 `hexo server`
- **清理缓存**: `npm run clean` 或 `hexo clean`
- **生成静态文件**: `npm run build` 或 `hexo generate --prod`
- **手动部署到 GitHub**: `npm run deploy` 或 `hexo deploy`

### 内容管理
- **新建文章**: `hexo new post "文章标题"`
- **新建草稿**: `hexo new draft "草稿标题"`
- **发布草稿**: `hexo publish "草稿标题"`
- **新建页面**: `hexo new page "页面名"`

## 部署配置

线上通过 GitHub Actions 工作流（`.github/workflows/hexo.yml`，Node.js 24）部署至 GitHub Pages，`_config.yml` 另保留手动 Git 部署配置：
- 仓库: `git@github.com:samwei12/samwei12.github.io.git`
- 源码与 CI 触发分支: `hexo`
- 手动部署目标分支: `main`
- 网站地址: `https://blog.samwei12.cn`

## 主题特性

`_config.next.yml` 配置了 NexT（`8.24.1`）的 Gemini 方案：
- 深色模式支持
- 本地搜索功能（`hexo-generator-searchdb`）
- 文章字数统计和阅读时间（`hexo-word-counter`）
- 相关文章推荐（`hexo-related-posts`）
- 阅读进度条与 PJAX 局部刷新
- 原生图片懒加载（`_config.yml` 中 `marked.lazyload: true`），关闭入场动画（`motion.enable: false`）以优化首屏渲染
- 访问统计统一由 Cloudflare Web Analytics 在边缘自动注入（`samwei12.cn`），已停用 Disqus、LeanCloud、不蒜子、Google Analytics（UA）与百度统计

## 文章分类

项目按以下分类组织文章：
- **Assembly**: 汇编相关
- **Objective-C**: iOS 开发
- **Python**: Python 编程
- **Reading**: 读书笔记
- **Ruby**: Ruby 和 Cocoapods
- **Server**: 服务端技术
- **Thinking**: 思考随笔
- **Utilities**: 工具和效率

## 插件和依赖

`package.json` 声明的主要插件：
- `hexo-deployer-git`: Git 部署
- `hexo-generator-*`: 各种生成器（归档、分类、RSS、首页、本地搜索、站点地图、标签）
- `hexo-renderer-*`: 渲染器（EJS、Marked、Stylus）
- `hexo-theme-next`: NexT 主题（锁定 `8.24.1`）
- `hexo-word-counter`: 字数统计
- `hexo-related-posts`: 相关文章推荐

## 开发工作流

1. **安装依赖与本地预览**：
   ```bash
   npm ci
   hexo new post "文章标题"
   # 编辑 source/_posts/文章标题.md
   npm run server
   ```

2. **本地构建校验**：
   ```bash
   npm run clean && npm run build
   ```

3. **主题自定义**：修改 `_config.next.yml` 文件。

## 注意事项

- 文章使用 Markdown 格式，支持 GFM 语法
- 图片放在 `source/images/` 目录
- 修改配置后需要重启本地服务器
- 提交前建议先在本地预览并完成构建校验
- NexT 主题配置文件独立，升级主题时同步更新 `package-lock.json`

## SEO 优化

SEO 相关设置以 `_config.yml` 和 `_config.next.yml` 为准；仓库包含：
- 站点地图（`sitemap.xml`）和 RSS 订阅（`atom.xml`）
- Google 和百度站长验证
- 规范链接标签（`canonical`，HTTPS）
- Open Graph 协议

## 问题排查

- **构建失败**: 先运行 `npm run clean` 清理缓存，必要时重新执行 `npm ci`
- **主题样式异常**: 检查 `_config.next.yml` 配置
- **部署失败**: 检查 GitHub Actions 日志或本地 SSH 密钥与仓库权限
- **插件冲突**: 查看 `package-lock.json`、`node_modules` 和依赖版本
