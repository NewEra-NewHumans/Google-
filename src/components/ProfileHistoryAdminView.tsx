import React, { useState } from 'react';
import { Award, CheckCircle2, History, Plus, RotateCcw, Shield, Trash2, Trophy, User } from 'lucide-react';
import { AcademyState, Course, Question, QuestionType, SkillLevel } from '../types/academy';
import { COURSES, LESSONS } from '../data/curriculum';
import { QUESTIONS } from '../data/questions';

interface ProfileHistoryAdminViewProps {
  section: 'history' | 'profile' | 'admin';
  state: AcademyState;
  onSwitchUser: (userId: string) => void;
  onRegisterDemoUser: (name: string, email: string) => void;
  onResetDemoData: () => void;
  onAddCustomCourse: (course: Course) => void;
  onAddCustomQuestion: (q: Question) => void;
  onDeleteCustomQuestion: (qId: string) => void;
}

export const ProfileHistoryAdminView: React.FC<ProfileHistoryAdminViewProps> = ({
  section,
  state,
  onSwitchUser,
  onRegisterDemoUser,
  onResetDemoData,
  onAddCustomCourse,
  onAddCustomQuestion,
  onDeleteCustomQuestion,
}) => {
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');

  // Admin Form State
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseStage, setNewCourseStage] = useState(1);
  const [newQuestionPrompt, setNewQuestionPrompt] = useState('');
  const [newQuestionAnswer, setNewQuestionAnswer] = useState('');
  const [newQuestionLevel, setNewQuestionLevel] = useState<SkillLevel>('初级');
  const [newQuestionType, setNewQuestionType] = useState<QuestionType>('formula-write');

  if (section === 'history') {
    const correctAttempts = state.attempts.filter((a) => a.isCorrect).length;
    const accuracy = state.attempts.length > 0 ? Math.round((correctAttempts / state.attempts.length) * 100) : 100;

    // 7-day learning bars (deterministic demo + live studyMinutes boost)
    const weeklyBars = [
      { day: '周一', mins: 25 },
      { day: '周二', mins: 40 },
      { day: '周三', mins: 30 },
      { day: '周四', mins: 55 },
      { day: '周五', mins: 45 },
      { day: '周六', mins: 60 },
      { day: '今日', mins: Math.max(20, state.progress.studyMinutes % 90) },
    ];
    const maxMins = Math.max(...weeklyBars.map((b) => b.mins));

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h1 className="text-2xl font-bold text-slate-900">学习记录与成长统计</h1>
          <p className="text-sm text-slate-600 mt-1">完整追踪课程打卡、题库正确率、模拟考试与实验操作轨迹。</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">累计学习时长</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{state.progress.studyMinutes} 分钟</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">累计做题数</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">{state.attempts.length} 题</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">综合正确率</div>
            <div className="text-2xl font-bold text-blue-600 mt-1">{accuracy}%</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">已完成课时</div>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {state.progress.completedLessonIds.length} / {LESSONS.length}
            </div>
          </div>
        </div>

        {/* SVG Weekly Study Bar Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">近 7 日学习投入趋势（分钟）</h2>
          <div className="grid grid-cols-7 gap-3 items-end h-40 pt-4">
            {weeklyBars.map((b) => {
              const hPct = Math.round((b.mins / maxMins) * 100);
              return (
                <div key={b.day} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="text-[11px] font-semibold text-slate-600 tabular-nums">{b.mins}</span>
                  <div className="w-full max-w-[36px] bg-slate-100 rounded-t-lg h-24 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-blue-600 to-violet-500 rounded-t-lg transition-all duration-300"
                      style={{ height: `${hPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{b.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chronological Logs */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <History className="w-4 h-4 text-blue-600" />
            <span>最近学习轨迹</span>
          </h2>
          <div className="divide-y divide-slate-100">
            {state.learningLogs.map((log) => (
              <div key={log.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <div className="font-medium text-slate-900">{log.title}</div>
                  <div className="text-xs text-slate-500">{log.detail}</div>
                </div>
                <div className="text-xs text-slate-400 tabular-nums">{log.timestamp}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'profile') {
    const leaderboard = [
      ...state.users,
      { id: 'lb-1', name: '张思远 (示例学员)', level: '专家级' as SkillLevel, xp: 2420, streakDays: 18 },
      { id: 'lb-2', name: '王若溪 (示例学员)', level: '高级' as SkillLevel, xp: 1580, streakDays: 11 },
    ].sort((a, b) => b.xp - a.xp);

    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white text-xl font-bold flex items-center justify-center">
              {state.currentUser.name.slice(0, 1)}
            </div>
            <div>
              <div className="text-xs text-blue-600 font-medium">
                {state.currentUser.role === 'admin' ? '演示管理员账号' : '演示学员账号'} · 未连接外部 Firebase
              </div>
              <h1 className="text-xl font-bold text-slate-900 mt-0.5">{state.currentUser.name}</h1>
              <div className="text-xs text-slate-500 tabular-nums">
                {state.currentUser.email} · {state.currentUser.level} · {state.currentUser.xp} XP
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetDemoData}
            className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>重置演示数据</span>
          </button>
        </div>

        {/* Demo Account Switcher & New Demo Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              <span>切换演示账号（体验学员 / 管理员视角）</span>
            </h2>
            <div className="space-y-2">
              {state.users.map((u) => (
                <div
                  key={u.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                    state.currentUser.id === u.id ? 'border-blue-600 bg-blue-50/40' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{u.name}</div>
                    <div className="text-xs text-slate-500">
                      角色：{u.role === 'admin' ? '管理员' : '学员'} · {u.level} · {u.xp} XP
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSwitchUser(u.id)}
                    disabled={state.currentUser.id === u.id}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium disabled:opacity-40 whitespace-nowrap"
                  >
                    {state.currentUser.id === u.id ? '当前使用' : '切换登录'}
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!regName.trim() || !regEmail.trim()) return;
                onRegisterDemoUser(regName.trim(), regEmail.trim());
                setRegName('');
                setRegEmail('');
              }}
              className="pt-4 border-t border-slate-100 space-y-2.5"
            >
              <div className="text-xs font-semibold text-slate-700">创建本地演示新学员账号</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="学员昵称"
                  className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="邮箱地址"
                  className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
              >
                注册并切换登录（本地演示）
              </button>
            </form>
          </div>

          {/* Leaderboard */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>学院积分排行榜（演示榜）</span>
            </h2>
            <div className="divide-y divide-slate-100">
              {leaderboard.map((entry, idx) => (
                <div key={entry.id} className="py-3 flex items-center justify-between text-sm tabular-nums">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-center font-bold text-slate-500">#{idx + 1}</span>
                    <div>
                      <div className="font-medium text-slate-900">{entry.name}</div>
                      <div className="text-xs text-slate-500">
                        {entry.level} · 连续 {entry.streakDays} 天
                      </div>
                    </div>
                  </div>
                  <div className="font-bold text-blue-600">{entry.xp} XP</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-violet-600" />
            <span>我的电子学习证书 ({state.certificates.length})</span>
          </h2>
          {state.certificates.length === 0 ? (
            <div className="text-sm text-slate-500">通过考试中心任意一场模拟考（≥80分）即可自动获得认证证书。</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.certificates.map((cert) => (
                <div key={cert.id} className="border border-slate-200 rounded-xl p-4 flex items-center gap-4">
                  <img
                    src={`${import.meta.env.BASE_URL}src/assets/images/badge_master_certificate_1796907625868.jpg`}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{cert.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      成绩：{cert.score} 分 · 颁发日期：{cert.issuedAt}
                    </div>
                    <div className="text-[11px] font-mono text-blue-600 mt-1">
                      核验编号：{cert.verificationCode}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Admin Panel
  const isAdmin = state.currentUser.role === 'admin';
  const adminUser = state.users.find((u) => u.role === 'admin');

  if (!isAdmin) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto">
        <Shield className="w-10 h-10 text-blue-600 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900">管理后台需要管理员权限</h1>
        <p className="text-sm text-slate-600">
          当前登录账号为普通演示学员，无法直接编辑课程库和题库。如需体验管理员功能，请切换为演示管理员账号。
        </p>
        {adminUser && (
          <button
            type="button"
            onClick={() => onSwitchUser(adminUser.id)}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm font-semibold"
          >
            切换为「{adminUser.name}」进入后台
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-blue-600">RBAC 权限受控 · 本地演示后台管理</div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">学院管理后台</h1>
          <p className="text-sm text-slate-600 mt-1">
            管理课程目录、题库题目与查看演示学员进度（当前所有更改保存在本地演示存储中）。
          </p>
        </div>
        <div className="text-xs text-slate-500 tabular-nums">
          内置课程 {COURSES.length} 门 + 自定义 {state.customCourses.length} 门 · 题库总计{' '}
          {QUESTIONS.length + state.customQuestions.length} 题
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Course */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newCourseTitle.trim()) return;
            onAddCustomCourse({
              id: `custom-c-${Date.now()}`,
              stageNumber: newCourseStage,
              stageTitle: `第 ${newCourseStage} 阶段补充`,
              title: newCourseTitle.trim(),
              subtitle: '由管理后台新增的专题拓展课程',
              level: '中级',
              categoryId: 'cat-3',
              estimatedHours: 2,
              lessonIds: [],
              outcomes: ['掌握补充专题技巧'],
            });
            setNewCourseTitle('');
          }}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-blue-600" />
            <span>新增专题课程</span>
          </h2>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">课程标题</label>
            <input
              type="text"
              value={newCourseTitle}
              onChange={(e) => setNewCourseTitle(e.target.value)}
              placeholder="例如：Google Sheets 正则函数 REGEXEXTRACT 实战"
              required
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">归属阶段</label>
            <select
              value={newCourseStage}
              onChange={(e) => setNewCourseStage(Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  第 {n} 阶段
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            发布到课程中心
          </button>

          {state.customCourses.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="font-semibold text-slate-700">已发布自定义课程：</div>
              {state.customCourses.map((c) => (
                <div key={c.id} className="flex items-center gap-1.5 text-slate-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{c.title}</span>
                </div>
              ))}
            </div>
          )}
        </form>

        {/* Add Question */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!newQuestionPrompt.trim() || !newQuestionAnswer.trim()) return;
            onAddCustomQuestion({
              id: `custom-q-${Date.now()}`,
              type: newQuestionType,
              level: newQuestionLevel,
              category: '后台新增题',
              prompt: newQuestionPrompt.trim(),
              correctAnswer: newQuestionAnswer.trim(),
              acceptedKeywords: [newQuestionAnswer.trim()],
              hint: '请结合对应函数的标准参数顺序检查。',
              explanation: `标准参考答案：${newQuestionAnswer.trim()}`,
            });
            setNewQuestionPrompt('');
            setNewQuestionAnswer('');
          }}
          className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Plus className="w-4 h-4 text-violet-600" />
            <span>向题库录入新试题</span>
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <select
              value={newQuestionLevel}
              onChange={(e) => setNewQuestionLevel(e.target.value as SkillLevel)}
              className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              {(['零基础', '初级', '中级', '高级', '专家级'] as SkillLevel[]).map((lv) => (
                <option key={lv} value={lv}>
                  难度：{lv}
                </option>
              ))}
            </select>
            <select
              value={newQuestionType}
              onChange={(e) => setNewQuestionType(e.target.value as QuestionType)}
              className="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
            >
              <option value="formula-write">公式编写题</option>
              <option value="fill">填空题</option>
              <option value="formula-debug">公式纠错题</option>
              <option value="script">脚本编程题</option>
            </select>
          </div>
          <input
            type="text"
            value={newQuestionPrompt}
            onChange={(e) => setNewQuestionPrompt(e.target.value)}
            placeholder="题干描述，例如：写出统计 A2:A20 非空单元格数量的函数..."
            required
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
          />
          <input
            type="text"
            value={newQuestionAnswer}
            onChange={(e) => setNewQuestionAnswer(e.target.value)}
            placeholder="标准答案，例如：=COUNTA(A2:A20)"
            required
            className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-blue-600"
          >
            添加至互动题库
          </button>

          {state.customQuestions.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="text-xs font-semibold text-slate-700">自定义题目管理：</div>
              {state.customQuestions.map((cq) => (
                <div key={cq.id} className="flex items-center justify-between gap-2 text-xs bg-slate-50 p-2 rounded-lg">
                  <span className="truncate text-slate-700">{cq.prompt}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomQuestion(cq.id)}
                    className="text-rose-600 hover:text-rose-800 shrink-0"
                    aria-label="删除题目"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
