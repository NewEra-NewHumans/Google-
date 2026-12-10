export type NavSectionId =
  | 'home'
  | 'onboarding'
  | 'roadmap'
  | 'courses'
  | 'sheet-builder'
  | 'functions'
  | 'formula-combos'
  | 'apps-script'
  | 'appsheet'
  | 'forms'
  | 'analytics'
  | 'ai-tutor'
  | 'practice'
  | 'daily-challenge'
  | 'question-bank'
  | 'exams'
  | 'projects'
  | 'templates'
  | 'mistakes'
  | 'history'
  | 'profile'
  | 'admin';

export type SkillLevel = '零基础' | '初级' | '中级' | '高级' | '专家级';

export type FunctionCategory =
  | '数学'
  | '统计'
  | '逻辑'
  | '文本'
  | '日期时间'
  | '查找引用'
  | '数组'
  | '数据库'
  | '信息'
  | '财务'
  | '工程';

export type QuestionType =
  | 'choice'
  | 'boolean'
  | 'fill'
  | 'formula-write'
  | 'formula-debug'
  | 'script'
  | 'practical';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  level: SkillLevel;
  xp: number;
  streakDays: number;
  joinedAt: string;
  isDemoAccount: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  order: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  stageNumber: number;
  title: string;
  durationMinutes: number;
  level: SkillLevel;
  objectives: string[];
  explanation: string;
  steps: Array<{
    step: number;
    action: string;
    menuPath: string;
    inputValue: string;
  }>;
  realCase: {
    scenario: string;
    tableSample: string[][];
    expectedOutcome: string;
  };
  guidedPractice: {
    prompt: string;
    hint: string;
    solution: string;
  };
  independentPractice: {
    prompt: string;
    checkKeyword: string;
    answerExplanation: string;
  };
  commonErrors: Array<{
    error: string;
    cause: string;
    fix: string;
  }>;
  extensionTips: string[];
}

export interface Course {
  id: string;
  stageNumber: number;
  stageTitle: string;
  title: string;
  subtitle: string;
  level: SkillLevel;
  categoryId: string;
  estimatedHours: number;
  lessonIds: string[];
  outcomes: string[];
}

export interface SheetFunction {
  id: string;
  name: string;
  category: FunctionCategory;
  difficulty: SkillLevel;
  purposeZh: string;
  syntax: string;
  params: Array<{ name: string; required: boolean; description: string }>;
  basicCase: { title: string; formula: string; result: string };
  advancedCase: { title: string; formula: string; result: string };
  officeCase: { scenario: string; formula: string; explanation: string };
  commonErrors: Array<{ code: string; reason: string; fix: string }>;
  comboFormula: { title: string; formula: string; note: string };
  quiz: { question: string; expectedKeywords: string[]; answer: string };
}

export interface FormulaComboTraining {
  id: string;
  title: string;
  functionsUsed: string[];
  difficulty: SkillLevel;
  progression: string[];
  cases: Array<{
    businessName: string;
    requirement: string;
    functionChoiceReason: string;
    formula: string;
    errorCheck: string;
    optimization: string;
  }>;
}

export interface Question {
  id: string;
  type: QuestionType;
  level: SkillLevel;
  category: string;
  prompt: string;
  codeOrFormula?: string;
  options?: string[];
  correctAnswer: string;
  acceptedKeywords?: string[];
  hint: string;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
  mode: 'practice' | 'daily' | 'exam';
  createdAt: string;
}

export interface CourseProgress {
  completedLessonIds: string[];
  completedDailyTaskIds: string[];
  completedProjectIds: string[];
  lastVisitedSection: NavSectionId;
  studyMinutes: number;
}

export interface FavoriteItem {
  id: string;
  itemType: 'function' | 'lesson' | 'template' | 'project';
  itemId: string;
  title: string;
  savedAt: string;
}

export interface CapstoneProject {
  id: string;
  title: string;
  stageRange: string;
  difficulty: SkillLevel;
  summary: string;
  requirements: string[];
  sheetsSchema: Array<{ sheetName: string; columns: string[] }>;
  keyFormulas: Array<{ label: string; formula: string }>;
  appsScriptSnippet: string;
  appSheetConfig: {
    views: string[];
    actions: string[];
    bots: string[];
  };
  testSteps: string[];
  acceptanceCriteria: string[];
}

export interface TemplateResource {
  id: string;
  title: string;
  category: '表格模板' | 'Apps Script脚本' | 'AppSheet应用';
  level: SkillLevel;
  scenario: string;
  usageSteps: string[];
  headers: string[];
  sampleRows: string[][];
  sampleFormulas: Record<string, string>;
  scriptCode?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  title: string;
  stageName: string;
  issuedAt: string;
  score: number;
  verificationCode: string;
}

export interface LearningLogEntry {
  id: string;
  type: 'lesson' | 'quiz' | 'exam' | 'lab' | 'project';
  title: string;
  detail: string;
  timestamp: string;
}

export interface ExamRecord {
  id: string;
  title: string;
  level: SkillLevel;
  score: number;
  total: number;
  passed: boolean;
  takenAt: string;
}

export interface AcademyState {
  currentUser: UserProfile;
  users: UserProfile[];
  progress: CourseProgress;
  favorites: FavoriteItem[];
  attempts: QuizAttempt[];
  mistakeIds: string[];
  examHistory: ExamRecord[];
  certificates: Certificate[];
  learningLogs: LearningLogEntry[];
  customCourses: Course[];
  customQuestions: Question[];
}
