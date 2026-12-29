# Jinze · 槿泽的个人主页

基于 **[Vite+](https://viteplus.dev/)** + React + TypeScript 构建的纸感复古杂志风个人主页，包含作品拼贴展区、台灯明暗主题切换、好友链接、Special Thanks 爱好墙，以及内置交互小玩具「电子木鱼」（`/muyu`）。

## 常用命令（Vite+）

```bash
# 安装依赖
vp install

# 本地开发预览 (http://localhost:3000)
vp dev

# 格式、Lint 与类型检查
vp check

# 生产构建（输出到 dist/，自动生成 404.html 适配 GitHub Pages）
vp build
```

## 自定义内容

所有个人信息、作品展示、好友链接、爱好墙与电子木鱼心愿都集中在 [src/data/siteConfig.ts](./src/data/siteConfig.ts)：

- `profile`：昵称、简介、头像（`/img/jinze.jpg`）、联系方式与头像摇晃气泡文案
- `projects`：杂志拼贴作品列表，可使用内置等轴测线稿（`aoe4` / `muyu` / `christmas` / `mdtool` / `opensource`），也可传入 `customImage` 替换成自己的图片
- `friends`：好友链接列表
- `favorites`：底部 `Special Thanks` 爱好/致谢墙
- `muyuWishes`：电子木鱼预设心愿文案

## 部署

推送至 `master` 分支后，[.github/workflows/deploy.yml](./.github/workflows/deploy.yml) 会自动使用 `voidzero-dev/setup-vp` 执行 `vp check` 与 `vp build`，并发布 `dist/` 到 `gh-pages` 分支。
