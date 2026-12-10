import React, { useState } from 'react';
import { AlertTriangle, Bot, Send, Sparkles } from 'lucide-react';
import { SkillLevel } from '../types/academy';

interface AiTutorViewProps {
  defaultLevel: SkillLevel;
  geminiConfigured: boolean | null;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  mode?: string;
}

const TUTOR_MODES = [
  { id: 'general', label: '表格制作指导', placeholder: '例如：我想从零做一份公司月度考勤表，应该怎么设计列和下拉选项？' },
  { id: 'formula', label: '公式生成与讲解', placeholder: '例如：如何根据订单表统计“华东区”且“已付款”的总金额？' },
  { id: 'debug', label: '公式报错诊断', placeholder: '例如：我的 QUERY 公式写了 SELECT a, sum(b) 为什么一直报 PARSE_ERROR？' },
  { id: 'script', label: 'Apps Script 编程', placeholder: '例如：如何用 Apps Script 每天早上 9 点扫描库存小于 10 的行并发邮件？' },
  { id: 'appsheet', label: 'AppSheet 设计', placeholder: '例如：在请假审批 App 里如何限制员工只能看到自己的请假记录？' },
  { id: 'practice', label: '举一反三与出题', placeholder: '例如：请出 2 道关于 XLOOKUP 和 FILTER 组合应用的练习题给我测验。' },
];

const QUICK_PROMPTS = [
  { mode: 'general', text: '完全不懂表格的小白，如何设计第一张库存管理表？' },
  { mode: 'formula', text: 'VLOOKUP 和 XLOOKUP 有什么区别？在 Google Sheets 中怎么写？' },
  { mode: 'debug', text: '公式 =ARRAYFORMULA(IF(AND(B2:B="销售", C2:C>5000), "达标", "未达标")) 为什么不逐行计算？' },
  { mode: 'script', text: '帮我写一个把当前表格低库存商品自动写到「补货清单」工作表的 Apps Script' },
  { mode: 'appsheet', text: '如何用 AppSheet 把《员工考勤表》做成手机端打卡审批 App？' },
];

export const AiTutorView: React.FC<AiTutorViewProps> = ({ defaultLevel, geminiConfigured }) => {
  const [level, setLevel] = useState<SkillLevel>(defaultLevel);
  const [mode, setMode] = useState<string>('general');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `你好！我是你的「云表学院」AI 智能老师。当前已根据你的等级「${defaultLevel}」调整讲解方式。你可以选择上方场景模式，或直接告诉我你想做什么表格、遇到什么公式报错！`,
    },
  ]);

  const activeModeObj = TUTOR_MODES.find((m) => m.id === mode) ?? TUTOR_MODES[0];

  const handleSend = async (customText?: string, customMode?: string) => {
    const question = (customText ?? input).trim();
    const targetMode = customMode ?? mode;
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
      mode: targetMode,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!customText) setInput('');
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          level,
          mode: targetMode,
          history: nextMessages
            .filter((m) => m.id !== 'welcome')
            .slice(-8)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as { configured?: boolean; reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setErrorMsg(data.error || 'AI 服务暂时不可用，请稍后重试。');
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply!,
          },
        ]);
      }
    } catch {
      setErrorMsg('网络请求失败，无法连接到 AI 服务端接口。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-blue-600">服务端安全调用 Gemini API · 智能个性化辅导</div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">AI 智能老师</h1>
            <p className="text-sm text-slate-600 mt-1">
              支持公式生成、代码逐行讲解、报错诊断、AppSheet 架构设计与举一反三出题，按你的学习等级自动调节讲解深度。
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-slate-600" htmlFor="ai-level-select">
              讲解难度：
            </label>
            <select
              id="ai-level-select"
              value={level}
              onChange={(e) => setLevel(e.target.value as SkillLevel)}
              className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg bg-white"
            >
              {(['零基础', '初级', '中级', '高级', '专家级'] as SkillLevel[]).map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
          </div>
        </div>

        {geminiConfigured === false && (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">当前处于 AI 演示说明状态（未检测到服务端 GEMINI_API_KEY）</div>
              <div className="mt-0.5">
                为保证密钥安全，平台不在前端存放任何 API 密钥。请在运行环境的 Secrets 中配置 <code className="font-mono">GEMINI_API_KEY</code>，配置后即可直接对话实时调用 Gemini 模型。
              </div>
            </div>
          </div>
        )}

        {/* Mode Selector */}
        <div className="flex flex-wrap gap-1.5">
          {TUTOR_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                mode === m.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
        <div className="p-5 space-y-4 max-h-[480px] overflow-y-auto bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-800'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="text-[11px] font-semibold text-blue-600 mb-1 flex items-center gap-1">
                    <Bot className="w-3.5 h-3.5" />
                    <span>云表学院 · AI 老师</span>
                  </div>
                )}
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-500">
                AI 老师正在分析你的问题并组织步骤讲解...
              </div>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="mx-5 my-2 p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Quick Prompts */}
        <div className="px-5 py-3 border-t border-slate-200 bg-white">
          <div className="text-[11px] text-slate-500 mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-violet-600" />
            <span>快捷提问示例：</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.text}
                type="button"
                onClick={() => {
                  setMode(qp.mode);
                  handleSend(qp.text, qp.mode);
                }}
                className="text-left px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-xs text-slate-700 transition-colors"
              >
                {qp.text}
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-slate-200 bg-white flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={activeModeObj.placeholder}
            className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold disabled:opacity-50 inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>发送提问</span>
          </button>
        </form>
      </div>
    </div>
  );
};
