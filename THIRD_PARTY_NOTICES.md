# Third-Party Notices & Original Attributions（原出处声明）

本项目（`antigravity-neko-theme`）将以下两个优秀开源项目整合为一体，并在保留原有 MIT 授权的基础上进行了无桌宠精简、设置面板融合、毛玻璃主题同步与自动化启动链路整合：

---

## 1. Antigravity Observer (`gemini-neko-cockpit`)
- **原仓库**：https://github.com/yunjuanyunshu114-byte/antigravity-observer
- **原作者**：`yunjuanyunshu114-byte`
- **许可协议**：MIT License
- **在本项目中涵盖的模块**：
  - `assets/`（Gemini 猫娘双皮肤五帧立绘、音效包与图标）
  - `docs/screenshots/`（运行效果截图）
  - `hud/main_bridge.js`、`hud/preload_hud.js`（Electron 主/渲染进程桥接、猫娘角标挂件、上下文统计栏、观测模态窗与每日 Token 统计）
  - `sidecars/neko-cockpit/`（Sidecar 本地观测服务与 AUX_PANE 侧栏面板）
  - `skills/gemini-neko-cockpit/`（Antigravity 对话 Skill）
  - `src/asar_patcher.js`、`setup.cjs`（ASAR 无损注入与自检器）

---

## 2. Antigravity Hakimi Theme (`v10.92`)
- **原仓库**：https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme
- **原作者**：`hillarybeasley8876-dot`
- **许可协议**：MIT License
- **在本项目中涵盖的模块**：
  - `theme-engine/`（由原 `gemini-loop/` 精简适配而来：`loop-companion.mjs` CDP 动态壁纸与磨砂玻璃引擎、`splash-choreography.js` 晶体断层开屏动画、`i18n.js`、`plates/` 质感纹理与启动/卸载辅助脚本）
  - `themes/custom/`（4K 动态壁纸 `bg.mp4`、2K 静态壁纸 `bg.jpg` 与预览图 `preview.jpg`）
- **本地整合说明**：
  - 按需移除独立悬浮桌宠宿主（`floating-pet-win` / `floating-pet.js` / `pet-window.html` / 动作雪碧图与桌宠音效）及左侧边栏控制栏；
  - 将壁纸/质感/亮度/模糊/开屏/思考强度滑块控制整合至猫娘挂件 `⚙️ 挂件设置` 面板，并实现猫娘卡片与思考气泡随当前主题质感自动同步磨砂玻璃效果；
  - 默认关闭 GitHub 自动联网检查更新并启用 `autoExitWithAgy`。

---

## 3. Antigravity 汉化插件 (`antigravity-zh-plugin` v1.7.0)
- **原仓库**：https://github.com/yunjuanyunshu114-byte/antigravity-zh-plugin
- **原作者**：`zhonghugo`、`yunjuanyunshu114-byte`
- **许可协议**：MIT License
- **在本项目中涵盖的模块**：
  - `zh/engine.js`、`zh/zh_cn.json`（DOM 动态翻译引擎与 7,614 条整句词条 + 314 条正则规则）
  - `zh/zh_patch.cjs`（由原 `install.py` 适配为纯 Node.js 模块，负责应用菜单、对话框与加载页汉化注入）
- **本地整合说明**：
  - 将 `AG_ZH` 引擎的 `SKIP_SELECTOR` 扩展以跳过猫娘挂件与统计栏节点，避免干扰自定义面板文本；
  - 与 `setup.cjs` 及自动补丁启动器打通（支持 `--no-zh` 关闭）。

