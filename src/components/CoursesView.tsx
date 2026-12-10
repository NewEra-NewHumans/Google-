import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, ChevronLeft, Clock, Film, HelpCircle, PlayCircle } from 'lucide-react';
import { AcademyState, Lesson, SkillLevel } from '../types/academy';
import { COURSES, LESSONS } from '../data/curriculum';
import { AnimatedTutorialPlayer } from './AnimatedTutorialPlayer';

interface CoursesViewProps {
  state: AcademyState;
  initialStageFilter: number | 'all';
  initialLessonId?: string | null;
  onClearQuickLesson?: () => void;
  onToggleCompleteLesson: (lessonId: string) => void;
  onToggleFavorite: (itemType: 'lesson', itemId: string, title: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  state,
  initialStageFilter,
  initialLessonId,
  onClearQuickLesson,
  onToggleCompleteLesson,
  onToggleFavorite,
}) => {
  const [stageFilter, setStageFilter] = useState<number | 'all'>(initialStageFilter);
  const [levelFilter, setLevelFilter] = useState<SkillLevel | '全部'>('全部');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(initialLessonId ?? null);
  const [showGuidedSolution, setShowGuidedSolution] = useState(false);
  const [independentAnswer, setIndependentAnswer] = useState('');
  const [independentFeedback, setIndependentFeedback] = useState<string | null>(null);

  useEffect(() => {
    setStageFilter(initialStageFilter);
    if (!initialLessonId) {
      setSelectedLessonId(null);
    }
  }, [initialStageFilter, initialLessonId]);

  useEffect(() => {
    if (initialLessonId) {
      setSelectedLessonId(initialLessonId);
      setShowGuidedSolution(false);
      setIndependentAnswer('');
      setIndependentFeedback(null);
    }
  }, [initialLessonId]);

  const allCourses = useMemo(
    () => [...COURSES, ...state.customCourses],
    [state.customCourses],
  );

  const filteredCourses = useMemo(() => {
    return allCourses.filter((c) => {
      if (stageFilter !== 'all' && c.stageNumber !== stageFilter) return false;
      if (levelFilter !== '全部' && c.level !== levelFilter) return false;
      return true;
    });
  }, [allCourses, stageFilter, levelFilter]);

  const activeLesson: Lesson | undefined = useMemo(
    () => LESSONS.find((l) => l.id === selectedLessonId),
    [selectedLessonId],
  );

  if (activeLesson) {
    const isCompleted = state.progress.completedLessonIds.includes(activeLesson.id);
    const isFav = state.favorites.some((f) => f.itemType === 'lesson' && f.itemId === activeLesson.id);

    const handleCheckIndependent = () => {
      const normalized = independentAnswer.trim().toLowerCase();
      if (!normalized) {
        setIndependentFeedback('请先输入你的答案再提交核对。');
        return;
      }
      const matched = normalized.includes(activeLesson.independentPractice.checkKeyword.toLowerCase());
      setIndependentFeedback(
        matched
          ? `回答准确！解析：${activeLesson.independentPractice.answerExplanation}`
          : `思路提示：再检查是否包含核心关键点「${activeLesson.independentPractice.checkKeyword}」。参考解析：${activeLesson.independentPractice.answerExplanation}`,
      );
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedLessonId(null);
              onClearQuickLesson?.();
              setShowGuidedSolution(false);
              setIndependentAnswer('');
              setIndependentFeedback(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>返回课程中心</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleFavorite('lesson', activeLesson.id, activeLesson.title)}
              className={`px-3.5 py-2 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap ${
                isFav
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>{isFav ? '已收藏课程' : '收藏本课'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleCompleteLesson(activeLesson.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap ${
                isCompleted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:opacity-95'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? '已完成学习（点击取消）' : '标记为已学完 (+50 XP)'}</span>
            </button>
          </div>
        </div>

        {/* Lesson Header & Objectives */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="text-xs text-slate-500">
            第 {activeLesson.stageNumber} 阶段 · {activeLesson.level} · 约 {activeLesson.durationMinutes} 分钟
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{activeLesson.title}</h1>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900 mb-2">1. 课程目标</h2>
            <ul className="space-y-1.5">
              {activeLesson.objectives.map((obj) => (
                <li key={obj} className="text-sm text-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Knowledge Explanation */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
          <h2 className="text-base font-bold text-slate-900">2. 零障碍知识讲解</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{activeLesson.explanation}</p>
        </div>

        {/* Interactive Animated Step-by-Step Visual Demonstration */}
        <AnimatedTutorialPlayer
          lessonId={activeLesson.id}
          title="本课动画操作演示（支持逐步播放）"
        />

        {/* 3. Exact Click-by-Click Steps */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">3. 菜单与点击操作步骤</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-50 text-left text-xs text-slate-500 border-b border-slate-200">
                  <th className="py-2.5 px-3 w-16">步骤</th>
                  <th className="py-2.5 px-3">操作动作</th>
                  <th className="py-2.5 px-3">点击位置与菜单名称</th>
                  <th className="py-2.5 px-3">输入内容</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeLesson.steps.map((s) => (
                  <tr key={s.step} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-semibold text-blue-600 tabular-nums">0{s.step}</td>
                    <td className="py-3 px-3 font-medium text-slate-900">{s.action}</td>
                    <td className="py-3 px-3 text-slate-600">{s.menuPath}</td>
                    <td className="py-3 px-3 font-mono text-xs text-slate-800">{s.inputValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4. Real Business Case */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">4. 真实办公案例</h2>
          <p className="text-sm text-slate-700">{activeLesson.realCase.scenario}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 border-collapse tabular-nums">
              <tbody>
                {activeLesson.realCase.tableSample.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx === 0 ? 'bg-slate-100 font-semibold text-slate-800' : 'bg-white'}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="border border-slate-200 px-3 py-2 font-mono text-xs">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            预期效果：{activeLesson.realCase.expectedOutcome}
          </div>
        </div>

        {/* 5 & 6. Guided + Independent Practice */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">5. 跟做练习（含提示与答案）</h2>
            <p className="text-sm text-slate-700">{activeLesson.guidedPractice.prompt}</p>
            <div className="text-xs text-slate-500">思考提示：{activeLesson.guidedPractice.hint}</div>
            <button
              type="button"
              onClick={() => setShowGuidedSolution((v) => !v)}
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm font-medium text-blue-600 hover:bg-blue-50 whitespace-nowrap"
            >
              {showGuidedSolution ? '收起参考答案' : '查看手把手解析'}
            </button>
            {showGuidedSolution && (
              <div className="p-3.5 rounded-lg bg-blue-50 text-sm text-slate-800 border border-blue-100">
                {activeLesson.guidedPractice.solution}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">6. 独立练习与答案解析</h2>
            <p className="text-sm text-slate-700">{activeLesson.independentPractice.prompt}</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={independentAnswer}
                onChange={(e) => setIndependentAnswer(e.target.value)}
                placeholder="输入你的作答结果..."
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              <button
                type="button"
                onClick={handleCheckIndependent}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                核对答案
              </button>
            </div>
            {independentFeedback && (
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800">
                {independentFeedback}
              </div>
            )}
          </div>
        </div>

        {/* 7 & 8. Common Errors & Extension */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">7. 新手常见错误与修复</h2>
            <div className="space-y-3">
              {activeLesson.commonErrors.map((err, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-sm">
                  <div className="font-semibold text-rose-700 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 shrink-0" />
                    <span>{err.error}</span>
                  </div>
                  <div className="text-slate-600 text-xs">原因：{err.cause}</div>
                  <div className="text-slate-800 text-xs font-medium">修复：{err.fix}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">8. 举一反三与效率技巧</h2>
            <ul className="space-y-2.5">
              {activeLesson.extensionTips.map((tip) => (
                <li key={tip} className="text-sm text-slate-700 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">课程中心</h1>
          <p className="text-sm text-slate-600 mt-1">
            所有课程均采用“目标 → 讲解 → 点击菜单步骤 → 案例 → 练习 → 纠错 → 举一反三”九段式教学结构
          </p>
        </div>
        <div className="text-sm font-semibold text-blue-600 tabular-nums shrink-0">
          已学完 {state.progress.completedLessonIds.length} / {LESSONS.length} 课时
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              stageFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            全部阶段
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStageFilter(n)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                stageFilter === n ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              阶段 {n}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          {(['全部', '零基础', '初级', '中级', '高级', '专家级'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevelFilter(lv)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                levelFilter === lv ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards */}
      <div className="space-y-4">
        {filteredCourses.map((course) => {
          const courseLessons = LESSONS.filter((l) => l.courseId === course.id);
          const doneCount = courseLessons.filter((l) =>
            state.progress.completedLessonIds.includes(l.id),
          ).length;

          return (
            <div key={course.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    {course.stageTitle} · {course.level} · 约 {course.estimatedHours} 小时
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mt-1">{course.title}</h2>
                  <p className="text-sm text-slate-600 mt-1">{course.subtitle}</p>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-sm font-semibold text-blue-600">
                    {doneCount}/{courseLessons.length} 课时完成
                  </div>
                </div>
              </div>

              {courseLessons.length > 0 ? (
                <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2">
                  {courseLessons.map((lesson) => {
                    const done = state.progress.completedLessonIds.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className="py-3 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${done ? 'text-emerald-600' : 'text-slate-300'}`}
                          />
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-slate-900 truncate">{lesson.title}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {lesson.durationMinutes} 分钟
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-blue-600 font-medium">
                                <Film className="w-3 h-3" /> 含动画演示
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{lesson.objectives[0]}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedLessonId(lesson.id)}
                          className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-blue-600 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>{done ? '复习课程' : '开始学习'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="pt-2 border-t border-slate-100 text-xs text-slate-500">
                  自定义课程框架已建立（由管理后台创建）。
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
