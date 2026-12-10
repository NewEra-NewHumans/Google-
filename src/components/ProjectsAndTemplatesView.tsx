import React, { useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, Code2, FolderKanban, Table2 } from 'lucide-react';
import { AcademyState, TemplateResource } from '../types/academy';
import { CAPSTONE_PROJECTS, TEMPLATE_RESOURCES } from '../data/projectsAndTemplates';

interface ProjectsAndTemplatesViewProps {
  section: 'projects' | 'templates';
  state: AcademyState;
  initialProjectId?: string | null;
  onToggleCompleteProject: (projectId: string) => void;
  onLoadTemplateToSheet: (tpl: TemplateResource) => void;
  onLoadTemplateToScript: (tpl: TemplateResource) => void;
}

export const ProjectsAndTemplatesView: React.FC<ProjectsAndTemplatesViewProps> = ({
  section,
  state,
  initialProjectId,
  onToggleCompleteProject,
  onLoadTemplateToSheet,
  onLoadTemplateToScript,
}) => {
  const [selectedProjId, setSelectedProjId] = useState<string>(
    initialProjectId || CAPSTONE_PROJECTS[0].id,
  );
  const [projTab, setProjTab] = useState<'overview' | 'formulas' | 'automation' | 'qa'>('overview');
  const [tplCat, setTplCat] = useState<'全部' | '表格模板' | 'Apps Script脚本' | 'AppSheet应用'>('全部');

  useEffect(() => {
    if (initialProjectId) {
      setSelectedProjId(initialProjectId);
    }
  }, [initialProjectId]);

  if (section === 'templates') {
    const filteredTemplates = TEMPLATE_RESOURCES.filter(
      (t) => tplCat === '全部' || t.category === tplCat,
    );

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">模板资源库</h1>
              <p className="text-sm text-slate-600 mt-1">
                内置真实可交互的表格结构、公式样本与脚本源码，不提供空壳假下载链接，支持一键载入平台沙盒直接运行修改。
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['全部', '表格模板', 'Apps Script脚本', 'AppSheet应用'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTplCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                    tplCat === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredTemplates.map((tpl) => (
            <div key={tpl.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="text-xs text-slate-500">
                  {tpl.category} · 适用难度：{tpl.level}
                </div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{tpl.title}</span>
                </h2>
                <p className="text-sm text-slate-600">{tpl.scenario}</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse tabular-nums">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        {tpl.headers.map((h) => (
                          <th key={h} className="border border-slate-200 px-2.5 py-1.5 text-left font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tpl.sampleRows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="border border-slate-200 px-2.5 py-1.5 font-mono text-slate-700">
                              {cell || '-'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <div className="font-semibold text-slate-800">使用说明：</div>
                  {tpl.usageSteps.map((step, i) => (
                    <div key={i}>
                      {i + 1}. {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onLoadTemplateToSheet(tpl)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>载入表格沙盒体验</span>
                </button>
                {tpl.scriptCode && (
                  <button
                    type="button"
                    onClick={() => onLoadTemplateToScript(tpl)}
                    className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>载入 Apps Script 实验室运行</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Capstone Projects View (10 Enterprise Systems)
  const activeProj = CAPSTONE_PROJECTS.find((p) => p.id === selectedProjId) ?? CAPSTONE_PROJECTS[0];
  const isCompleted = state.progress.completedProjectIds.includes(activeProj.id);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-blue-600">企业级完整端到端方案 · 10 大系统蓝图</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">项目实战中心</h1>
          <p className="text-sm text-slate-600 mt-1">
            每个项目均提供需求拆解、工作表结构、关键公式、Apps Script 代码、AppSheet 设计、测试步骤及交付验收标准。
          </p>
        </div>
        <div className="text-sm font-semibold text-blue-600 tabular-nums">
          已完成 {state.progress.completedProjectIds.length} / {CAPSTONE_PROJECTS.length} 套系统
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Project Selector */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
          {CAPSTONE_PROJECTS.map((proj) => {
            const done = state.progress.completedProjectIds.includes(proj.id);
            const active = proj.id === activeProj.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedProjId(proj.id)}
                className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-2 ${
                  active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className={`text-sm font-bold truncate ${active ? 'text-blue-700' : 'text-slate-900'}`}>
                    {proj.title}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {proj.difficulty} · {proj.stageRange}
                  </div>
                </div>
                {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Right Project Architecture Spec */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="text-xs text-slate-500">
                {activeProj.stageRange} · {activeProj.difficulty}
              </div>
              <h2 className="text-xl font-bold text-slate-900 mt-1 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-600 shrink-0" />
                <span>{activeProj.title}</span>
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">{activeProj.summary}</p>
            </div>

            <button
              type="button"
              onClick={() => onToggleCompleteProject(activeProj.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? '已标记交付完成' : '完成本项目实战 (+100 XP)'}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
            {[
              { id: 'overview', label: '需求与表结构' },
              { id: 'formulas', label: '核心公式' },
              { id: 'automation', label: 'Apps Script & AppSheet' },
              { id: 'qa', label: '测试与验收标准' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProjTab(tab.id as 'overview' | 'formulas' | 'automation' | 'qa')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  projTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {projTab === 'overview' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">系统业务需求</h3>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {activeProj.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Google Sheets 工作表结构设计</h3>
                <div className="space-y-3">
                  {activeProj.sheetsSchema.map((sheet) => (
                    <div key={sheet.sheetName} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-xs font-bold text-blue-700 mb-2">工作表：{sheet.sheetName}</div>
                      <div className="flex flex-wrap gap-2">
                        {sheet.columns.map((col, idx) => (
                          <span
                            key={col}
                            className="px-2.5 py-1 rounded bg-white border border-slate-200 text-xs font-mono text-slate-800"
                          >
                            {String.fromCharCode(65 + idx)}: {col}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {projTab === 'formulas' && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900">核心自动化公式</h3>
              {activeProj.keyFormulas.map((kf) => (
                <div key={kf.label} className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-xs font-semibold text-slate-700">{kf.label}</div>
                  <pre className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                    {kf.formula}
                  </pre>
                </div>
              ))}
            </div>
          )}

          {projTab === 'automation' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-2">Apps Script 自动化代码模块</h3>
                <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                  {activeProj.appsScriptSnippet}
                </pre>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-slate-900">AppSheet Views</div>
                  {activeProj.appSheetConfig.views.map((v) => (
                    <div key={v} className="text-slate-600">• {v}</div>
                  ))}
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-slate-900">AppSheet Actions</div>
                  {activeProj.appSheetConfig.actions.map((a) => (
                    <div key={a} className="text-slate-600">• {a}</div>
                  ))}
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-slate-900">Automation Bots</div>
                  {activeProj.appSheetConfig.bots.map((b) => (
                    <div key={b} className="text-slate-600">• {b}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {projTab === 'qa' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-slate-900">上线前功能测试步骤</div>
                <ul className="space-y-2 text-xs text-slate-700">
                  {activeProj.testSteps.map((step, i) => (
                    <li key={step}>
                      {i + 1}. {step}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-sm font-bold text-emerald-700">系统交付验收标准</div>
                <ul className="space-y-2 text-xs text-slate-700">
                  {activeProj.acceptanceCriteria.map((ac) => (
                    <li key={ac} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{ac}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
