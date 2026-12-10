import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Code2,
  Compass,
  Database,
  FileSpreadsheet,
  Flame,
  FolderKanban,
  GraduationCap,
  History,
  Home,
  Layers,
  Menu,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Table2,
  User,
  X,
  AlertCircle,
} from 'lucide-react';
import { AcademyState, NavSectionId } from '../types/academy';
import { COURSES, LESSONS } from '../data/curriculum';
import { SHEET_FUNCTIONS } from '../data/functions';
import { CAPSTONE_PROJECTS } from '../data/projectsAndTemplates';

export interface NavItem {
  id: NavSectionId;
  label: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: '首页', group: '学习总览', icon: Home },
  { id: 'onboarding', label: '新手入门', group: '学习总览', icon: Compass },
  { id: 'roadmap', label: '学习路线', group: '学习总览', icon: Layers },
  { id: 'courses', label: '课程中心', group: '核心技能', icon: BookOpen },
  { id: 'sheet-builder', label: '表格制作', group: '核心技能', icon: Table2 },
  { id: 'functions', label: '函数百科', group: '核心技能', icon: BookMarked },
  { id: 'formula-combos', label: '函数组合训练', group: '核心技能', icon: Sparkles },
  { id: 'analytics', label: '数据分析', group: '核心技能', icon: BarChart3 },
  { id: 'apps-script', label: 'Apps Script学院', group: '自动化与AI', icon: Code2 },
  { id: 'appsheet', label: 'AppSheet学院', group: '自动化与AI', icon: Smartphone },
  { id: 'forms', label: 'Google Forms学院', group: '自动化与AI', icon: ClipboardList },
  { id: 'ai-tutor', label: 'AI智能老师', group: '自动化与AI', icon: Bot },
  { id: 'practice', label: '互动练习', group: '刷题与实战', icon: FileSpreadsheet },
  { id: 'daily-challenge', label: '每日挑战', group: '刷题与实战', icon: Flame },
  { id: 'question-bank', label: '题库中心', group: '刷题与实战', icon: Database },
  { id: 'exams', label: '考试中心', group: '刷题与实战', icon: GraduationCap },
  { id: 'projects', label: '项目实战', group: '刷题与实战', icon: Briefcase },
  { id: 'templates', label: '模板资源库', group: '刷题与实战', icon: FolderKanban },
  { id: 'mistakes', label: '错题本', group: '个人档案', icon: AlertCircle },
  { id: 'history', label: '学习记录', group: '个人档案', icon: History },
  { id: 'profile', label: '个人中心', group: '个人档案', icon: User },
  { id: 'admin', label: '管理后台', group: '个人档案', icon: Settings },
];

const DAILY_TASKS = [
  { id: 'task-read-1', title: '阅读 1 节结构化课程并打卡', target: 'courses' as NavSectionId },
  { id: 'task-fn-1', title: '在函数百科查询并收藏 1 个新函数', target: 'functions' as NavSectionId },
  { id: 'task-daily-1', title: '完成 1 次每日挑战或互动练习', target: 'daily-challenge' as NavSectionId },
  { id: 'task-lab-1', title: '在表格制作或脚本实验室运行实操', target: 'sheet-builder' as NavSectionId },
];

interface LayoutShellProps {
  state: AcademyState;
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onToggleDailyTask: (taskId: string) => void;
  geminiConfigured: boolean | null;
  onQuickSelectFunction: (fnId: string) => void;
  onQuickSelectProject: (projId: string) => void;
  children: React.ReactNode;
}

export const LayoutShell: React.FC<LayoutShellProps> = ({
  state,
  activeSection,
  onNavigate,
  onToggleDailyTask,
  geminiConfigured,
  onQuickSelectFunction,
  onQuickSelectProject,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progressDrawerOpen, setProgressDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const groups = ['学习总览', '核心技能', '自动化与AI', '刷题与实战', '个人档案'];

  const totalLessons = LESSONS.length;
  const completedCount = state.progress.completedLessonIds.length;
  const progressPct = Math.min(100, Math.round((completedCount / totalLessons) * 100));

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{ type: string; title: string; sub: string; action: () => void }> = [];

    for (const fn of SHEET_FUNCTIONS) {
      if (fn.name.toLowerCase().includes(q) || fn.purposeZh.toLowerCase().includes(q) || fn.category.includes(q)) {
        results.push({
          type: '函数',
          title: fn.name,
          sub: `${fn.category} · ${fn.purposeZh.slice(0, 28)}...`,
          action: () => {
            onQuickSelectFunction(fn.id);
            onNavigate('functions');
            setSearchQuery('');
          },
        });
      }
    }

    for (const c of [...COURSES, ...state.customCourses]) {
      if (c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)) {
        results.push({
          type: '课程',
          title: c.title,
          sub: c.stageTitle,
          action: () => {
            onNavigate('courses');
            setSearchQuery('');
          },
        });
      }
    }

    for (const p of CAPSTONE_PROJECTS) {
      if (p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) {
        results.push({
          type: '项目',
          title: p.title,
          sub: `${p.difficulty} · ${p.stageRange}`,
          action: () => {
            onQuickSelectProject(p.id);
            onNavigate('projects');
            setSearchQuery('');
          },
        });
      }
    }

    for (const nav of NAV_ITEMS) {
      if (nav.label.toLowerCase().includes(q)) {
        results.push({
          type: '栏目',
          title: nav.label,
          sub: nav.group,
          action: () => {
            onNavigate(nav.id);
            setSearchQuery('');
          },
        });
      }
    }

    return results.slice(0, 8);
  }, [searchQuery, state.customCourses, onNavigate, onQuickSelectFunction, onQuickSelectProject]);

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label ?? '首页';

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            setMobileMenuOpen(false);
          }}
          className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              CS
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-900 truncate">云表学院</div>
              <div className="text-[11px] text-slate-500 truncate">CloudSheet Academy</div>
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 text-slate-500 hover:text-slate-900 rounded-md"
          aria-label="关闭导航菜单"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5" aria-label="学院主导航">
        {groups.map((group) => (
          <div key={group}>
            <div className="px-2.5 mb-1.5 text-[11px] font-semibold text-slate-400 tracking-wide">
              {group}
            </div>
            <div className="space-y-0.5">
              {NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 text-sm rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white font-medium'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                    {item.id === 'mistakes' && state.mistakeIds.length > 0 && (
                      <span
                        className={`ml-auto text-xs tabular-nums ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {state.mistakeIds.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3.5 border-t border-slate-200 bg-slate-50/70">
        <div className="text-xs font-medium text-slate-700">当前运行模式：本地演示模式</div>
        <div className="text-[11px] text-slate-500 mt-0.5">
          未连接 Firebase 云同步 · 进度保存在本机浏览器
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          AI 老师：
          {geminiConfigured === null
            ? '检测服务状态中'
            : geminiConfigured
            ? '服务端 Gemini 已就绪'
            : '未配置密钥（说明模式）'}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Center Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              aria-label="打开导航栏"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 whitespace-nowrap shrink-0">
              <span>云表学院</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900">{currentNavLabel}</span>
            </div>
            <div className="sm:hidden font-semibold text-sm text-slate-900 truncate">
              {currentNavLabel}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索函数（如 XLOOKUP、QUERY）、课程或项目..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-100 border border-transparent rounded-lg focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-30">
                {searchResults.map((res, idx) => (
                  <button
                    key={`${res.type}-${idx}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      res.action();
                    }}
                    className="w-full text-left px-4 py-2.5 hover:bg-slate-50 border-b last:border-b-0 border-slate-100 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{res.title}</div>
                      <div className="text-xs text-slate-500 truncate">{res.sub}</div>
                    </div>
                    <span className="text-xs text-blue-600 font-medium shrink-0">{res.type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right User Center & Progress Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setProgressDrawerOpen(true)}
              className="xl:hidden px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors tabular-nums whitespace-nowrap shrink-0"
            >
              进度 {progressPct}%
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <div className="w-7 h-7 rounded-md bg-gradient-to-br from-blue-600 to-violet-600 text-white text-xs font-semibold flex items-center justify-center">
                {state.currentUser.name.slice(0, 1)}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-slate-900 leading-tight">
                  {state.currentUser.name}
                </div>
                <div className="text-[11px] text-slate-500 leading-tight tabular-nums">
                  {state.currentUser.level} · {state.currentUser.xp} XP
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* Main Content + Right Rail */}
        <div className="flex-1 flex min-w-0">
          <div className="flex-1 min-w-0 flex flex-col">
            <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
              {children}
            </main>

            <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 lg:px-8 py-5 mt-8">
              <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
                <div>
                  <span className="font-semibold text-slate-700">云表学院</span> · 从零基础到自动化办公系统开发专家
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <button type="button" onClick={() => onNavigate('onboarding')} className="hover:text-blue-600">
                    新手入门
                  </button>
                  <button type="button" onClick={() => onNavigate('roadmap')} className="hover:text-blue-600">
                    八阶段路线
                  </button>
                  <button type="button" onClick={() => onNavigate('functions')} className="hover:text-blue-600">
                    函数百科
                  </button>
                  <button type="button" onClick={() => onNavigate('projects')} className="hover:text-blue-600">
                    项目实战
                  </button>
                  <button type="button" onClick={() => onNavigate('ai-tutor')} className="hover:text-blue-600">
                    AI智能老师
                  </button>
                </div>
              </div>
            </footer>
          </div>

          {/* Right Learning Progress & Daily Tasks Rail (Desktop XL) */}
          <aside className="hidden xl:block w-80 shrink-0 border-l border-slate-200 bg-white p-5 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-900">学习总进度</h2>
                <span className="text-sm font-semibold text-blue-600 tabular-nums">{progressPct}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>已完成 {completedCount}/{totalLessons} 课时</span>
                <span>连续学习 {state.currentUser.streakDays} 天</span>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-slate-900">每日学习任务</h2>
                <span className="text-xs text-slate-500 tabular-nums">
                  {state.progress.completedDailyTaskIds.length}/{DAILY_TASKS.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {DAILY_TASKS.map((task) => {
                  const done = state.progress.completedDailyTaskIds.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleDailyTask(task.id)}
                        className={`mt-0.5 shrink-0 ${done ? 'text-blue-600' : 'text-slate-300 hover:text-slate-500'}`}
                        aria-label={`切换任务状态：${task.title}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate(task.target)}
                        className={`text-left text-xs leading-relaxed ${
                          done ? 'line-through text-slate-400' : 'text-slate-700 hover:text-blue-600'
                        }`}
                      >
                        {task.title}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-2.5">
              <h2 className="text-sm font-semibold text-slate-900">能力数据摘要</h2>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">已获证书</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                    {state.certificates.length}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">待攻克错题</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                    {state.mistakeIds.length}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">收藏知识点</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                    {state.favorites.length}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[11px] text-slate-500">完成项目</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                    {state.progress.completedProjectIds.length}/10
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <button
                type="button"
                onClick={() => onNavigate('ai-tutor')}
                className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-medium hover:opacity-95 transition-opacity flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Bot className="w-4 h-4" />
                <span>向 AI 智能老师提问</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="w-full mt-2 py-2 px-4 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-violet-600" />
                <span>参加阶段认证考试</span>
              </button>
            </div>
          </aside>
        </div>

        {/* Mobile / Tablet Progress & Tasks Drawer */}
        {progressDrawerOpen && (
          <div className="fixed inset-0 z-50 xl:hidden flex justify-end">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setProgressDrawerOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-80 max-w-[90vw] h-full bg-white z-10 p-5 overflow-y-auto space-y-6 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <h2 className="text-sm font-bold text-slate-900">学习进度与每日任务</h2>
                <button
                  type="button"
                  onClick={() => setProgressDrawerOpen(false)}
                  className="p-1 text-slate-500 hover:text-slate-900 rounded"
                  aria-label="关闭进度面板"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-slate-600">课程总进度</span>
                  <span className="text-sm font-bold text-blue-600 tabular-nums">{progressPct}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-violet-600"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-slate-500 tabular-nums">
                  已完成 {completedCount}/{totalLessons} 课时 · 连续学习 {state.currentUser.streakDays} 天
                </div>
              </div>
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-slate-700">每日学习任务</div>
                {DAILY_TASKS.map((task) => {
                  const done = state.progress.completedDailyTaskIds.includes(task.id);
                  return (
                    <div key={task.id} className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200">
                      <button
                        type="button"
                        onClick={() => onToggleDailyTask(task.id)}
                        className={`mt-0.5 shrink-0 ${done ? 'text-blue-600' : 'text-slate-300'}`}
                        aria-label={`切换任务状态：${task.title}`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(task.target);
                          setProgressDrawerOpen(false);
                        }}
                        className={`text-left text-xs leading-relaxed ${done ? 'line-through text-slate-400' : 'text-slate-700'}`}
                      >
                        {task.title}
                      </button>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('ai-tutor');
                  setProgressDrawerOpen(false);
                }}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-medium"
              >
                向 AI 智能老师提问
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
