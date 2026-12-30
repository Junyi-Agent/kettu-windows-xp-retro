# Windows XP Retro for Kettu

![Windows XP Retro Preview](./windows-xp-retro/assets/preview.png)

Windows XP Retro 是一个为 [Kettu](https://kettu.sh) 打造的经典 **Windows XP SP2** 桌面主题，包含 **Luna 蓝（浅色）** 与 **Royale Noir（深色）** 双模式。

A classic **Windows XP SP2** theme for **Kettu**, featuring **Luna Blue (Light)** and **Royale Noir (Dark)** modes, classic palettes, Win32-style controls, XP SP2 icons, and retro sounds.

---

## 特性 · Features

- **双模式与五套经典配色 / Dual Mode & 5 Classic Palettes**：Luna Blue（浅色）、Royale Noir（深色），保留 Luna Blue、Olive Green、Silver、Zune Dark、Classic 98 五种配色。
- **三种密度 / 3 Densities**：适配紧凑、标准、宽松三种界面密度。
- **234 枚 XP SP2 风格图标 / 234 XP SP2 Icons**：覆盖侧栏、工具栏、权限、搜索、状态、终端与导航图标，搭配经典提示音。
- **经典 Win32 / Luna 控件 / Authentic Controls**：
  - 标题栏与立体滚动条（支持多配色与两端步进箭头）
  - Win32 `GroupBox` 嵌字边框与 `SysTabControl32` 橙顶属性页签
  - 全应用 XP `ComboBox` / 数字组合框 / 原生 `<select>` 下拉框
  - XP SP2 绿点单选按钮（Radio Buttons）与下沉直角编辑框 / 搜索框
  - 3D LED 状态灯、只读状态对勾、IE6 奶黄信息栏与系统托盘气泡通知
  - 蓝色下划线超链接风格次级行内操作
- **深度重做页面 / Overhauled Views**：市场页（`SysListView32` 列表）、总览页（全景 / 待评审 / 已处理）、产物页（属性页签、立体新建瓷砖与直角缩略图框体）、电脑与远程访问入口、侧聊浮窗、任务栏右侧托盘凹槽与统一底色的聊天输入区。
- **可选体验 / Optional Enhancements**：纯色阅读区、可选 Bliss 壁纸、可选经典 XP 字体（自 `v1.8.0` 起默认关闭以提升可读性）。

---

## 安装方式 · Installation

### 1. Kettu Marketplace（推荐 / Recommended）
在 Kettu 的 Marketplace 中搜索 **`Windows XP Retro`**（`@junyi/windows-xp-retro`）即可一键安装。

Search for **`Windows XP Retro`** (`@junyi/windows-xp-retro`) in the Kettu Marketplace and click install.

### 2. GitHub Releases
从本仓库 [Releases](../../releases) 页面下载 `windows-xp-retro-v2.0.2.1.2.zip`，在 Kettu 主题设置中导入该压缩包。

Download `windows-xp-retro-v2.0.2.1.2.zip` from [Releases](../../releases) and import it in Kettu theme settings.

### 3. 手动安装（macOS）/ Manual Install (macOS)
将本仓库中的 `windows-xp-retro/` 目录复制到 Kettu 主题目录：

```bash
cp -r windows-xp-retro ~/Library/Application\ Support/Kettu/themes/windows-xp-retro
```

---

## 构建与发布 · Build

在仓库根目录使用 Node.js 20 或更高版本和 npm。

```sh
npm ci
npm run build
npm run check
```

- 在 `src/theme.css` 编辑基础样式，在 `src/kettu-0.2.1.css` 编辑新版控件。新增样式文件时按层叠顺序加入 `scripts/build.mjs` 的 `sources`。
- `npm run build` 合并源码，用 esbuild 仅压缩空白并移除普通注释，检查 UTF-8 大小和资源路径，再生成 `windows-xp-retro/theme.css` 和 `dist/windows-xp-retro-v2.0.2.1.2.zip`。Kettu 限制 CSS 为 524,288 字节。请保留嵌套选择器开头的 `&`，完整语法压缩可能让 Kettu 拒绝加载。
- `npm run check` 只读检查生成的 CSS 是否与源码一致。提交时带上生成的 CSS，保证 GitHub 子路径 `windows-xp-retro` 始终可直接导入。发布前用正式文件重启 Kettu 验证浅色和深色。
- `windows-xp-retro/` 只放 `theme.json`、`theme.css` 和 `assets/`。用这个目录做市场校验和发布，ZIP 以这三项为根，不含项目源码。版本号来自 `theme.json`。

显示版本 `2.0.2.1.2` 表示主题第 2 代、Kettu 0.2.1、第 2 次适配。清单只接受三段数字，写为 `2.201.2`，不加后缀。适配 0.1.x 时沿用旧的末段编号（例如 0.1.111 对应 `2.111.1`）。升级时同步修改 `assets/icons/theme-version.svg` 中的版本字形。如宽度改变，同时更新 `src/theme.css` 里的 `.ui-pmc__heading::after`。

---

## 更新日志 · Changelog

完整历史请查看 [CHANGELOG.md](./CHANGELOG.md)。

## 许可协议 · License

[MIT License](./LICENSE)
