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
- **深度重做页面 / Overhauled Views**：市场页（`SysListView32` 列表）、总览页（全景 / 待评审 / 已处理）、产物页（属性页签、立体新建瓷砖与直角缩略图框体）、左下角本机切换栏、任务栏右侧托盘凹槽与统一底色的聊天输入区。
- **可选体验 / Optional Enhancements**：纯色阅读区、可选 Bliss 壁纸、可选经典 XP 字体（自 `v1.8.0` 起默认关闭以提升可读性）。

---

## 安装方式 · Installation

### 1. Kettu Marketplace（推荐 / Recommended）
在 Kettu 的 Marketplace 中搜索 **`Windows XP Retro`**（`@junyi/windows-xp-retro`）即可一键安装。

Search for **`Windows XP Retro`** (`@junyi/windows-xp-retro`) in the Kettu Marketplace and click install.

### 2. GitHub Releases
从本仓库 [Releases](../../releases) 页面下载 `windows-xp-retro-v2.0.2.0.1.zip`，在 Kettu 主题设置中导入该压缩包。

Download `windows-xp-retro-v2.0.2.0.1.zip` from [Releases](../../releases) and import it in Kettu theme settings.

### 3. 手动安装（macOS）/ Manual Install (macOS)
将本仓库中的 `windows-xp-retro/` 目录复制到 Kettu 主题目录：

```bash
cp -r windows-xp-retro ~/Library/Application\ Support/Kettu/themes/windows-xp-retro
```

---

## 仓库结构与发布说明 · Repository Layout

```text
.
├── windows-xp-retro/          # 纯净的 Kettu Format 2 主题包（可直接校验、打包与发布）
│   ├── theme.json
│   ├── theme.css
│   └── assets/
├── CHANGELOG.md               # 版本变更日志
├── LICENSE                    # MIT License
└── README.md
```

> **提示**：Kettu 的 `validateThemePackage` 会拒绝主题包根目录中的 `LICENSE`、`CHANGELOG.md`、`.gitignore` 与 `.git/` 等非主题文件，因此主题源文件独立放在 `windows-xp-retro/` 目录中。

- **直接校验 / 发布**：对 `./windows-xp-retro` 执行 `marketplace_check` / `marketplace_publish`（或打包为 ZIP）。
- **GitHub 主题导入**：如果从 GitHub 导入，子路径为 `windows-xp-retro`。
- **更新版本号**：升级版本时需同时更新 `windows-xp-retro/theme.json` 中的 `"version"` 字段（这里必须是三段数字，写五段会导致主题无法导入，所以 2.0.2.0.1 写作 `2.200.1`：主题第 2 代、Kettu 0.2.0、第 1 次发布。Kettu 0.1.x 时中间一段写末位版本号，如 `2.111.1`；从 0.2.0 起写作 `200`，0.2.1 写作 `201`，保证比旧版大；不要加 `-` 后缀，带后缀的版本发布到市场后不会成为默认版本），并重新生成 `windows-xp-retro/assets/icons/theme-version.svg`（帮助菜单底部显示的版本矢量遮罩；如字符串宽度变化，请同步调整 `windows-xp-retro/theme.css` 对应的宽度）。

---

## 更新日志 · Changelog

完整历史请查看 [CHANGELOG.md](./CHANGELOG.md)。

## 许可协议 · License

[MIT License](./LICENSE)
