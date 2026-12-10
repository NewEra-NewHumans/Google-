import {
  AcademyState,
  Certificate,
  Course,
  ExamRecord,
  FavoriteItem,
  LearningLogEntry,
  NavSectionId,
  Question,
  QuizAttempt,
  SkillLevel,
  UserProfile,
} from '../types/academy';

const STORAGE_KEY = 'gs_master_academy_demo_v1';

const DEMO_USERS: UserProfile[] = [
  {
    id: 'user-demo-student',
    name: '林小晴 (演示学员)',
    email: 'learner@demo.academy',
    role: 'student',
    level: '初级',
    xp: 420,
    streakDays: 5,
    joinedAt: '2026-11-18',
    isDemoAccount: true,
  },
  {
    id: 'user-demo-admin',
    name: '陈架构师 (演示管理员)',
    email: 'admin@demo.academy',
    role: 'admin',
    level: '专家级',
    xp: 2850,
    streakDays: 21,
    joinedAt: '2026-09-01',
    isDemoAccount: true,
  },
];

export const INITIAL_STATE: AcademyState = {
  currentUser: DEMO_USERS[0],
  users: DEMO_USERS,
  progress: {
    completedLessonIds: ['lesson-1-1'],
    completedDailyTaskIds: ['task-read-1'],
    completedProjectIds: [],
    lastVisitedSection: 'home',
    studyMinutes: 95,
  },
  favorites: [
    {
      id: 'fav-1',
      itemType: 'function',
      itemId: 'fn-xlookup',
      title: 'XLOOKUP',
      savedAt: '2026-12-09',
    },
    {
      id: 'fav-2',
      itemType: 'function',
      itemId: 'fn-query',
      title: 'QUERY',
      savedAt: '2026-12-09',
    },
  ],
  attempts: [],
  mistakeIds: ['q-07'],
  examHistory: [
    {
      id: 'exam-seed-1',
      title: '第一阶段：零基础入门测试',
      level: '零基础',
      score: 90,
      total: 100,
      passed: true,
      takenAt: '2026-12-08',
    },
  ],
  certificates: [
    {
      id: 'cert-seed-1',
      userId: 'user-demo-student',
      title: 'Google 表格零基础操作认证',
      stageName: '第一阶段：零基础',
      issuedAt: '2026-12-08',
      score: 90,
      verificationCode: 'CSA-DEMO-2026-0108',
    },
  ],
  learningLogs: [
    {
      id: 'log-1',
      type: 'lesson',
      title: '完成课程：认识 Google Sheets 界面、行、列、单元格与工作表',
      detail: '掌握单元格坐标与工作表重命名操作',
      timestamp: '2026-12-09 19:30',
    },
    {
      id: 'log-2',
      type: 'exam',
      title: '通过阶段模拟考：第一阶段零基础认证',
      detail: '得分 90/100，获得演示阶段证书',
      timestamp: '2026-12-08 21:10',
    },
  ],
  customCourses: [],
  customQuestions: [],
};

export function loadAcademyState(): AcademyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AcademyState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      progress: {
        ...INITIAL_STATE.progress,
        ...(parsed.progress ?? {}),
      },
      users: parsed.users && parsed.users.length > 0 ? parsed.users : DEMO_USERS,
      currentUser: parsed.currentUser ?? DEMO_USERS[0],
      favorites: parsed.favorites ?? INITIAL_STATE.favorites,
      attempts: parsed.attempts ?? [],
      mistakeIds: parsed.mistakeIds ?? INITIAL_STATE.mistakeIds,
      examHistory: parsed.examHistory ?? INITIAL_STATE.examHistory,
      certificates: parsed.certificates ?? INITIAL_STATE.certificates,
      learningLogs: parsed.learningLogs ?? INITIAL_STATE.learningLogs,
      customCourses: parsed.customCourses ?? [],
      customQuestions: parsed.customQuestions ?? [],
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function saveAcademyState(state: AcademyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function resetAcademyState(): AcademyState {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_STATE;
}

export function computeSkillLevel(xp: number): SkillLevel {
  if (xp >= 2000) return '专家级';
  if (xp >= 1200) return '高级';
  if (xp >= 700) return '中级';
  if (xp >= 300) return '初级';
  return '零基础';
}

export function formatNow(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}

export type {
  AcademyState,
  Certificate,
  Course,
  ExamRecord,
  FavoriteItem,
  LearningLogEntry,
  NavSectionId,
  Question,
  QuizAttempt,
};
