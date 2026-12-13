---
name: gemini-neko-cockpit
description: 打开或使用反重力观察窗与右下角 Gemini 猫娘挂件，查看当前对话的上下文长度、Token 消耗、缓存命中率与模型剩余额度，并同步控制磨砂壁纸主题。
---

# Gemini 猫娘观察台 · 磨砂壁纸主题整合版 (`antigravity-neko-theme`)

> 原出处：整合自 [Antigravity Observer (`yunjuanyunshu114-byte/antigravity-observer`)](https://github.com/yunjuanyunshu114-byte/antigravity-observer)、[Antigravity Hakimi Theme (`hillarybeasley8876-dot/antigravity-hakimi-theme`)](https://github.com/hillarybeasley8876-dot/antigravity-hakimi-theme) 与 [Antigravity-ZH (`yunjuanyunshu114-byte/antigravity-zh-plugin`)](https://github.com/yunjuanyunshu114-byte/antigravity-zh-plugin)（MIT）。

当用户询问上下文窗口占用、压缩次数、Token 用量、缓存命中率、模型剩余额度，或希望打开上下文观察窗口 / 调整右下角 Gemini 猫娘挂件与动态壁纸磨砂主题时：

1. 直接在回复中提供原生伴生面板跳转胶囊链接：
   `[反重力观察窗](sidecar://gemini-neko-cockpit/neko-cockpit/ui.html)`
2. 右下角 Gemini 猫娘挂件与整合壁纸主题交互方式：
   - **平时**：紧贴右下角静默显示 Gemini 娘主形象；AI 思考时切换「吃大米」差分；
   - **审查 / 确认 / 提问提示时**：自动切换专属「确认提醒」差分（`wait`）、播放提示音效并弹出琥珀边框思考气泡指明请求确认的项目名（`【项目名】请求主人确认啦！`）；提醒气泡为不可点击穿透并在 4 秒后自动收起，不遮挡提交按钮，点击确认或响应后自动恢复对应状态；
   - **每轮对话完成**：自动弹出气泡显示本轮使用的额度与新增 Token，10 秒后自动关闭；
   - **左键摸猫娘头 / 点击气泡（三段式循环）**：第 1 次显示当前主模型 **5h / 每周额度与独立重置时间**、上下文与 Token；**直接再次摸猫娘头**或点击气泡即切换至「好猫猫 / 好模型」及用户自定义对话台词；第 3 次关闭气泡；
   - **右键点击形象**：打开上下文/Token/额度详情卡片，可打开 **`📅 每日 Token 统计`**（18 周贡献热力图 + 7/14/30 天每日明细弹窗），或点击 **`⚙️ 挂件设置`** 调节挂件、**切换「🌌 动态壁纸与玻璃主题」（动态/静态、导入本地壁纸、晶曜/丝绒/极光质感、亮度、模糊、开屏动画与思考强度滑块）**，且猫娘卡片与气泡会自动同步磨砂玻璃风格。
3. 校验与维护命令（仓库目录下）：
   - `node setup.cjs --check` 检查安装状态
   - `node setup.cjs --doctor` 执行 Antigravity 契约自检
   - `双击安装观察窗补丁.bat` 一键部署插件、安装自动补丁启动快捷方式并应用主窗口补丁。
