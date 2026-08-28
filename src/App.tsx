import React, { useState, useEffect } from 'react';
import { 
  StudentInfo, QuizConfig, QuizResult, AppSettings, 
  Question, TopicId, ScreenType 
} from './types';
import { QUESTION_BANK, TOPIC_QUESTIONS_MAP } from './data/questionBank';
import { HeaderNav } from './components/HeaderNav';
import { HeroHome } from './components/HeroHome';
import { StudentForm } from './components/StudentForm';
import { ConfigScreen } from './components/ConfigScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { VietnameseReviewScreen } from './components/VietnameseReviewScreen';
import { EssayPracticeScreen } from './components/EssayPracticeScreen';
import { RoyalFaceIdScreen } from './components/RoyalFaceIdScreen';
import { HistoryModal } from './components/HistoryModal';
import { SettingsModal } from './components/SettingsModal';
import { RoyalNatureScenery } from './components/RoyalNatureScenery';
import { RoyalMusicPlayer } from './components/RoyalMusicPlayer';

const STORAGE_KEYS = {
  STUDENT: 'hoc_van_nao_student',
  HISTORY: 'hoc_van_nao_history',
  SETTINGS: 'hoc_van_nao_settings'
};

const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  animationsEnabled: true,
  highContrast: false
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('hero');
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [history, setHistory] = useState<QuizResult[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  
  const [preselectedTopic, setPreselectedTopic] = useState<TopicId>('all');
  const [activeConfig, setActiveConfig] = useState<QuizConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null);

  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Load persistence from localStorage on startup
  useEffect(() => {
    try {
      const savedStudent = localStorage.getItem(STORAGE_KEYS.STUDENT);
      if (savedStudent) {
        setStudentInfo(JSON.parse(savedStudent));
      }

      const savedHistory = localStorage.getItem(STORAGE_KEYS.HISTORY);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }

      const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch {
      // localStorage load failsafe
    }
  }, []);

  // Save student info changes
  const handleSaveStudent = (info: StudentInfo) => {
    setStudentInfo(info);
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(info));
    } catch {
      // storage failsafe
    }
    setCurrentScreen('config');
  };

  // Save settings changes
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch {
      // storage failsafe
    }
  };

  // Clear history
  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEYS.HISTORY);
    } catch {
      // storage failsafe
    }
  };

  // Fisher-Yates Shuffle utility
  const shuffleArray = <T,>(array: T[]): T[] => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Start Quiz generator with strictly UNIQUE non-repeating questions & randomized options
  const handleStartQuiz = (config: QuizConfig) => {
    setActiveConfig(config);

    // 1. Get base pool from selected topic (50 questions per topic) or full question bank (300 questions)
    const topicPool = config.topicId === 'all'
      ? QUESTION_BANK
      : (TOPIC_QUESTIONS_MAP[config.topicId] || QUESTION_BANK);

    // 2. Filter matching questions by skill and level
    const exactMatch = topicPool.filter(q => {
      const skillMatch = config.skill === 'TẤT CẢ' || q.skill === config.skill;
      const levelMatch = config.level ? q.level === config.level : true;
      return skillMatch && levelMatch;
    });

    // Deduplicate by question ID and text so NO QUESTION IS REPEATED
    const seenIds = new Set<number>();
    const seenTexts = new Set<string>();
    const uniquePool: Question[] = [];

    const addQuestionIfUnique = (q: Question) => {
      if (!seenIds.has(q.id) && !seenTexts.has(q.question)) {
        seenIds.add(q.id);
        seenTexts.add(q.question);
        uniquePool.push(q);
      }
    };

    // First add exact matches
    shuffleArray(exactMatch).forEach(addQuestionIfUnique);

    // If still need more to meet questionCount, pull from topic pool
    if (uniquePool.length < config.questionCount) {
      shuffleArray(topicPool).forEach(addQuestionIfUnique);
    }

    // If still need more, pull from global vault
    if (uniquePool.length < config.questionCount) {
      shuffleArray(QUESTION_BANK).forEach(addQuestionIfUnique);
    }

    // Select the requested number of strictly unique questions
    const selectedCount = Math.min(config.questionCount, uniquePool.length);
    const selectedSlice = uniquePool.slice(0, selectedCount);

    // 3. For each unique question, shuffle options and compute correct index
    const processedQuestions: Question[] = selectedSlice.map((q, idx) => {
      const originalCorrectText = q.options[q.answer];
      const shuffledOptions = shuffleArray(q.options);
      const newCorrectIndex = shuffledOptions.indexOf(originalCorrectText);

      return {
        ...q,
        id: idx + 1,
        options: shuffledOptions,
        answer: newCorrectIndex
      };
    });

    setActiveQuestions(processedQuestions);
    setCurrentScreen('quiz');
  };

  // Complete Quiz & record in history
  const handleFinishQuiz = (result: QuizResult) => {
    setLatestResult(result);
    const updatedHistory = [result, ...history];
    setHistory(updatedHistory);
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updatedHistory));
    } catch {
      // storage failsafe
    }
    setCurrentScreen('result');
  };

  // Navigation handlers
  const handleNavTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const handleHeroStart = () => {
    if (studentInfo && studentInfo.name) {
      setCurrentScreen('config');
    } else {
      setCurrentScreen('student-form');
    }
  };

  const handleExploreTopic = (topicId: string) => {
    setPreselectedTopic(topicId as TopicId);
    if (studentInfo && studentInfo.name) {
      setCurrentScreen('config');
    } else {
      setCurrentScreen('student-form');
    }
  };

  const handleBack = () => {
    if (currentScreen === 'student-form') setCurrentScreen('hero');
    else if (currentScreen === 'config') setCurrentScreen('hero');
    else if (currentScreen === 'quiz') setCurrentScreen('config');
    else if (currentScreen === 'result') setCurrentScreen('config');
    else if (currentScreen === 'vietnamese-review') setCurrentScreen('hero');
    else if (currentScreen === 'essay-practice') setCurrentScreen('hero');
    else if (currentScreen === 'face-id') setCurrentScreen('hero');
  };

  const handleSaveAvatar = (avatarUrl: string, fortune?: any) => {
    const updated: StudentInfo = {
      ...(studentInfo || { name: 'Học sinh', className: '7A' }),
      avatarUrl,
      fortuneResult: fortune
    };
    setStudentInfo(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(updated));
    } catch {
      // storage failsafe
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#0e0407] text-[#f7eedc] ${settings.highContrast ? 'contrast-125' : ''}`}>
      
      {/* Universal Royal Navigation Header */}
      <HeaderNav
        currentScreen={currentScreen}
        studentInfo={studentInfo}
        settings={settings}
        onNavigate={handleNavTo}
        onBack={currentScreen !== 'hero' ? handleBack : undefined}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onToggleSound={() => handleUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {currentScreen === 'hero' && (
          <HeroHome 
            onStart={handleHeroStart}
            onExploreTopic={handleExploreTopic}
            onOpenVietnamese={() => setCurrentScreen('vietnamese-review')}
            onOpenEssay={() => setCurrentScreen('essay-practice')}
            onOpenFaceId={() => setCurrentScreen('face-id')}
            soundEnabled={settings.soundEnabled}
          />
        )}

        {currentScreen === 'student-form' && (
          <StudentForm
            initialData={studentInfo}
            onSubmit={handleSaveStudent}
            onBack={() => setCurrentScreen('hero')}
            soundEnabled={settings.soundEnabled}
          />
        )}

        {currentScreen === 'config' && (
          <ConfigScreen
            studentInfo={studentInfo || { name: 'Học sinh', className: '7A' }}
            onStartQuiz={handleStartQuiz}
            onBack={() => setCurrentScreen('hero')}
            soundEnabled={settings.soundEnabled}
            preselectedTopicId={preselectedTopic}
          />
        )}

        {currentScreen === 'quiz' && activeConfig && (
          <QuizScreen
            studentInfo={studentInfo || { name: 'Học sinh', className: '7A' }}
            config={activeConfig}
            questions={activeQuestions}
            soundEnabled={settings.soundEnabled}
            onFinishQuiz={handleFinishQuiz}
            onExit={() => setCurrentScreen('config')}
          />
        )}

        {currentScreen === 'result' && latestResult && (
          <ResultScreen
            result={latestResult}
            soundEnabled={settings.soundEnabled}
            onRetry={() => {
              if (activeConfig) handleStartQuiz(activeConfig);
            }}
            onSelectAnother={() => setCurrentScreen('config')}
            onGoHome={() => setCurrentScreen('hero')}
          />
        )}

        {currentScreen === 'vietnamese-review' && (
          <VietnameseReviewScreen
            onBack={() => setCurrentScreen('hero')}
          />
        )}

        {currentScreen === 'essay-practice' && (
          <EssayPracticeScreen
            student={studentInfo || { name: 'Học sinh Lớp 7', className: '7A' }}
            onBack={() => setCurrentScreen('hero')}
          />
        )}

        {currentScreen === 'face-id' && (
          <RoyalFaceIdScreen
            studentInfo={studentInfo}
            onSaveAvatar={handleSaveAvatar}
            onBack={() => setCurrentScreen('hero')}
            soundEnabled={settings.soundEnabled}
          />
        )}
      </main>

      {/* History & Settings Modals */}
      <HistoryModal
        isOpen={isHistoryOpen}
        history={history}
        soundEnabled={settings.soundEnabled}
        onClose={() => setIsHistoryOpen(false)}
        onClearHistory={handleClearHistory}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        studentInfo={studentInfo}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateSettings={handleUpdateSettings}
        onEditProfile={() => setCurrentScreen('student-form')}
      />

      {/* Imperial Nature Scenery (Hoa Mẫu Đơn, Hoa Hồng, Hoa Cúc, Cây Tre & Chim Lượn Bay) */}
      {settings.animationsEnabled && <RoyalNatureScenery />}

      {/* Royal Music Player (Hỗ trợ YouTube, TikTok, Instagram & Preset Cổ Phong) */}
      <RoyalMusicPlayer soundEnabled={settings.soundEnabled} />

      {/* Royal Footer */}
      <footer className="w-full py-4 border-t border-[#d4af37]/30 bg-[#140409]/90 text-center text-xs text-[#b89e7e]">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-royal font-bold text-[#ffd700]">
            HỌC VĂN KHÔNG KHÓ • ÔN TẬP NGỮ VĂN 7 QUỐC GIA
          </span>
          <span className="font-serif italic text-[11px] text-[#e0ceb5]">
            Theo chương trình SGK Ngữ văn 7 Tập 1 (Bộ Kết nối tri thức với cuộc sống)
          </span>
          <span className="text-[10px] text-[#ffd700]">
            Giáo viên hướng dẫn: Giáo viên AI
          </span>
        </div>
      </footer>

    </div>
  );
}
