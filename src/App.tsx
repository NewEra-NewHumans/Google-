/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  AcademyState,
  Course,
  NavSectionId,
  Question,
  SkillLevel,
  TemplateResource,
} from './types/academy';
import {
  computeSkillLevel,
  formatNow,
  loadAcademyState,
  resetAcademyState,
  saveAcademyState,
} from './utils/storage';
import { LayoutShell } from './components/LayoutShell';
import { HomeAndOnboardingView } from './components/HomeAndOnboardingView';
import { CoursesView } from './components/CoursesView';
import { SheetBuilderView } from './components/SheetBuilderView';
import { FunctionsAndCombosView } from './components/FunctionsAndCombosView';
import { AutomationLabsView } from './components/AutomationLabsView';
import { AiTutorView } from './components/AiTutorView';
import { PracticeAndExamsView } from './components/PracticeAndExamsView';
import { ProjectsAndTemplatesView } from './components/ProjectsAndTemplatesView';
import { ProfileHistoryAdminView } from './components/ProfileHistoryAdminView';

const VALID_SECTIONS: NavSectionId[] = [
  'home',
  'onboarding',
  'roadmap',
  'courses',
  'sheet-builder',
  'functions',
  'formula-combos',
  'apps-script',
  'appsheet',
  'forms',
  'analytics',
  'ai-tutor',
  'practice',
  'daily-challenge',
  'question-bank',
  'exams',
  'projects',
  'templates',
  'mistakes',
  'history',
  'profile',
  'admin',
];

function getInitialSection(fallback: NavSectionId): NavSectionId {
  const hash = window.location.hash.replace(/^#/, '') as NavSectionId;
  return VALID_SECTIONS.includes(hash) ? hash : fallback;
}

export default function App() {
  const [state, setState] = useState<AcademyState>(() => loadAcademyState());
  const [activeSection, setActiveSection] = useState<NavSectionId>(() =>
    getInitialSection(state.progress.lastVisitedSection || 'home'),
  );
  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);

  // Cross-view contextual selection
  const [courseStageFilter, setCourseStageFilter] = useState<number | 'all'>('all');
  const [quickLessonId, setQuickLessonId] = useState<string | null>(null);
  const [quickFunctionId, setQuickFunctionId] = useState<string | null>(null);
  const [quickProjectId, setQuickProjectId] = useState<string | null>(null);
  const [sheetSeed, setSheetSeed] = useState<{ title: string; grid: string[][] } | null>(null);
  const [scriptSeed, setScriptSeed] = useState<{ title: string; code: string; sheet: string[][] } | null>(null);

  useEffect(() => {
    saveAcademyState(state);
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace(/^#/, '') as NavSectionId;
      if (VALID_SECTIONS.includes(next)) {
        setActiveSection(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/ai/status')
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (active) setGeminiConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (active) setGeminiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    if (window.location.hash !== `#${id}`) {
      window.location.hash = id;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        lastVisitedSection: id,
      },
    }));
  }, []);

  const awardXp = useCallback((prev: AcademyState, deltaXp: number, minutes = 5): AcademyState => {
    const newXp = Math.max(0, prev.currentUser.xp + deltaXp);
    const updatedUser = {
      ...prev.currentUser,
      xp: newXp,
      level: computeSkillLevel(newXp),
    };
    return {
      ...prev,
      currentUser: updatedUser,
      users: prev.users.map((u) => (u.id === updatedUser.id ? updatedUser : u)),
      progress: {
        ...prev.progress,
        studyMinutes: prev.progress.studyMinutes + minutes,
      },
    };
  }, []);

  const handleToggleDailyTask = useCallback((taskId: string) => {
    setState((prev) => {
      const exists = prev.progress.completedDailyTaskIds.includes(taskId);
      const nextTasks = exists
        ? prev.progress.completedDailyTaskIds.filter((id) => id !== taskId)
        : [...prev.progress.completedDailyTaskIds, taskId];
      const base: AcademyState = {
        ...prev,
        progress: {
          ...prev.progress,
          completedDailyTaskIds: nextTasks,
        },
      };
      return exists ? base : awardXp(base, 15, 3);
    });
  }, [awardXp]);

  const handleToggleCompleteLesson = useCallback((lessonId: string) => {
    setState((prev) => {
      const exists = prev.progress.completedLessonIds.includes(lessonId);
      const nextIds = exists
        ? prev.progress.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.progress.completedLessonIds, lessonId];
      const base: AcademyState = {
        ...prev,
        progress: {
          ...prev.progress,
          completedLessonIds: nextIds,
        },
            learningLogs: exists
              ? prev.learningLogs
              : [
                  {
                    id: `log-${Date.now()}`,
                    type: 'lesson' as const,
                    title: `完成课程学习 (${lessonId})`,
                    detail: '已标记学完并记录阶段进度',
                    timestamp: formatNow(),
                  },
                  ...prev.learningLogs,
                ].slice(0, 40),
      };
      return exists ? base : awardXp(base, 50, 20);
    });
  }, [awardXp]);

  const handleToggleFavorite = useCallback(
    (itemType: 'function' | 'lesson' | 'template' | 'project', itemId: string, title: string) => {
      setState((prev) => {
        const exists = prev.favorites.some((f) => f.itemType === itemType && f.itemId === itemId);
        const nextFavs = exists
          ? prev.favorites.filter((f) => !(f.itemType === itemType && f.itemId === itemId))
          : [
              {
                id: `fav-${Date.now()}`,
                itemType,
                itemId,
                title,
                savedAt: formatNow().slice(0, 10),
              },
              ...prev.favorites,
            ];
        return { ...prev, favorites: nextFavs };
      });
    },
    [],
  );

  const handleRecordAttempt = useCallback(
    (questionId: string, userAnswer: string, isCorrect: boolean, mode: 'practice' | 'daily' | 'exam') => {
      setState((prev) => {
        const nextMistakes = isCorrect
          ? prev.mistakeIds
          : Array.from(new Set([...prev.mistakeIds, questionId]));

        const attempt = {
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          userId: prev.currentUser.id,
          questionId,
          userAnswer,
          isCorrect,
          mode,
          createdAt: formatNow(),
        };

        const base: AcademyState = {
          ...prev,
          attempts: [attempt, ...prev.attempts].slice(0, 100),
          mistakeIds: nextMistakes,
        };
        return isCorrect ? awardXp(base, 20, 2) : base;
      });
    },
    [awardXp],
  );

  const handleMarkMistakeResolved = useCallback((questionId: string) => {
    setState((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
    }));
  }, []);

  const handleCompleteExam = useCallback(
    (title: string, level: SkillLevel, score: number, total: number) => {
      const passed = score >= 80;
      setState((prev) => {
        const newExam = {
          id: `exam-${Date.now()}`,
          title,
          level,
          score,
          total,
          passed,
          takenAt: formatNow().slice(0, 10),
        };
        const nextCerts = passed
          ? [
              {
                id: `cert-${Date.now()}`,
                userId: prev.currentUser.id,
                title: `${title} 认证证书`,
                stageName: level,
                issuedAt: formatNow().slice(0, 10),
                score,
                verificationCode: `CSA-DEMO-${Date.now().toString().slice(-6)}`,
              },
              ...prev.certificates,
            ]
          : prev.certificates;

        const base: AcademyState = {
          ...prev,
          examHistory: [newExam, ...prev.examHistory],
          certificates: nextCerts,
          learningLogs: [
            {
              id: `log-exam-${Date.now()}`,
              type: 'exam' as const,
              title: `完成模拟考试：${title}`,
              detail: `得分 ${score}/${total}${passed ? '（合格并颁发证书）' : '（建议复习错题本）'}`,
              timestamp: formatNow(),
            },
            ...prev.learningLogs,
          ].slice(0, 40),
        };
        return passed ? awardXp(base, 100, 15) : awardXp(base, 30, 10);
      });
    },
    [awardXp],
  );

  const handleToggleCompleteProject = useCallback(
    (projectId: string) => {
      setState((prev) => {
        const exists = prev.progress.completedProjectIds.includes(projectId);
        const nextIds = exists
          ? prev.progress.completedProjectIds.filter((id) => id !== projectId)
          : [...prev.progress.completedProjectIds, projectId];
        const base: AcademyState = {
          ...prev,
          progress: {
            ...prev.progress,
            completedProjectIds: nextIds,
          },
          learningLogs: exists
            ? prev.learningLogs
            : [
                {
                  id: `log-proj-${Date.now()}`,
                  type: 'project' as const,
                  title: `完成企业实战项目 (${projectId})`,
                  detail: '通过表结构、公式与自动化验收清单',
                  timestamp: formatNow(),
                },
                ...prev.learningLogs,
              ].slice(0, 40),
        };
        return exists ? base : awardXp(base, 100, 30);
      });
    },
    [awardXp],
  );

  const handleRecordLabActivity = useCallback((title: string, detail: string) => {
    setState((prev) => ({
      ...prev,
      learningLogs: [
        {
          id: `log-lab-${Date.now()}`,
          type: 'lab' as const,
          title,
          detail,
          timestamp: formatNow(),
        },
        ...prev.learningLogs,
      ].slice(0, 40),
    }));
  }, []);

  const handleLoadTemplateToSheet = useCallback(
    (tpl: TemplateResource) => {
      setSheetSeed({
        title: tpl.title,
        grid: [tpl.headers, ...tpl.sampleRows],
      });
      handleNavigate('sheet-builder');
    },
    [handleNavigate],
  );

  const handleLoadTemplateToScript = useCallback(
    (tpl: TemplateResource) => {
      if (!tpl.scriptCode) return;
      setScriptSeed({
        title: tpl.title,
        code: tpl.scriptCode,
        sheet: [tpl.headers, ...tpl.sampleRows],
      });
      handleNavigate('apps-script');
    },
    [handleNavigate],
  );

  const handleSwitchUser = useCallback((userId: string) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      if (!target) return prev;
      return { ...prev, currentUser: target };
    });
  }, []);

  const handleRegisterDemoUser = useCallback((name: string, email: string) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name: `${name} (演示学员)`,
      email,
      role: 'student' as const,
      level: '零基础' as SkillLevel,
      xp: 0,
      streakDays: 1,
      joinedAt: formatNow().slice(0, 10),
      isDemoAccount: true,
    };
    setState((prev) => ({
      ...prev,
      users: [newUser, ...prev.users],
      currentUser: newUser,
    }));
  }, []);

  const handleAddCustomCourse = useCallback((course: Course) => {
    setState((prev) => ({
      ...prev,
      customCourses: [course, ...prev.customCourses],
    }));
  }, []);

  const handleAddCustomQuestion = useCallback((q: Question) => {
    setState((prev) => ({
      ...prev,
      customQuestions: [q, ...prev.customQuestions],
    }));
  }, []);

  const handleDeleteCustomQuestion = useCallback((qId: string) => {
    setState((prev) => ({
      ...prev,
      customQuestions: prev.customQuestions.filter((q) => q.id !== qId),
    }));
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
      case 'onboarding':
      case 'roadmap':
        return (
          <HomeAndOnboardingView
            section={activeSection}
            state={state}
            onNavigate={handleNavigate}
            onOpenStageCourse={(stageNumber) => {
              setQuickLessonId(null);
              setCourseStageFilter(stageNumber);
              handleNavigate('courses');
            }}
            onOpenLesson={(lessonId) => {
              setCourseStageFilter('all');
              setQuickLessonId(lessonId);
              handleNavigate('courses');
            }}
          />
        );
      case 'courses':
        return (
          <CoursesView
            state={state}
            initialStageFilter={courseStageFilter}
            initialLessonId={quickLessonId}
            onClearQuickLesson={() => setQuickLessonId(null)}
            onToggleCompleteLesson={handleToggleCompleteLesson}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'sheet-builder':
      case 'analytics':
        return (
          <SheetBuilderView
            section={activeSection}
            externalGridSeed={sheetSeed}
            onClearExternalSeed={() => setSheetSeed(null)}
            onRecordLabActivity={handleRecordLabActivity}
          />
        );
      case 'functions':
      case 'formula-combos':
        return (
          <FunctionsAndCombosView
            section={activeSection}
            state={state}
            initialFunctionId={quickFunctionId}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'apps-script':
      case 'appsheet':
      case 'forms':
        return (
          <AutomationLabsView
            section={activeSection}
            externalScriptSeed={scriptSeed}
            onClearExternalScriptSeed={() => setScriptSeed(null)}
            onRecordLabActivity={handleRecordLabActivity}
          />
        );
      case 'ai-tutor':
        return (
          <AiTutorView
            defaultLevel={state.currentUser.level}
            geminiConfigured={geminiConfigured}
          />
        );
      case 'practice':
      case 'daily-challenge':
      case 'question-bank':
      case 'exams':
      case 'mistakes':
        return (
          <PracticeAndExamsView
            section={activeSection}
            state={state}
            onRecordAttempt={handleRecordAttempt}
            onMarkMistakeResolved={handleMarkMistakeResolved}
            onCompleteExam={handleCompleteExam}
          />
        );
      case 'projects':
      case 'templates':
        return (
          <ProjectsAndTemplatesView
            section={activeSection}
            state={state}
            initialProjectId={quickProjectId}
            onToggleCompleteProject={handleToggleCompleteProject}
            onLoadTemplateToSheet={handleLoadTemplateToSheet}
            onLoadTemplateToScript={handleLoadTemplateToScript}
          />
        );
      case 'history':
      case 'profile':
      case 'admin':
        return (
          <ProfileHistoryAdminView
            section={activeSection}
            state={state}
            onSwitchUser={handleSwitchUser}
            onRegisterDemoUser={handleRegisterDemoUser}
            onResetDemoData={() => setState(resetAcademyState())}
            onAddCustomCourse={handleAddCustomCourse}
            onAddCustomQuestion={handleAddCustomQuestion}
            onDeleteCustomQuestion={handleDeleteCustomQuestion}
          />
        );
    }
  };

  return (
    <LayoutShell
      state={state}
      activeSection={activeSection}
      onNavigate={handleNavigate}
      onToggleDailyTask={handleToggleDailyTask}
      geminiConfigured={geminiConfigured}
      onQuickSelectFunction={(fnId) => setQuickFunctionId(fnId)}
      onQuickSelectProject={(projId) => setQuickProjectId(projId)}
    >
      {renderSection()}
    </LayoutShell>
  );
}
