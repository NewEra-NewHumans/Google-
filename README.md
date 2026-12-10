# 云表学院 · CloudSheet Academy

> **从零基础到自动化办公系统开发专家** —— 涵盖 Google Sheets、函数公式、Apps Script、AppSheet、Google Forms、数据分析与 AI 智能老师的中文在线教育平台。

---

## 核心功能模块

1. **八阶段系统学习路线**：从零基础单元格坐标、规范建表、中高级函数（`XLOOKUP`、`QUERY`、`ARRAYFORMULA`、`LAMBDA`）、透视表与看板，一路进阶到 Apps Script 编程、AppSheet 无代码移动应用与企业级系统开发。
2. **九段式结构化课程 + 动画操作演示**：每节课时包含「课程目标 → 零障碍讲解 → 交互式逐步动画演示 → 菜单点击步骤 → 真实办公案例 → 跟做练习 → 独立练习 → 常见错误与修复 → 举一反三」。
3. **实时表格沙盒 & 数据分析实验室**：直接在网页内编写与执行 `=SUM`、`=IF`、`=SUMIFS`、`=COUNTIF`、`=VLOOKUP`、`=XLOOKUP` 等公式，支持动态图表统计与脏数据清洗实战。
4. **Google Sheets 函数百科 & 组合训练营**：覆盖 11 大官方分类，纯正 Google Sheets 语法（不含 Excel 独有函数），提供多业务案例拆解。
5. **Apps Script 安全代码实验室**：在浏览器隔离沙盒内运行模拟 `SpreadsheetApp` / `Logger` / `MailApp` 脚本，查看二维数组写回结果与执行日志，内置死循环与权限保护。
6. **互动题库、每日挑战、错题本与模拟考证**：支持 7 大题型、5 个难度等级，答错先提示后引导，自动收录错题，模拟考 ≥80 分生成电子学习证书。
7. **10 套企业实战项目 & 9 套交互模板库**：支持将项目模板一键导入表格沙盒或 Apps Script 实验室继续演练。
8. **AI 智能老师（Gemini API）**：通过 Node.js 服务端安全代理调用 Gemini 模型，支持按学员等级调节讲解深度（未配置密钥时自动以演示说明模式运行）。

---

## 技术架构

- **前端框架**：React 19 + TypeScript + Vite
- **UI 与动画**：Tailwind CSS v4 + Lucide Icons + Motion
- **服务端（AI 代理与静态托管）**：Express + `@google/genai`
- **本地持久化（演示模式）**：浏览器 `localStorage`，安全保存学习进度、XP、错题本、收藏、考试记录与自建题库

---

## 本地开发运行

### 1. 环境准备

- Node.js 22+（或 20.19+）
- npm 10+

### 2. 安装依赖与环境变量

```bash
npm install --legacy-peer-deps
cp .env.example .env
```

如需启用 **AI 智能老师** 的实时大模型对话能力，请在 `.env` 中填入你的服务端密钥（切勿提交 `.env` 到 GitHub）：

```env
GEMINI_API_KEY="你的_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

### 3. 启动开发服务器

```bash
npm run dev
```

启动后访问 `http://localhost:3000`。

### 4. 类型检查与生产构建

```bash
npm run lint
npm run build
```

---

## 部署到 GitHub 与 GitHub Pages（网页版）

本项目已内置：
- **自动化工作流**：`.github/workflows/deploy-pages.yml`
- **子路径兼容**：`vite.config.ts` 自动读取 `VITE_BASE_PATH`，支持 `https://<用户名>.github.io/<仓库名>/` 与自定义域名
- **Hash 路由同步**：页面切换使用 `#home`、`#courses`、`#functions` 等锚点路由，GitHub Pages 刷新不会 404

### 第一步：推送代码到你的 GitHub 仓库

1. 在 GitHub 上新建一个仓库（例如 `cloudsheet-academy`）。
2. 在项目根目录执行以下命令推送代码：

```bash
git init -b main
git add .
git commit -m "feat: 初始化云表学院 (CloudSheet Academy)"
git remote add origin https://github.com/<你的GitHub用户名>/<你的仓库名>.git
git push -u origin main
```

### 第二步：开启 GitHub Pages 自动部署

1. 打开你的 GitHub 仓库页面，进入 **Settings → Pages**。
2. 在 **Build and deployment → Source** 下拉菜单中，选择 **GitHub Actions**。
3. 仓库收到 `main` 分支推送后，`.github/workflows/deploy-pages.yml` 会自动执行构建并发布。
4. 等待约 1 分钟后，即可通过页面上方的 `https://<你的GitHub用户名>.github.io/<你的仓库名>/` 访问网页版！

> **说明**：GitHub Pages 仅托管纯静态前端资源，所有课程、动画演示、表格沙盒、Apps Script 沙盒、题库、错题本与模板库均可离线/纯前端完整使用；由于纯静态托管无 Node.js 后端，**AI 智能老师** 将处于演示说明模式。

---

## 部署全栈版（启用 AI 智能老师）

如果需要线上用户也能实时使用服务端 Gemini AI 智能老师，可将本项目部署到支持 Node.js 的托管平台（如 Google Cloud Run、Render、Railway 或 Zeabur）：

- **构建命令**：`npm run build`
- **启动命令**：`NODE_ENV=production npm start`
- **环境变量**：在托管平台后台配置 `GEMINI_API_KEY`（请勿暴露到前端 `VITE_*` 变量中）
