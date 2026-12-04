# Obsidian 博客模板

一个可直接通过压缩包交接的空白博客，基于 Quartz 4、Obsidian 和 GitHub Pages。笔记目录仅保留一个初始首页，没有预设作者、个人仓库或个人站点地址。

首次使用请按 [GUIDE.md](GUIDE.md) 操作：解压项目，创建自己的 GitHub 仓库，首次推送并开启 Pages，然后在 Obsidian 中打开 `content/` 写作。

- 保留 Git、Excalidraw 和 Notebook Navigator 三个 Obsidian 插件及原有快捷键。
- **Ctrl+Shift+A** 执行 Git 插件的 **Commit-and-sync**，提交并同步整个项目；首次关联仓库和登录 GitHub 需要先完成。
- GitHub Actions 自动使用当前仓库和 Pages 地址，无需到多个文件里替换原作者链接。
- 站点名称等可选设置集中在 `site.config.ts`。
- `.obsidian` 仍按原来的 `.gitignore` 忽略；插件随压缩包交付，不随 Git 同步。请保存好原始压缩包。

```text
content/            Obsidian 仓库、笔记与图片
  .obsidian/        随压缩包保留的插件和快捷键
  index.md          网站首页
site.config.ts      站点名称与可选地址设置
quartz.config.ts    Quartz 功能、配色与语言
quartz.layout.ts    页面布局
quartz/             Quartz 主题、组件与插件
.github/workflows/  GitHub Pages 自动部署
```

本地只需要 Git 和 Obsidian。首次推送后，GitHub 工作流负责安装依赖、构建网站和部署到 Pages；日常写作保存后按 Ctrl+Shift+A，等待 Actions 部署完成即可。

本项目基于 [Quartz](https://github.com/jackyzha0/quartz)，保留其 MIT 许可证和上游归属信息。
