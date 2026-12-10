import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim().length > 10 && key !== 'MY_GEMINI_API_KEY');
}

function getGeminiClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) return null;
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    geminiConfigured: isGeminiConfigured(),
    firebaseConfigured: false,
    mode: 'demo-local-persistence',
  });
});

app.get('/api/ai/status', (_req: Request, res: Response) => {
  res.json({
    configured: isGeminiConfigured(),
    model: 'gemini-4-hydrogen',
  });
});

interface TutorRequestBody {
  question?: string;
  level?: string;
  mode?: string;
  history?: Array<{ role: 'user' | 'model'; text: string }>;
}

app.post('/api/ai/tutor', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      configured: false,
      error: '服务端未检测到有效的 GEMINI_API_KEY，当前处于演示说明模式，无法发起真实模型推理。请在环境 Secrets 中配置 GEMINI_API_KEY 后使用。',
    });
    return;
  }

  const body = (req.body ?? {}) as TutorRequestBody;
  const question = typeof body.question === 'string' ? body.question.trim() : '';
  const level = typeof body.level === 'string' ? body.level : '零基础';
  const mode = typeof body.mode === 'string' ? body.mode : 'general';
  const history = Array.isArray(body.history) ? body.history.slice(-8) : [];

  if (!question || question.length > 2000) {
    res.status(400).json({ error: '请输入 1 到 2000 字以内的有效学习问题。' });
    return;
  }

  const modeInstructions: Record<string, string> = {
    general: '围绕 Google Sheets 操作、表格设计或工作流给出清晰解答，包含可点击的菜单路径和示例。',
    formula: '先分析业务需求，再拆解推荐的 Google Sheets 英文函数及参数（切勿混入 Excel 独有函数），给出完整可复制公式与注意事项。',
    debug: '诊断公式报错（如 #REF!、#N/A、#VALUE!、#ERROR!、#NAME?、#NUM!、#DIV/0!），指出根本原因并给出修复后的公式。',
    script: '编写或逐行解释 Google Apps Script (JavaScript / SpreadsheetApp / Trigger)，遵循安全规范并说明执行权限与触发器配置。',
    appsheet: '从表结构（Key/Label/Ref）、Views、Slices、Actions、Bots 自动化和权限规则角度设计 AppSheet 方案。',
    practice: '根据学生当前水平生成 2 道 Google Sheets 渐进式练习题（含提示思路与参考答案）。',
  };

  const systemInstruction = [
    '你是「云表学院」的专业 AI 老师，精通 Google Sheets、Google Forms、Google Apps Script 与 AppSheet 自动化办公系统开发。',
    `当前学生等级：${level}。请严格根据该等级调整讲解深度（零基础需从行、列、单元格和菜单点击位置讲起；中高级侧重动态数组、QUERY、Apps Script 架构与性能优化）。`,
    '语言规范：使用简体中文教学，所有函数名称、菜单关键词、Apps Script API 和报错代码保留英文原名。',
    '严禁混入 Excel 独有函数（如不支持的 VBA 语法或仅限桌面 Excel 的特性），确保所有公式与函数在真实 Google Sheets 中可用。',
    modeInstructions[mode] ?? modeInstructions.general,
  ].join('\n');

  try {
    const contextMessages = history
      .filter((m) => m && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string')
      .map((m) => `${m.role === 'user' ? '学生' : '老师'}：${m.text.slice(0, 800)}`)
      .join('\n');

    const fullPrompt = contextMessages
      ? `历史对话上下文：\n${contextMessages}\n\n当前学生提问：${question}`
      : question;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: fullPrompt,
      config: {
        systemInstruction,
      },
    });

    res.json({
      configured: true,
      reply: response.text ?? '暂时未能生成回答，请换一种问法重试。',
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : '未知服务异常';
    console.error('Gemini API tutor error:', message);
    res.status(502).json({
      configured: true,
      error: `AI 服务请求失败：${message}`,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CloudSheet Academy server listening on http://localhost:${PORT}`);
  });
}

startServer();
