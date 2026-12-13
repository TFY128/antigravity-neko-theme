# Gemini 猫娘观察台 · 磨砂壁纸主题整合版 (`antigravity-neko-theme`)

> 将 **Google Antigravity** 下角 **Gemini 猫娘挂件 / 上下文观察台** 与 **4K 动态壁纸 / 磨砂玻璃主题引擎** 合二为一（纯主题无独立桌宠），支持毛玻璃风格自动同步、设置面板一站式控制，以及更新后自动重打补丁的静默启动快捷方式。

---

## 🙏 原出处与开源致谢（MIT License）

本项目整合改编自以下两个开源仓库，具体归属与文件说明亦详见 [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md)：

1. **Antigravity Observer (`gemini-neko-cockpit`)**  
   - 原仓库：[https://github.com/yunjuanyunshu114-byte/antigravity-observer](https://github.com/yunjuanyunshu114-byte/antigravity-observer)（MIT）
   - 负责：右下角 Gemini 猫娘五帧差分挂件、左键摸头三段式气泡、审查/权限确认提醒、输入框下方紧凑统计栏、上下文深度观察窗、每日 Token 热力图、Sidecar 面板与 ASAR 无损注入器。
2. **Antigravity Hakimi Theme (`v10.92`)**  
   - 原仓库：[https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme](https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme)（MIT）
   - 负责：4K 动态视频 / 2K 静态壁纸、晶曜 / 丝绒 / 极光三套磨砂玻璃质感、亮度与模糊调节、晶体断层开屏动画、思考强度快捷滑块与文件右键资源管理器定位。

3. **Antigravity 汉化插件 (`antigravity-zh-plugin` v1.7.0)**  
   - 原仓库：[https://github.com/yunjuanyunshu114-byte/antigravity-zh-plugin](https://github.com/yunjuanyunshu114-byte/antigravity-zh-plugin)（MIT，原作者 `zhonghugo`、`yunjuanyunshu114-byte`）
   - 负责：全界面中文翻译（7,614 条整句词条 + 314 条正则规则）、原生应用菜单与系统弹窗汉化、启动加载页提示汉化。

### 本整合版的主要调整
- **无桌宠纯主题模式**：彻底剥离独立悬浮桌宠窗口（`floating-pet-win`）、聊天框趴猫与左侧边栏控制栏，并默认关闭壁纸引擎的 GitHub 自动联网检查更新、开启随 Antigravity 退出自动关闭（`autoExitWithAgy: true`）。
- **全界面中文汉化（开箱即用）**：内置纯 Node.js 实现的 `AG_ZH` 汉化引擎（`zh/`，无需 Python），随 `setup.cjs` 一并注入并自动避让猫娘挂件与统计栏节点（如需跳过汉化可传 `--no-zh`）。
- **统一设置与毛玻璃风格同步**：在猫娘右键 **`⚙️ 挂件设置`** 内直接集成「🌌 动态壁纸与玻璃主题」全部调节项；开启壁纸主题时，猫娘右键卡片、设置面板、观察窗与思考气泡均自动同步当前的晶曜 / 丝绒 / 极光磨砂玻璃风格。
- **更新后自动补丁再启动**：内置无黑框静默启动器（`launcher/`），客户端官方更新覆盖 `app.asar` 后无需手动干预，通过快捷方式启动时会自动重打补丁并附带 CDP 参数拉起壁纸主题。

---

## 📦 环境要求与安装

- **Google Antigravity 2.0+** 桌面端（已适配 `2.35+` / `2.40.0`）
- **Node.js 22+**（壁纸引擎需使用内置 `fetch` 与 `WebSocket`）

### 方式一：Windows 一键安装（推荐）
1. 克隆本仓库到本地：
   ```bash
   git clone https://github.com/TFY128/antigravity-neko-theme.git
   cd antigravity-neko-theme
   ```
2. 直接双击运行：
   ```text
   双击安装观察窗补丁.bat
   ```
   脚本会自动完成：
   - 同步 Sidecar、猫娘双套皮肤、音效与 Skill 到 `%USERPROFILE%\.gemini\config\plugins\gemini-neko-cockpit`（自动保留已有 `hud_prefs.json`）；
   - 将窗口挂件与观察窗补丁无损注入 `app.asar`（保留原有中文汉化补丁）；
   - 在桌面生成 **`Antigravity (猫娘观察台).lnk`** 并在开始菜单更新 **`Antigravity.lnk`**；
   - 启动无桌宠壁纸后台服务并重启 Antigravity。

### 方式二：命令行安装与校验
```bash
# 安装插件、创建快捷方式并应用 ASAR 补丁（Windows 关闭并重启客户端）
node setup.cjs --kill --shortcuts --relaunch

# 检查插件与 ASAR 注入状态
node setup.cjs --check

# 执行运行契约自检
node setup.cjs --doctor
```

> 后续建议始终通过桌面 **`Antigravity (猫娘观察台)`** 或开始菜单 **`Antigravity`** 启动客户端：每次冷启动会在约 `0.3s` 内自动检查 `app.asar` 补丁并在更新失效后自动重打，随后静默拉起壁纸引擎并打开 Antigravity。

---

## 🔄 安全卸载

- **Windows**：双击 [`双击卸载观察窗补丁.bat`](./双击卸载观察窗补丁.bat)
- **命令行**：
  ```bash
  node setup.cjs --uninstall --kill --relaunch
  ```

---

## 📁 目录结构

```text
├── assets/                   # 猫娘双套默认皮肤 (purple / heterochromia)、音效与图标 (源自 antigravity-observer)
├── docs/screenshots/         # 运行截图 (源自 antigravity-observer)
├── hud/                      # main_bridge.js & preload_hud.js (猫娘挂件、观察窗与磨砂同步)
├── launcher/                 # 无黑框自动补丁 + CDP 壁纸统一启动器与快捷方式脚本
├── sidecars/neko-cockpit/    # Antigravity Sidecar 本地观测服务与 AUX_PANE 面板
├── skills/gemini-neko-cockpit/ # 配套对话 Skill
├── src/asar_patcher.js       # ASAR 安全解析与无损补丁注入器
├── zh/                       # 中文汉化词典、DOM 引擎与菜单/弹窗补丁 (源自 antigravity-zh-plugin)
├── theme-engine/             # 精简无桌宠动态壁纸与磨砂玻璃引擎 (源自 antigravity-hakimi-theme)
├── themes/custom/            # 默认 4K 动态壁纸 (bg.mp4) 与 2K 静态壁纸 (bg.jpg)
├── setup.cjs                 # 统一安装 / 自检 / 卸载入口
├── THIRD_PARTY_NOTICES.md    # 原作者与原仓库出处声明
└── LICENSE                   # MIT License
```
