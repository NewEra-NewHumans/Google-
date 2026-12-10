import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardList, Code2, Play, RotateCcw, ShieldCheck, Smartphone } from 'lucide-react';
import { APPS_SCRIPT_LAB_LESSONS, APPSHEET_PROJECTS, FORMS_MODULES } from '../data/projectsAndTemplates';
import { runAppsScriptSandbox, SandboxRunResult } from '../utils/appsScriptSandbox';

interface AutomationLabsViewProps {
  section: 'apps-script' | 'appsheet' | 'forms';
  externalScriptSeed?: { title: string; code: string; sheet: string[][] } | null;
  onClearExternalScriptSeed?: () => void;
  onRecordLabActivity: (title: string, detail: string) => void;
}

export const AutomationLabsView: React.FC<AutomationLabsViewProps> = ({
  section,
  externalScriptSeed,
  onClearExternalScriptSeed,
  onRecordLabActivity,
}) => {
  // Apps Script Lab State
  const [selectedGasId, setSelectedGasId] = useState(APPS_SCRIPT_LAB_LESSONS[0].id);
  const currentGas =
    APPS_SCRIPT_LAB_LESSONS.find((l) => l.id === selectedGasId) ?? APPS_SCRIPT_LAB_LESSONS[0];

  const [code, setCode] = useState(currentGas.code);
  const [runResult, setRunResult] = useState<SandboxRunResult | null>(null);
  const [activeVirtualSheet, setActiveVirtualSheet] = useState('工作表1');

  // AppSheet State
  const [selectedAppId, setSelectedAppId] = useState(APPSHEET_PROJECTS[0].id);
  const [appPreviewTab, setAppPreviewTab] = useState<'schema' | 'ui' | 'automation'>('schema');

  // Forms State
  const [formTitle, setFormTitle] = useState('员工请假与调休申请表单');
  const [formApplicant, setFormApplicant] = useState('林悦');
  const [formType, setFormType] = useState('年假');
  const [formDays, setFormDays] = useState('2');
  const [formResponses, setFormResponses] = useState<Array<{ time: string; name: string; type: string; days: string; status: string }>>([
    { time: '2026-12-09 10:15', name: '张敏', type: '年假', days: '1', status: '待审批 (ARRAYFORMULA自动生成)' },
    { time: '2026-12-10 08:40', name: '王磊', type: '事假', days: '0.5', status: '待审批 (ARRAYFORMULA自动生成)' },
  ]);

  useEffect(() => {
    if (externalScriptSeed && section === 'apps-script') {
      setCode(externalScriptSeed.code);
      const initialSheets = { 工作表1: externalScriptSeed.sheet };
      const res = runAppsScriptSandbox(externalScriptSeed.code, initialSheets, '工作表1');
      setRunResult(res);
      setActiveVirtualSheet(res.activeSheetName);
      onClearExternalScriptSeed?.();
    }
  }, [externalScriptSeed, section, onClearExternalScriptSeed]);

  const handleSelectGasLesson = (id: string) => {
    const found = APPS_SCRIPT_LAB_LESSONS.find((l) => l.id === id);
    if (!found) return;
    setSelectedGasId(id);
    setCode(found.code);
    setRunResult(null);
    setActiveVirtualSheet('工作表1');
  };

  const handleRunScript = () => {
    const initialSheets = {
      工作表1: currentGas.initialSheet.map((r) => [...r]),
    };
    const res = runAppsScriptSandbox(code, initialSheets, '工作表1');
    setRunResult(res);
    setActiveVirtualSheet(res.activeSheetName);
    onRecordLabActivity('Apps Script 代码实验', `运行「${currentGas.title}」(${res.success ? '成功' : '报错'})`);
  };

  if (section === 'apps-script') {
    const displaySheets = runResult?.sheets ?? { 工作表1: currentGas.initialSheet };
    const currentGrid = displaySheets[activeVirtualSheet] ?? displaySheets[Object.keys(displaySheets)[0]] ?? [];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-blue-600">第六阶段 · JavaScript & Google Apps Script</div>
              <h1 className="text-2xl font-bold text-slate-900 mt-1">Apps Script 安全代码实验室</h1>
              <p className="text-sm text-slate-600 mt-1">
                在线编写并运行真实语法的 <code className="font-mono text-blue-600">SpreadsheetApp</code>、<code className="font-mono text-blue-600">Logger</code> 与 <code className="font-mono text-blue-600">MailApp</code> 脚本，即时查看工作表变动与执行日志。
              </p>
            </div>
            <div className="px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>隔离内存沙盒：禁止访问后台、Cookie 或其他用户数据</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {APPS_SCRIPT_LAB_LESSONS.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleSelectGasLesson(lesson.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  selectedGasId === lesson.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lesson.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Code Editor */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-slate-900 text-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono">
                <Code2 className="w-4 h-4 text-blue-400" />
                <span>Code.gs · {currentGas.level}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(currentGas.code);
                    setRunResult(null);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white text-xs inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>重置代码</span>
                </button>
                <button
                  type="button"
                  onClick={handleRunScript}
                  className="px-3.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>运行脚本</span>
                </button>
              </div>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              rows={15}
              className="w-full p-4 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed focus:outline-none resize-y"
            />

            {/* Line-by-Line Explanations */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2.5">
              <div className="text-xs font-bold text-slate-900">核心代码逐行解析</div>
              {currentGas.lineExplanations.map((item) => (
                <div key={item.line} className="text-xs space-y-0.5">
                  <div className="font-mono text-blue-700 font-medium">{item.line}</div>
                  <div className="text-slate-600">{item.explain}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Virtual Sheet + Console */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">虚拟 Google Sheets 实时状态</h2>
                <div className="flex gap-1">
                  {Object.keys(displaySheets).map((sheetName) => (
                    <button
                      key={sheetName}
                      type="button"
                      onClick={() => setActiveVirtualSheet(sheetName)}
                      className={`px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap ${
                        activeVirtualSheet === sheetName
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {sheetName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs tabular-nums">
                  <tbody>
                    {currentGrid.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx === 0 ? 'bg-slate-100 font-semibold' : ''}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="border border-slate-200 px-2.5 py-1.5 text-slate-800">
                            {cell || <span className="text-slate-300">-</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">执行日志与错误诊断</h2>
                {runResult && (
                  <span className="text-xs text-slate-500 tabular-nums">耗时 {runResult.durationMs} ms</span>
                )}
              </div>

              {!runResult ? (
                <div className="text-xs text-slate-500 py-4 text-center bg-slate-50 rounded-lg">
                  点击左侧「运行脚本」按钮查看 Logger 输出与表格写回效果。
                </div>
              ) : (
                <div className="space-y-2">
                  {runResult.error && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-mono">
                      {runResult.error}
                    </div>
                  )}
                  <div className="p-3 rounded-lg bg-slate-900 text-slate-200 font-mono text-xs space-y-1 max-h-52 overflow-y-auto">
                    {runResult.logs.map((line, i) => (
                      <div key={i}>&gt; {line}</div>
                    ))}
                  </div>
                  {runResult.emails.length > 0 && (
                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs space-y-1">
                      <div className="font-semibold text-blue-900">沙盒模拟发出的邮件 ({runResult.emails.length} 封)：</div>
                      {runResult.emails.map((mail, idx) => (
                        <div key={idx} className="text-blue-800">
                          收件人：{mail.to} · 主题：{mail.subject} · 正文：{mail.body}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'appsheet') {
    const activeApp = APPSHEET_PROJECTS.find((p) => p.id === selectedAppId) ?? APPSHEET_PROJECTS[0];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="text-xs font-medium text-blue-600">第七阶段 · 无代码移动应用开发</div>
          <h1 className="text-2xl font-bold text-slate-900">AppSheet 开发学院：7 大企业移动 App 全流程</h1>
          <p className="text-sm text-slate-600">
            从需求分析、Key/Label/Ref 关系建模、Views 视图、Slices 切片、Actions 按钮、Bots 自动化到权限隔离与发布测试，零代码把 Google 表格变成手机 App。
          </p>

          <div className="flex flex-wrap gap-2">
            {APPSHEET_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedAppId(proj.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                  activeApp.id === proj.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {proj.projectName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* App Blueprint Detail */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{activeApp.projectName}</h2>
                <p className="text-sm text-slate-600 mt-1">{activeApp.scenario}</p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-lg">
                {[
                  { id: 'schema', label: '数据结构与字段' },
                  { id: 'ui', label: 'Views / Slices / Actions' },
                  { id: 'automation', label: 'Bots / 权限 / 发布' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAppPreviewTab(tab.id as 'schema' | 'ui' | 'automation')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                      appPreviewTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {appPreviewTab === 'schema' && (
              <div className="space-y-4">
                {activeApp.tables.map((tbl) => (
                  <div key={tbl.name} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900">数据源表：{tbl.name}</span>
                      <span className="text-xs text-blue-700 font-mono">
                        Key: {tbl.key} · Label: {tbl.label}
                      </span>
                    </div>
                    {tbl.refs.length > 0 && (
                      <div className="text-xs text-violet-700">外键关联 (Ref)：{tbl.refs.join(' / ')}</div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {tbl.fields.map((f) => (
                        <div key={f} className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-800">
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {appPreviewTab === 'ui' && (
              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-xs font-semibold text-blue-600">Slices 动态数据切片</div>
                  {activeApp.slices.map((s) => (
                    <div key={s} className="font-mono text-xs bg-slate-50 p-2.5 rounded border border-slate-200">
                      {s}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                    <div className="text-xs font-semibold text-slate-700">Views 移动端视图</div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {activeApp.views.map((v) => (
                        <li key={v}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                    <div className="text-xs font-semibold text-slate-700">Actions 快捷按钮</div>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {activeApp.actions.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {appPreviewTab === 'automation' && (
              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-xs font-semibold text-violet-700">Bots 自动化工作流</div>
                  {activeApp.bots.map((b) => (
                    <div key={b} className="text-slate-800 text-xs">• {b}</div>
                  ))}
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-xs font-semibold text-slate-700">Security Filter 权限隔离表达式</div>
                  <div className="font-mono text-xs text-blue-700">{activeApp.securityRule}</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
                  <div className="text-xs font-semibold text-emerald-700">测试与发布上线清单</div>
                  {activeApp.publishSteps.map((step) => (
                    <div key={step} className="text-xs text-slate-700 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Emulator Mockup */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col items-center">
            <div className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-blue-600" />
              <span>移动端界面结构示意</span>
            </div>
            <div className="w-full max-w-[270px] rounded-3xl border-4 border-slate-900 bg-slate-50 overflow-hidden shadow-sm">
              <div className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-4 py-3 text-xs font-bold flex items-center justify-between">
                <span className="truncate">{activeApp.projectName}</span>
                <span className="text-[10px] opacity-80">AppSheet</span>
              </div>
              <div className="p-3 space-y-2.5 min-h-[260px]">
                <div className="text-[11px] font-semibold text-slate-500">主视图：{activeApp.views[0]}</div>
                {activeApp.tables[0].fields.slice(0, 4).map((field) => (
                  <div key={field} className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                    <div className="text-[10px] text-slate-400">字段</div>
                    <div className="font-mono text-slate-800 truncate">{field}</div>
                  </div>
                ))}
                <div className="pt-1 flex gap-1.5 flex-wrap">
                  {activeApp.actions.map((act) => (
                    <span key={act} className="px-2 py-1 rounded bg-blue-600 text-white text-[10px] font-medium">
                      {act}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-white border-t border-slate-200 px-3 py-2 flex justify-around text-[10px] text-slate-500">
                <span className="text-blue-600 font-semibold">列表</span>
                <span>表单</span>
                <span>看板</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Google Forms Academy
  const handleSubmitDemoForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formApplicant.trim()) return;
    const now = new Date();
    const ts = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setFormResponses((prev) => [
      {
        time: ts,
        name: formApplicant.trim(),
        type: formType,
        days: formDays,
        status: '待审批 (ARRAYFORMULA自动生成)',
      },
      ...prev,
    ]);
    onRecordLabActivity('Google Forms 联动实验', `模拟提交表单：${formApplicant} (${formType} ${formDays}天)`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <div className="text-xs font-medium text-blue-600">采集入口与表联动学院</div>
        <h1 className="text-2xl font-bold text-slate-900 mt-1">Google Forms 学院：表单设计到自动入库</h1>
        <p className="text-sm text-slate-600 mt-1.5">
          学会用 Google Forms 安全收集外部填报与匿名问卷，并通过表头 ARRAYFORMULA 与 onFormSubmit 触发器将响应无缝送入后台工作表。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {FORMS_MODULES.map((mod) => (
          <div key={mod.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">{mod.title}</h2>
            <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
              {mod.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Live Form -> Sheets Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmitDemoForm}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <ClipboardList className="w-4 h-4 text-violet-600" />
            <span>模拟前端 Google Form 提交</span>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">表单标题</label>
            <input
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">申请人姓名 *</label>
            <input
              type="text"
              value={formApplicant}
              onChange={(e) => setFormApplicant(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">假期类型</label>
              <select
                value={formType}
                onChange={(e) => setFormType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="年假">年假</option>
                <option value="事假">事假</option>
                <option value="病假">病假</option>
                <option value="调休">调休</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">天数</label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                value={formDays}
                onChange={(e) => setFormDays(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:opacity-95"
          >
            提交表单并同步写入 Google Sheets
          </button>
        </form>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">关联工作表实时响应 (`Form Responses 1`)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              右侧第 5 列在表头写有 <code className="font-mono text-blue-600">={'{"审批状态"; ARRAYFORMULA(IF(A2:A="","","待审批"))}'}</code>，每次提交新行自动生效！
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse tabular-nums">
              <thead>
                <tr className="bg-slate-100 text-left text-slate-600">
                  <th className="border border-slate-200 px-3 py-2">时间戳记</th>
                  <th className="border border-slate-200 px-3 py-2">申请人</th>
                  <th className="border border-slate-200 px-3 py-2">类型</th>
                  <th className="border border-slate-200 px-3 py-2">天数</th>
                  <th className="border border-slate-200 px-3 py-2 text-blue-700">审批状态 (公式列)</th>
                </tr>
              </thead>
              <tbody>
                {formResponses.map((row, idx) => (
                  <tr key={idx} className={idx === 0 ? 'bg-blue-50/40' : 'bg-white'}>
                    <td className="border border-slate-200 px-3 py-2 font-mono">{row.time}</td>
                    <td className="border border-slate-200 px-3 py-2 font-medium">{row.name}</td>
                    <td className="border border-slate-200 px-3 py-2">{row.type}</td>
                    <td className="border border-slate-200 px-3 py-2">{row.days}</td>
                    <td className="border border-slate-200 px-3 py-2 text-blue-700">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
