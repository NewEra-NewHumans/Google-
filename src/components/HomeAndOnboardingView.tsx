import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Compass, Film, Layers, Play, PlayCircle, Sparkles, Table2 } from 'lucide-react';
import { AcademyState, NavSectionId } from '../types/academy';
import { COURSES, LEARNING_STAGES, LESSONS } from '../data/curriculum';
import { SHEET_FUNCTIONS } from '../data/functions';
import { CAPSTONE_PROJECTS } from '../data/projectsAndTemplates';
import { AnimatedTutorialPlayer } from './AnimatedTutorialPlayer';

interface HomeAndOnboardingViewProps {
  section: 'home' | 'onboarding' | 'roadmap';
  state: AcademyState;
  onNavigate: (id: NavSectionId) => void;
  onOpenStageCourse: (stageNumber: number) => void;
  onOpenLesson?: (lessonId: string) => void;
}

const DEMO_LESSON_TABS = [
  { id: 'lesson-1-1', label: '01 认识网格与录入' },
  { id: 'lesson-1-2', label: '02 冻结行与筛选器' },
  { id: 'lesson-2-1', label: '03 下拉验证与预警' },
  { id: 'lesson-3-1', label: '04 SUMIFS 多条件统计' },
  { id: 'lesson-4-1', label: '05 QUERY 动态看板' },
  { id: 'lesson-6-1', label: '06 Apps Script 自动写回' },
];

export const HomeAndOnboardingView: React.FC<HomeAndOnboardingViewProps> = ({
  section,
  state,
  onNavigate,
  onOpenStageCourse,
  onOpenLesson,
}) => {
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [practiceCellInput, setPracticeCellInput] = useState('');
  const [practiceChecked, setPracticeChecked] = useState(false);
  const [homeDemoLessonId, setHomeDemoLessonId] = useState('lesson-1-1');

  if (section === 'home') {
    const completedLessons = state.progress.completedLessonIds.length;
    const totalLessons = LESSONS.length;

    return (
      <div className="space-y-8">
        {/* Hero Split */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-medium text-blue-600 mb-2">
                CloudSheet Academy · 从零基础到自动化办公系统开发专家
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                系统掌握 Google 表格与企业办公自动化开发
              </h1>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                专为中文学习者打造的全链路实战平台。从认识单元格与基本排版起步，逐级进阶至
                QUERY 动态看板、Apps Script 脚本自动化、AppSheet 无代码移动应用与 AI 办公协同。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('onboarding')}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold hover:opacity-95 transition-opacity inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4" />
                <span>零基础立即入门</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sheet-builder')}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Table2 className="w-4 h-4 text-blue-600" />
                <span>打开表格沙盒演练</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-tutor')}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span>向 AI 老师提问</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100">
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/hero_academy_workspace_1796907626685.jpg`}
              alt="云表学院云端工作台视觉图"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* 4-Column KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">八阶段完整体系</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {completedLessons} / {totalLessons} 课
            </div>
            <div className="mt-1 text-xs text-blue-600">零基础直达企业系统交付</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">真实函数百科</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {SHEET_FUNCTIONS.length} 个精讲
            </div>
            <div className="mt-1 text-xs text-slate-600">覆盖 11 大官方分类</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">企业实战项目</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {CAPSTONE_PROJECTS.length} 套方案
            </div>
            <div className="mt-1 text-xs text-slate-600">考勤 / 进销存 / CRM / 审批</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">当前学习等级</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {state.currentUser.level}
            </div>
            <div className="mt-1 text-xs text-violet-600 tabular-nums">累计 {state.currentUser.xp} XP</div>
          </div>
        </section>

        {/* Featured 8 Stages Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">八阶段递进式学习路线</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                按阶段点击直达对应实战课程，系统追踪每一步学习成果
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>查看完整路线图</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEARNING_STAGES.map((stage) => {
              const stageCourse = COURSES.find((c) => c.stageNumber === stage.stageNumber);
              const stageLessonIds = stageCourse?.lessonIds ?? [];
              const stageDone = stageLessonIds.filter((id) =>
                state.progress.completedLessonIds.includes(id),
              ).length;
              return (
                <div
                  key={stage.stageNumber}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {stage.level} · {stage.englishTitle}
                      </span>
                      <span className="tabular-nums font-medium text-blue-600">
                        {stageDone}/{stageLessonIds.length} 完成
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900">{stage.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{stage.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      阶段产出：{stage.milestoneOutput}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenStageCourse(stage.stageNumber)}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                    >
                      <span>进入学习</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Animated Tutorial Showcase + Quick Lesson Launch */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Film className="w-5 h-5 text-blue-600" />
                <span>精选课程教程与交互动画演示</span>
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                每节正式课都内置逐步动画演示与 9 段式中文手把手教程，点击下方卡片可直达学习
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>全部 {LESSONS.length} 节课程与动画</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {DEMO_LESSON_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setHomeDemoLessonId(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  homeDemoLessonId === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatedTutorialPlayer
            lessonId={homeDemoLessonId}
            title="首页快速体验：动画操作教程"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LESSONS.slice(0, 6).map((lesson) => {
              const done = state.progress.completedLessonIds.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>第 {lesson.stageNumber} 阶段 · {lesson.level}</span>
                      <span className="tabular-nums">{lesson.durationMinutes} 分钟</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1.5">{lesson.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{lesson.explanation}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-blue-600">
                      {done ? '已完成学习' : '含动画演示 + 实操练习'}
                    </span>
                    <button
                      type="button"
                      onClick={() => (onOpenLesson ? onOpenLesson(lesson.id) : onOpenStageCourse(lesson.stageNumber))}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-blue-600 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>进入本课</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Labs + Instructor Credibility */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">四大交互实验室，边学边写立即验证</h2>
            <p className="text-sm text-slate-600">
              拒绝纯背诵！直接在网页内体验真实表格公式求值、沙盒化 Apps Script 代码调试、AppSheet 建模与题库评分。
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('sheet-builder')}
                className="text-left p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 transition-colors"
              >
                <Table2 className="w-5 h-5 text-blue-600 mb-2" />
                <div className="font-semibold text-sm text-slate-900">实时电子表格沙盒</div>
                <div className="text-xs text-slate-500 mt-1">支持 =SUM / IF / SUMIFS / XLOOKUP</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('apps-script')}
                className="text-left p-4 rounded-xl border border-slate-200 hover:border-violet-400 hover:bg-violet-50/30 transition-colors"
              >
                <Code2 className="w-5 h-5 text-violet-600 mb-2" />
                <div className="font-semibold text-sm text-slate-900">Apps Script 安全沙盒</div>
                <div className="text-xs text-slate-500 mt-1">虚拟 SpreadsheetApp 读写与日志调试</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('formula-combos')}
                className="text-left p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 transition-colors"
              >
                <Layers className="w-5 h-5 text-blue-600 mb-2" />
                <div className="font-semibold text-sm text-slate-900">函数融会贯通训练营</div>
                <div className="text-xs text-slate-500 mt-1">拆解真实需求到组合公式优化</div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="text-left p-4 rounded-xl border border-slate-200 hover:border-violet-400 hover:bg-violet-50/30 transition-colors"
              >
                <BookOpen className="w-5 h-5 text-violet-600 mb-2" />
                <div className="font-semibold text-sm text-slate-900">7 大题型互动评分</div>
                <div className="text-xs text-slate-500 mt-1">答错先给提示再引导，自动入错题本</div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4">
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/avatar_instructor_lead_1796907625731.jpg`}
                  alt="学院首席架构导师头像"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <div className="text-xs text-blue-600 font-medium">首席课程架构师</div>
                  <div className="text-base font-bold text-slate-900">陈明远 · 企业自动化顾问</div>
                  <div className="text-xs text-slate-500 mt-0.5">12 年 Google Workspace 与 BI 系统实施经验</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                “学习 Google 表格不需要死记几百个冷门功能。只要建立一维数据思维，掌握 15 个核心函数、学会 QUERY 与 ARRAYFORMULA，再加上基础的 Apps Script 与 AppSheet，你就能替代市面上 80% 的高价定制管理软件。”
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">支持 10 套企业项目实战蓝图</span>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
              >
                浏览 10 大实战项目 →
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (section === 'onboarding') {
    const steps = [
      {
        title: '第一步：认识云端表格的核心概念',
        body: 'Google Sheets 不需要安装软件，在浏览器里打开即用，每次敲击键盘都会自动保存。整份文件叫「工作簿」，底部的分页叫「工作表」，纵列用英文字母 A/B/C，横行用数字 1/2/3，交叉点就是「单元格」（例如 C4）。',
        tip: '记住口诀：先字母（列），后数字（行）。',
      },
      {
        title: '第二步：建立“一行一条记录”的黄金习惯',
        body: '第 1 行写清晰的表头（如：日期、品名、金额），从第 2 行起每行只记录一笔完整业务。不要为了好看在表头乱合并单元格，也不要把“100元”连汉字一起输进数字格——只输 100。',
        tip: '规范的底表是后面使用排序、筛选、数据透视表与 QUERY 函数的前提。',
      },
      {
        title: '第三步：输入你的第一条自动化公式',
        body: '点击任意空白单元格，先敲入英文等号 `=`，接着输入 `=SUM(C2:C5)` 并按回车，表格就会自动把 C2 到 C5 的数字加起来！无论上面数字怎么改，结果都会瞬间跟着变。',
        tip: '所有公式一律以英文半角等号 `=` 开头。',
      },
    ];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="text-xs font-medium text-blue-600">完全零基础 · 10 分钟看懂核心概念</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">新手入门向导：从零认识 Google 表格</h1>
          <p className="text-sm text-slate-600 mt-2">
            即使从来没用过 Excel 或电子表格，只需按下面 3 个步骤，你也能立刻看懂坐标并写出第一条自动求和公式。
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {steps.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                onClick={() => setOnboardingStep(idx)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  onboardingStep === idx
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {idx + 1}. {s.title.split('：')[1]}
              </button>
            ))}
          </div>

          <div className="mt-6 p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <h2 className="text-lg font-bold text-slate-900">{steps[onboardingStep].title}</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{steps[onboardingStep].body}</p>
            <div className="text-xs font-medium text-blue-700 pt-2 border-t border-slate-200">
              实用口诀：{steps[onboardingStep].tip}
            </div>
          </div>
        </div>

        {/* Onboarding Step-by-Step Animated Tutorial */}
        <AnimatedTutorialPlayer
          lessonId="lesson-1-1"
          title="零基础动画演示：跟着光标一步步填好第一张表"
        />

        {/* Mini Interactive Grid Orientation Check */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">交互小测验：看图认坐标</h2>
          <p className="text-sm text-slate-600">观察下方迷你表格，请问数值「260」所在的单元格坐标是什么？</p>
          <div className="overflow-x-auto">
            <table className="w-full max-w-lg border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-slate-100 text-slate-600">
                  <th className="border border-slate-300 px-3 py-2 w-12 text-center"></th>
                  <th className="border border-slate-300 px-4 py-2 text-center font-semibold">A</th>
                  <th className="border border-slate-300 px-4 py-2 text-center font-semibold">B</th>
                  <th className="border border-slate-300 px-4 py-2 text-center font-semibold">C</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-300 bg-slate-100 text-center font-semibold text-slate-600">1</td>
                  <td className="border border-slate-300 px-4 py-2 font-medium">商品</td>
                  <td className="border border-slate-300 px-4 py-2 font-medium">单价</td>
                  <td className="border border-slate-300 px-4 py-2 font-medium">数量</td>
                </tr>
                <tr>
                  <td className="border border-slate-300 bg-slate-100 text-center font-semibold text-slate-600">2</td>
                  <td className="border border-slate-300 px-4 py-2">键盘</td>
                  <td className="border border-slate-300 px-4 py-2 bg-blue-50 text-blue-800 font-bold">260</td>
                  <td className="border border-slate-300 px-4 py-2">3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={practiceCellInput}
              onChange={(e) => {
                setPracticeCellInput(e.target.value);
                setPracticeChecked(false);
              }}
              placeholder="输入坐标，例如 A1"
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm w-44 focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={() => setPracticeChecked(true)}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
            >
              检查答案
            </button>
            {practiceChecked && (
              <span
                className={`text-sm font-medium ${
                  practiceCellInput.trim().toUpperCase() === 'B2' ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {practiceCellInput.trim().toUpperCase() === 'B2'
                  ? '回答正确！260 位于第 B 列、第 2 行，即 B2。'
                  : '再核对一下：先看顶部列字母（B），再看左侧行号（2）。'}
              </span>
            )}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenStageCourse(1)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              <span>开始第一阶段正式课程</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('sheet-builder')}
              className="px-4 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 whitespace-nowrap"
            >
              去表格制作沙盒动手试试
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Roadmap Section
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <div className="text-xs font-medium text-blue-600">8-Stage Curriculum Architecture</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">八阶段全栈成长学习路线</h1>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            每个阶段均配有明确能力目标、操作级课程讲解、互动题库校验与可落地业务作品，确保学完即用、稳步晋升自动化系统架构师。
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[190px] bg-slate-100">
          <img
            src={`${import.meta.env.BASE_URL}src/assets/images/stage_automation_blueprint_1796907626902.jpg`}
            alt="Google Workspace自动化体系架构图"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="space-y-4">
        {LEARNING_STAGES.map((stage) => {
          const stageCourse = COURSES.find((c) => c.stageNumber === stage.stageNumber);
          const stageLessons = LESSONS.filter((l) => l.stageNumber === stage.stageNumber);
          const doneCount = stageLessons.filter((l) =>
            state.progress.completedLessonIds.includes(l.id),
          ).length;

          return (
            <div key={stage.stageNumber} className="bg-white border border-slate-200 rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    {stage.level} · {stage.englishTitle} · 预计 {stageCourse?.estimatedHours ?? 4} 小时
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{stage.title}</h2>
                  <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">{stage.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenStageCourse(stage.stageNumber)}
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                >
                  学习本阶段课程 ({doneCount}/{stageLessons.length})
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-semibold text-slate-700 mb-2">核心技能清单</div>
                  <ul className="space-y-1.5">
                    {stage.keyTopics.map((topic) => (
                      <li key={topic} className="text-xs text-slate-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-slate-700">阶段实战里程碑产出</div>
                    <div className="text-sm font-medium text-slate-900 mt-1.5">{stage.milestoneOutput}</div>
                  </div>
                  <div className="mt-3 text-xs text-slate-500">
                    包含课时：{stageLessons.map((l) => l.title).join(' / ') || '综合实战演练'}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
