import React, { useMemo, useState } from 'react';
import { AlertCircle, Award, CheckCircle2, Flame, Lightbulb, RefreshCw, Shuffle } from 'lucide-react';
import { AcademyState, Question, QuestionType, SkillLevel } from '../types/academy';
import { QUESTIONS } from '../data/questions';

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  choice: '选择题',
  boolean: '判断题',
  fill: '填空题',
  'formula-write': '公式编写题',
  'formula-debug': '公式纠错题',
  script: '脚本编程题',
  practical: '综合实操题',
};

function checkAnswer(q: Question, userAnswer: string): boolean {
  const raw = userAnswer.trim();
  if (!raw) return false;
  if (q.options && q.options.length > 0) {
    return raw === q.correctAnswer;
  }
  const normalized = raw.replace(/\s+/g, '').toLowerCase();
  const targetNorm = q.correctAnswer.replace(/\s+/g, '').toLowerCase();
  if (normalized === targetNorm) return true;
  if (q.acceptedKeywords && q.acceptedKeywords.length > 0) {
    return q.acceptedKeywords.every((kw) => normalized.includes(kw.replace(/\s+/g, '').toLowerCase()));
  }
  return false;
}

interface PracticeAndExamsViewProps {
  section: 'practice' | 'daily-challenge' | 'question-bank' | 'exams' | 'mistakes';
  state: AcademyState;
  onRecordAttempt: (questionId: string, userAnswer: string, isCorrect: boolean, mode: 'practice' | 'daily' | 'exam') => void;
  onMarkMistakeResolved: (questionId: string) => void;
  onCompleteExam: (title: string, level: SkillLevel, score: number, total: number) => void;
}

export const PracticeAndExamsView: React.FC<PracticeAndExamsViewProps> = ({
  section,
  state,
  onRecordAttempt,
  onMarkMistakeResolved,
  onCompleteExam,
}) => {
  const allQuestions = useMemo(() => [...QUESTIONS, ...state.customQuestions], [state.customQuestions]);

  // Practice State
  const [levelFilter, setLevelFilter] = useState<SkillLevel | '全部'>('全部');
  const [typeFilter, setTypeFilter] = useState<QuestionType | '全部'>('全部');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  // Track wrong attempts on current question to enforce "hint first, then guide"
  const [wrongAttemptsOnCurrent, setWrongAttemptsOnCurrent] = useState(0);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'hint' | 'correct' | 'revealed'>('idle');

  // Exam State
  const [examLevel, setExamLevel] = useState<SkillLevel | '综合全阶'>('综合全阶');
  const [examStarted, setExamStarted] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, string>>({});
  const [examSubmitted, setExamSubmitted] = useState<{ score: number; total: number; passed: boolean } | null>(null);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (levelFilter !== '全部' && q.level !== levelFilter) return false;
      if (typeFilter !== '全部' && q.type !== typeFilter) return false;
      return true;
    });
  }, [allQuestions, levelFilter, typeFilter]);

  const dailyQuestions = useMemo(() => {
    const daySeed = new Date().getDate();
    const list: Question[] = [];
    for (let i = 0; i < Math.min(3, allQuestions.length); i++) {
      list.push(allQuestions[(daySeed + i * 3) % allQuestions.length]);
    }
    return list;
  }, [allQuestions]);

  const mistakeQuestions = useMemo(
    () => allQuestions.filter((q) => state.mistakeIds.includes(q.id)),
    [allQuestions, state.mistakeIds],
  );

  const examPool = useMemo(() => {
    if (examLevel === '综合全阶') return allQuestions.slice(0, 8);
    const matched = allQuestions.filter((q) => q.level === examLevel);
    return matched.length > 0 ? matched : allQuestions.slice(0, 5);
  }, [allQuestions, examLevel]);

  const resetQuestionUI = () => {
    setAnswerInput('');
    setWrongAttemptsOnCurrent(0);
    setFeedbackState('idle');
  };

  // Interactive Question Runner Card (shared by practice, daily-challenge, mistakes)
  const renderInteractiveQuestionRunner = (
    list: Question[],
    mode: 'practice' | 'daily' | 'exam',
    emptyText: string,
  ) => {
    if (list.length === 0) {
      return (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <div className="text-base font-semibold text-slate-900">{emptyText}</div>
          <p className="text-sm text-slate-500">请尝试切换筛选条件或前往题库中心练习更多题目。</p>
        </div>
      );
    }

    const safeIdx = currentIdx % list.length;
    const q = list[safeIdx];

    const handleSubmitAnswer = () => {
      if (!answerInput.trim()) return;
      const isRight = checkAnswer(q, answerInput);
      if (isRight) {
        setFeedbackState('correct');
        onRecordAttempt(q.id, answerInput, true, mode);
        if (section === 'mistakes') {
          onMarkMistakeResolved(q.id);
        }
      } else {
        const nextWrong = wrongAttemptsOnCurrent + 1;
        setWrongAttemptsOnCurrent(nextWrong);
        if (nextWrong === 1) {
          // First wrong attempt: show hint and guide thinking before full reveal!
          setFeedbackState('hint');
          onRecordAttempt(q.id, answerInput, false, mode);
        } else {
          setFeedbackState('revealed');
        }
      }
    };

    const handleRandomQuestion = () => {
      if (list.length > 1) {
        let next = Math.floor(Math.random() * list.length);
        if (next === safeIdx) next = (safeIdx + 1) % list.length;
        setCurrentIdx(next);
        resetQuestionUI();
      }
    };

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="text-xs text-slate-500 tabular-nums">
            第 {safeIdx + 1} / {list.length} 题 · {QUESTION_TYPE_LABELS[q.type]} · {q.level} · {q.category}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRandomQuestion}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>随机抽题</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrentIdx((safeIdx + 1) % list.length);
                resetQuestionUI();
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-blue-600 whitespace-nowrap"
            >
              下一题
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">{q.prompt}</h2>
          {q.codeOrFormula && (
            <pre className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto">
              {q.codeOrFormula}
            </pre>
          )}
        </div>

        {q.options && q.options.length > 0 ? (
          <div className="space-y-2.5">
            {q.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswerInput(opt)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
                  answerInput === opt
                    ? 'border-blue-600 bg-blue-50 text-blue-900 font-medium'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <textarea
              rows={3}
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              placeholder="在此输入你的公式、代码或文字答案..."
              className="w-full p-3.5 border border-slate-300 rounded-xl font-mono text-sm focus:outline-none focus:border-blue-600"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSubmitAnswer}
            disabled={!answerInput.trim()}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold disabled:opacity-50 whitespace-nowrap"
          >
            提交判分
          </button>
          {feedbackState === 'hint' && (
            <button
              type="button"
              onClick={() => setFeedbackState('revealed')}
              className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
            >
              直接查看完整答案解析
            </button>
          )}
        </div>

        {feedbackState === 'hint' && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5 text-sm">
            <div className="font-semibold text-amber-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>回答还差一点！先看思考提示再试一次：</span>
            </div>
            <div className="text-amber-800 text-xs leading-relaxed">{q.hint}</div>
          </div>
        )}

        {feedbackState === 'correct' && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5 text-sm">
            <div className="font-semibold text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>回答正确！已记录学习积分 (+20 XP)</span>
            </div>
            <div className="text-emerald-900 text-xs leading-relaxed">解析：{q.explanation}</div>
          </div>
        )}

        {feedbackState === 'revealed' && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
            <div className="font-semibold text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              <span>本题已记入「错题本」，参考答案与完整解析如下：</span>
            </div>
            <div className="font-mono text-xs bg-white p-2.5 rounded border border-slate-200 text-slate-900">
              {q.correctAnswer}
            </div>
            <div className="text-slate-700 text-xs leading-relaxed">{q.explanation}</div>
          </div>
        )}
      </div>
    );
  };

  if (section === 'daily-challenge') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-violet-600 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              <span>每日 3 题巩固手感</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">每日挑战</h1>
            <p className="text-sm text-slate-600 mt-1">
              系统每日从题库随机组合 3 道精选实战题，答错自动进入错题本。
            </p>
          </div>
          <div className="text-sm font-semibold text-slate-700 tabular-nums">
            连续打卡 {state.currentUser.streakDays} 天
          </div>
        </div>
        {renderInteractiveQuestionRunner(dailyQuestions, 'daily', '今日挑战已完成')}
      </div>
    );
  }

  if (section === 'mistakes') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">错题本 ({mistakeQuestions.length})</h1>
            <p className="text-sm text-slate-600 mt-1">
              自动收录所有练习与考试中答错的题目，重新作答正确后将自动移出待攻克列表。
            </p>
          </div>
        </div>
        {renderInteractiveQuestionRunner(
          mistakeQuestions,
          'practice',
          '太棒了！当前错题本已全部清空掌握。',
        )}
      </div>
    );
  }

  if (section === 'question-bank') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">题库中心 ({filteredQuestions.length} 题)</h1>
              <p className="text-sm text-slate-600 mt-1">
                按 5 个能力等级与 7 大题型检索全部题目，支持直接展开核对答案或点击前往练习。
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['全部', '零基础', '初级', '中级', '高级', '专家级'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevelFilter(lv)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  levelFilter === lv ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTypeFilter('全部')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                typeFilter === '全部' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              全部题型
            </button>
            {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((qt) => (
              <button
                key={qt}
                type="button"
                onClick={() => setTypeFilter(qt)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                  typeFilter === qt ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {QUESTION_TYPE_LABELS[qt]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredQuestions.map((q, idx) => (
            <details key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 group">
              <summary className="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500 tabular-nums">
                    #{idx + 1} · {QUESTION_TYPE_LABELS[q.type]} · {q.level} · {q.category}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">{q.prompt}</div>
                </div>
                <span className="text-xs font-medium text-blue-600 shrink-0">展开答案与解析</span>
              </summary>
              <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                <div className="text-amber-700">提示：{q.hint}</div>
                <div className="font-mono bg-slate-50 p-2.5 rounded border border-slate-200 text-slate-900">
                  标准答案：{q.correctAnswer}
                </div>
                <div className="text-slate-600">解析：{q.explanation}</div>
              </div>
            </details>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'exams') {
    const handleSubmitExam = () => {
      let correctCount = 0;
      for (const q of examPool) {
        const ans = examAnswers[q.id] ?? '';
        const ok = checkAnswer(q, ans);
        if (ok) correctCount++;
        onRecordAttempt(q.id, ans, ok, 'exam');
      }
      const score = Math.round((correctCount / examPool.length) * 100);
      const passed = score >= 80;
      setExamSubmitted({ score, total: 100, passed });
      onCompleteExam(`${examLevel}能力模拟认证考试`, examLevel === '综合全阶' ? '专家级' : examLevel, score, 100);
    };

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-blue-600">模拟认证与能力评级</div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">考试中心</h1>
            <p className="text-sm text-slate-600 mt-1">
              选择对应等级模拟试卷，成绩达到 80 分即可自动颁发电子荣誉证书。
            </p>
          </div>
          {!examStarted && (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={examLevel}
                onChange={(e) => setExamLevel(e.target.value as SkillLevel | '综合全阶')}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="综合全阶">综合全阶认证考 (8 题)</option>
                <option value="零基础">零基础等级考</option>
                <option value="初级">初级等级考</option>
                <option value="中级">中级函数等级考</option>
                <option value="高级">高级动态数组等级考</option>
                <option value="专家级">专家级脚本与AppSheet考</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  setExamStarted(true);
                  setExamAnswers({});
                  setExamSubmitted(null);
                }}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold whitespace-nowrap"
              >
                开始模拟考试
              </button>
            </div>
          )}
        </div>

        {examSubmitted && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className={`text-sm font-bold ${examSubmitted.passed ? 'text-emerald-700' : 'text-amber-700'}`}>
                {examSubmitted.passed ? '恭喜通过认证考试！已自动颁发电子证书' : '未达到 80 分合格线，错题已自动收录进错题本'}
              </div>
              <div className="text-3xl font-bold text-slate-900 tabular-nums">
                {examSubmitted.score} / 100 分
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setExamStarted(false);
                    setExamSubmitted(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>返回选择其他试卷</span>
                </button>
              </div>
            </div>
            {examSubmitted.passed && (
              <div className="md:col-span-4 rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/badge_master_certificate_1796907625868.jpg`}
                  alt="认证电子证书徽章"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover"
                />
              </div>
            )}
          </div>
        )}

        {examStarted && !examSubmitted ? (
          <div className="space-y-4">
            {examPool.map((q, idx) => (
              <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="text-xs text-slate-500 tabular-nums">
                  第 {idx + 1} 题 · {QUESTION_TYPE_LABELS[q.type]} · {q.level}
                </div>
                <div className="text-sm font-semibold text-slate-900">{q.prompt}</div>
                {q.options && q.options.length > 0 ? (
                  <div className="space-y-2">
                    {q.options.map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm"
                      >
                        <input
                          type="radio"
                          name={`exam-${q.id}`}
                          checked={examAnswers[q.id] === opt}
                          onChange={() => setExamAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    value={examAnswers[q.id] ?? ''}
                    onChange={(e) => setExamAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder="填写公式、脚本或答案..."
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                  />
                )}
              </div>
            ))}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setExamStarted(false)}
                className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700"
              >
                取消考试
              </button>
              <button
                type="button"
                onClick={handleSubmitExam}
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold"
              >
                交卷并自动评分
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-600" />
              <span>历史考试成绩记录</span>
            </h2>
            {state.examHistory.length === 0 ? (
              <div className="text-sm text-slate-500">暂无考试记录，点击右上角即可开始一场模拟考。</div>
            ) : (
              <div className="divide-y divide-slate-100">
                {state.examHistory.map((ex) => (
                  <div key={ex.id} className="py-3 flex items-center justify-between text-sm tabular-nums">
                    <div>
                      <div className="font-medium text-slate-900">{ex.title}</div>
                      <div className="text-xs text-slate-500">{ex.takenAt} · {ex.level}</div>
                    </div>
                    <div className={`font-bold ${ex.passed ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {ex.score}/{ex.total} ({ex.passed ? '通过' : '未达标'})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Default: Interactive Practice
  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">互动练习中心</h1>
          <p className="text-sm text-slate-600 mt-1">
            涵盖选择题、判断题、填空题、公式编写、公式纠错、脚本编程与实操设计；首次答错将先出示提示引导思考，再次答错收录入错题本。
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['全部', '零基础', '初级', '中级', '高级', '专家级'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setLevelFilter(lv);
                setCurrentIdx(0);
                resetQuestionUI();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                levelFilter === lv ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {lv}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTypeFilter('全部');
              setCurrentIdx(0);
              resetQuestionUI();
            }}
            className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
              typeFilter === '全部' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            全部题型
          </button>
          {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((qt) => (
            <button
              key={qt}
              type="button"
              onClick={() => {
                setTypeFilter(qt);
                setCurrentIdx(0);
                resetQuestionUI();
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                typeFilter === qt ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {QUESTION_TYPE_LABELS[qt]}
            </button>
          ))}
        </div>
      </div>

      {renderInteractiveQuestionRunner(filteredQuestions, 'practice', '该筛选条件下暂无题目')}
    </div>
  );
};
