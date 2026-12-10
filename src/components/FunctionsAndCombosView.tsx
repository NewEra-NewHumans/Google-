import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Search, Sparkles } from 'lucide-react';
import { AcademyState, FunctionCategory, SheetFunction, SkillLevel } from '../types/academy';
import { FORMULA_COMBOS, SHEET_FUNCTIONS } from '../data/functions';

const ALL_CATEGORIES: Array<FunctionCategory | '全部'> = [
  '全部',
  '数学',
  '统计',
  '逻辑',
  '文本',
  '日期时间',
  '查找引用',
  '数组',
  '数据库',
  '信息',
  '财务',
  '工程',
];

interface FunctionsAndCombosViewProps {
  section: 'functions' | 'formula-combos';
  state: AcademyState;
  initialFunctionId?: string | null;
  onToggleFavorite: (itemType: 'function', itemId: string, title: string) => void;
}

export const FunctionsAndCombosView: React.FC<FunctionsAndCombosViewProps> = ({
  section,
  state,
  initialFunctionId,
  onToggleFavorite,
}) => {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<FunctionCategory | '全部'>('全部');
  const [levelFilter, setLevelFilter] = useState<SkillLevel | '全部'>('全部');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedFnId, setSelectedFnId] = useState<string>(initialFunctionId || SHEET_FUNCTIONS[0].id);
  const [quizInput, setQuizInput] = useState('');
  const [quizResult, setQuizResult] = useState<string | null>(null);

  const [selectedComboId, setSelectedComboId] = useState<string>(FORMULA_COMBOS[0].id);

  useEffect(() => {
    if (initialFunctionId) {
      setSelectedFnId(initialFunctionId);
    }
  }, [initialFunctionId]);

  const filteredFunctions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SHEET_FUNCTIONS.filter((fn) => {
      if (catFilter !== '全部' && fn.category !== catFilter) return false;
      if (levelFilter !== '全部' && fn.difficulty !== levelFilter) return false;
      if (onlyFavorites && !state.favorites.some((f) => f.itemType === 'function' && f.itemId === fn.id)) {
        return false;
      }
      if (q && !fn.name.toLowerCase().includes(q) && !fn.purposeZh.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [search, catFilter, levelFilter, onlyFavorites, state.favorites]);

  const activeFn: SheetFunction = useMemo(
    () =>
      filteredFunctions.find((f) => f.id === selectedFnId) ??
      SHEET_FUNCTIONS.find((f) => f.id === selectedFnId) ??
      SHEET_FUNCTIONS[0],
    [filteredFunctions, selectedFnId],
  );

  if (section === 'formula-combos') {
    const activeCombo = FORMULA_COMBOS.find((c) => c.id === selectedComboId) ?? FORMULA_COMBOS[0];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="text-xs font-medium text-blue-600">函数融会贯通训练营</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">多函数组合实战：从单一公式到系统级解法</h1>
          <p className="text-sm text-slate-600 mt-1.5">
            每组训练均包含渐进式阶梯路径与 3 个真实业务案例，严格遵循“需求分析 → 函数选型 → 编写公式 → 避坑纠错 → 性能优化”五步工程思维。
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {FORMULA_COMBOS.map((combo) => (
              <button
                key={combo.id}
                type="button"
                onClick={() => setSelectedComboId(combo.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors whitespace-nowrap ${
                  activeCombo.id === combo.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {combo.title.split('：')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Progression Ladder */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">{activeCombo.title}</h2>
            <span className="text-xs text-slate-500">
              难度：{activeCombo.difficulty} · 涉及函数：{activeCombo.functionsUsed.join(' + ')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {activeCombo.progression.map((step, i) => (
              <div key={step} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-blue-600 tabular-nums">阶梯 0{i + 1}</div>
                <div className="text-sm font-medium text-slate-800 mt-1">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Business Cases */}
        <div className="space-y-4">
          {activeCombo.cases.map((cs) => (
            <div key={cs.businessName} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-600 shrink-0" />
                <h3 className="text-base font-bold text-slate-900">{cs.businessName}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-semibold text-slate-500">1. 业务需求分析</div>
                  <div className="mt-1 text-slate-800">{cs.requirement}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-semibold text-slate-500">2. 函数选型依据</div>
                  <div className="mt-1 text-slate-800">{cs.functionChoiceReason}</div>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">3. 完整组合公式</div>
                <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
                  {cs.formula}
                </pre>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-xl border border-slate-200">
                  <div className="text-xs font-semibold text-rose-600">4. 常见错误检查</div>
                  <div className="mt-1 text-slate-700">{cs.errorCheck}</div>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200">
                  <div className="text-xs font-semibold text-emerald-700">5. 性能与可维护性优化</div>
                  <div className="mt-1 text-slate-700">{cs.optimization}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Function Encyclopedia View
  const isFav = state.favorites.some((f) => f.itemType === 'function' && f.itemId === activeFn.id);

  const handleCheckQuiz = () => {
    const val = quizInput.trim().toLowerCase();
    if (!val) {
      setQuizResult('请先输入你的答案。');
      return;
    }
    const ok = activeFn.quiz.expectedKeywords.every((kw) => val.includes(kw.toLowerCase()));
    setQuizResult(
      ok
        ? `正确！参考答案：${activeFn.quiz.answer}`
        : `尚未完全命中关键要素（${activeFn.quiz.expectedKeywords.join('、')}）。参考答案：${activeFn.quiz.answer}`,
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Google Sheets 官方函数百科</h1>
            <p className="text-sm text-slate-600 mt-1">
              覆盖数学、统计、逻辑、文本、日期时间、查找引用、数组、数据库、信息、财务、工程 11 大官方分类，纯正 Google Sheets 语法。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 whitespace-nowrap ${
              onlyFavorites
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>仅看已收藏 ({state.favorites.filter((f) => f.itemType === 'function').length})</span>
          </button>
        </div>

        {/* Search + Level */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="输入函数名或中文用途搜索，如 QUERY、查找、去重..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg">
            {(['全部', '零基础', '初级', '中级', '高级', '专家级'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevelFilter(lv)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                  levelFilter === lv ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        {/* 11 Category Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                catFilter === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden">
          {filteredFunctions.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">
              未找到匹配函数，请放宽筛选条件。
            </div>
          ) : (
            filteredFunctions.map((fn) => {
              const active = fn.id === activeFn.id;
              return (
                <button
                  key={fn.id}
                  type="button"
                  onClick={() => {
                    setSelectedFnId(fn.id);
                    setQuizInput('');
                    setQuizResult(null);
                  }}
                  className={`w-full text-left p-4 transition-colors ${
                    active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-sm font-bold ${active ? 'text-blue-700' : 'text-slate-900'}`}>
                      {fn.name}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {fn.category} · {fn.difficulty}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 mt-1 line-clamp-2">{fn.purposeZh}</div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Card */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="text-xs text-slate-500">
                分类：{activeFn.category} · 难度：{activeFn.difficulty}
              </div>
              <h2 className="text-2xl font-bold font-mono text-slate-900 mt-1">{activeFn.name}</h2>
              <p className="text-sm text-slate-700 mt-1.5">{activeFn.purposeZh}</p>
            </div>
            <button
              type="button"
              onClick={() => onToggleFavorite('function', activeFn.id, activeFn.name)}
              className={`px-3.5 py-2 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                isFav
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isFav ? '已收藏' : '收藏函数'}</span>
            </button>
          </div>

          {/* Syntax & Params */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">标准语法与参数解释</h3>
            <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
              {activeFn.syntax}
            </div>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {activeFn.params.map((p) => (
                <div key={p.name} className="px-4 py-2.5 text-sm flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 bg-white">
                  <div className="font-mono text-xs font-semibold text-blue-700 sm:w-36 shrink-0">
                    {p.name} ({p.required ? '必填' : '可选'})
                  </div>
                  <div className="text-xs text-slate-600">{p.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Basic & Advanced Cases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-500">基础案例：{activeFn.basicCase.title}</div>
              <div className="font-mono text-xs text-slate-900 bg-white p-2.5 rounded border border-slate-200 overflow-x-auto">
                {activeFn.basicCase.formula}
              </div>
              <div className="text-xs text-slate-600">返回结果：{activeFn.basicCase.result}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-500">进阶案例：{activeFn.advancedCase.title}</div>
              <div className="font-mono text-xs text-slate-900 bg-white p-2.5 rounded border border-slate-200 overflow-x-auto">
                {activeFn.advancedCase.formula}
              </div>
              <div className="text-xs text-slate-600">返回结果：{activeFn.advancedCase.result}</div>
            </div>
          </div>

          {/* Real Office Case */}
          <div className="p-4 rounded-xl border border-slate-200 space-y-2">
            <div className="text-xs font-semibold text-blue-600">真实办公场景应用</div>
            <div className="text-sm text-slate-800">{activeFn.officeCase.scenario}</div>
            <div className="font-mono text-xs bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto">
              {activeFn.officeCase.formula}
            </div>
            <div className="text-xs text-slate-600">{activeFn.officeCase.explanation}</div>
          </div>

          {/* Errors & Combo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-rose-600">常见错误与修复</div>
              {activeFn.commonErrors.map((err, i) => (
                <div key={i} className="text-xs space-y-1">
                  <div className="font-semibold text-slate-900">现象：{err.code}</div>
                  <div className="text-slate-600">原因：{err.reason}</div>
                  <div className="text-emerald-700 font-medium">修复：{err.fix}</div>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-violet-700">推荐组合公式：{activeFn.comboFormula.title}</div>
              <div className="font-mono text-xs bg-slate-50 p-2.5 rounded border border-slate-200 overflow-x-auto">
                {activeFn.comboFormula.formula}
              </div>
              <div className="text-xs text-slate-600">{activeFn.comboFormula.note}</div>
            </div>
          </div>

          {/* Mini Quiz */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>随堂小测验</span>
            </div>
            <div className="text-sm text-slate-700">{activeFn.quiz.question}</div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={quizInput}
                onChange={(e) => setQuizInput(e.target.value)}
                placeholder="输入公式或关键词..."
                className="flex-1 min-w-[200px] px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              <button
                type="button"
                onClick={handleCheckQuiz}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
              >
                提交检查
              </button>
            </div>
            {quizResult && <div className="text-xs text-slate-800 font-medium">{quizResult}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};
