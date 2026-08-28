export type SkillType =
  | 'TẤT CẢ'
  | 'ĐỌC'
  | 'THỰC HÀNH TIẾNG VIỆT'
  | 'VIẾT'
  | 'NÓI VÀ NGHE'
  | 'CỦNG CỐ, MỞ RỘNG'
  | 'THỰC HÀNH ĐỌC'
  | 'ĐỌC MỞ RỘNG'
  | 'ÔN TẬP HỌC KÌ I'
  | 'TỔNG KẾT BÀI 1'
  | 'TỔNG KẾT BÀI 2'
  | 'TỔNG KẾT BÀI 3'
  | 'TỔNG KẾT BÀI 4'
  | 'TỔNG KẾT BÀI 5'
  | 'TỔNG KẾT HỌC KÌ I';

export type DifficultyLevel = 1 | 2 | 3 | 4;

export type TopicId = 'all' | '01' | '02' | '03' | '04' | '05';

export type ImperialRank = 
  | 'TRANG_NGUYEN' 
  | 'BANG_NHAN' 
  | 'THAM_HOA' 
  | 'TU_TAI' 
  | 'HOANG_HAU' 
  | 'HOANG_QUY_PHI' 
  | 'TICH_THU_GIA_SAN' 
  | 'CHEM_DAU';

export interface TopicInfo {
  id: TopicId;
  code: string;
  title: string;
  subtitle: string;
  iconName: string;
  texts: string[];
  description: string;
}

export interface Question {
  id: number;
  lesson: string;
  skill: SkillType;
  level: DifficultyLevel;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  sourceText?: string;
}

export interface StudentInfo {
  name: string;
  className: string;
  gender?: 'male' | 'female';
  avatarUrl?: string;
  fortuneResult?: FaceFortuneResult;
}

export interface FaceFeatureReading {
  name: string;
  feature: string;
  meaning: string;
  score: number; // 1-10
}

export interface FaceFortuneResult {
  overallAura: string; // e.g. "Tướng Mạo Trạng Nguyên - Phú Quý Thông Tuệ"
  scholarTitle: string; // e.g. "Bậc Thượng Thư Học Bộ Hoàng Cung"
  auraColor: string; // e.g. "Hoàng Kim Ngũ Sắc"
  physiognomyScore: number; // 8.5 - 10
  features: {
    forehead: FaceFeatureReading;
    eyes: FaceFeatureReading;
    eyebrows: FaceFeatureReading;
    nose: FaceFeatureReading;
    mouth: FaceFeatureReading;
    chin: FaceFeatureReading;
  };
  studyDestiny: string;
  literatureTalent: string;
  auspiciousAdvice: string;
  luckyElements: {
    luckyColor: string;
    luckyNumber: number;
    luckyWord: string;
    luckyTopic: string;
  };
  royalDecree: string;
  analyzedAt: string;
}

export type RoyalFilterId = 
  | 'none'
  | 'queen_crown' 
  | 'scholar_hat' 
  | 'dragon_robe' 
  | 'golden_halo' 
  | 'scholar_monocle'
  | 'imperial_frame';

export interface RoyalFilterOption {
  id: RoyalFilterId;
  name: string;
  subtitle: string;
  icon: string;
  description: string;
  category: 'crown' | 'robe' | 'aura' | 'accessory' | 'frame';
}

export interface QuizConfig {
  topicId: TopicId;
  skill: SkillType;
  level: DifficultyLevel;
  questionCount: number;
  isPracticeMode: boolean; // Instant feedback & explanations
}

export interface UserAnswerRecord {
  question: Question;
  selectedOption: number; // 0..3 or -1
  isCorrect: boolean;
}

export interface QuizResult {
  id: string;
  studentName: string;
  className: string;
  teacherName: string;
  topicTitle: string;
  skillTitle: string;
  level: DifficultyLevel;
  date: string;
  score: number; // 0 - 10 scale
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  accuracy: number; // percentage 0 - 100
  timeSpentSeconds: number;
  goldBars: number; // Number of gold bars earned
  imperialRank: ImperialRank;
  rankTitle: string;
  rankSubtitle: string;
  rankDecreeText: string;
  badgeTitle: string;
  badgeDescription: string;
  userAnswers: UserAnswerRecord[];
}

export interface BadgeInfo {
  id: string;
  title: string;
  description: string;
  minAccuracy: number;
  icon: string;
  color: string;
}

export interface AppSettings {
  soundEnabled: boolean;
  animationsEnabled: boolean;
  highContrast: boolean;
}

export type ScreenType =
  | 'hero'
  | 'student-form'
  | 'config'
  | 'quiz'
  | 'result'
  | 'essay-practice'
  | 'vietnamese-review'
  | 'face-id';

// ==================== TẬP LÀM VĂN TYPES ====================
export interface EssayPromptTemplate {
  id: string;
  genre: string;
  lessonOrigin: string;
  title: string;
  prompt: string;
  sgkRequirements: string[];
  suggestedOutline: {
    introduction: string;
    body: string[];
    conclusion: string;
  };
  sampleExcerpt?: string;
}

export interface EssayScoreBreakdown {
  structure: number; // Max 2.0
  content: number; // Max 3.0
  emotionAndDepth: number; // Max 2.0
  expression: number; // Max 2.0
  grammarSpelling: number; // Max 1.0
}

export interface SpellingGrammarError {
  original: string;
  correction: string;
  reason: string;
}

export interface ClumsyFix {
  originalClumsy: string;
  refinedSmooth: string;
  technique: string;
}

export interface ReflectivePrompt {
  isGood: boolean;
  reflectiveQuestion: string;
  suggestionsToElevate: string[];
}

export interface MoralTeaching {
  hasVulgarLanguage: boolean;
  detectedWords: string[];
  moralLesson: string;
  quotedProverbs: string[];
  correctionGuidance: string;
}

export interface OffTopicAssessment {
  isOffTopic: boolean;
  verdict: string; // e.g. "LẠC ĐỀ HOÀN TOÀN - KHÔNG ĐIỂM (0.0 ĐIỂM)" or "ĐÚNG ĐỀ BÀI"
  explanation: string;
  remedyGuide: string; // Hướng dẫn kéo bài viết về đúng ý đề bài
}

export interface RequirementCompliance {
  wordCount: number;
  expectedLength: string; // ví dụ: "Đoạn văn 150 - 200 chữ" hoặc "Bài văn 300 - 500 chữ"
  isLengthAdequate: boolean;
  lengthFeedback: string;
  isPromptFocusMaintained: boolean;
  focusFeedback: string;
  keyIdeasAddressed: string[];
  keyIdeasMissing: string[];
}

export interface EssayEvaluation {
  overallScore: number;
  scoreBreakdown: EssayScoreBreakdown;
  examinerTitle: string;
  generalVerdict: string;
  strengths: string[];
  criticalWeaknesses: string[];
  detailedCritique: {
    structureAnalysis: string;
    contentAnalysis: string;
    expressionAnalysis: string;
  };
  spellingAndGrammarErrors: SpellingGrammarError[];
  clicheAndFlawWarnings: string[];
  exemplaryUpgrade: string;
  royalAdvice: string;
  // Enhanced modules for comprehensive text correction & moral teaching
  clumsyFixes?: ClumsyFix[];
  reflectivePrompt?: ReflectivePrompt;
  moralTeaching?: MoralTeaching;
  // Strict prompt & off-topic & length compliance modules
  offTopicAssessment?: OffTopicAssessment;
  requirementCompliance?: RequirementCompliance;
}

export interface SavedEssay {
  id: string;
  studentName: string;
  date: string;
  prompt: string;
  genre: string;
  content: string;
  evaluation: EssayEvaluation;
}

// ==================== ÔN TẬP TIẾNG VIỆT TYPES ====================
export interface VietnameseTopicLesson {
  id: string;
  title: string;
  badge: string;
  lessonName: string;
  coreRule: string;
  structureDiagram: string;
  sgkExamples: Array<{
    sentence: string;
    analysis: string;
    highlight: string;
  }>;
  commonPitfalls: string[];
  drills: Array<{
    id: string;
    prompt: string;
    originalSentence: string;
    task: string;
    hint: string;
    solution: string;
  }>;
}

export interface SentenceAnalysisResult {
  syntacticStructure: {
    adverbials: string[];
    subject: string;
    predicate: string;
    complements: string[];
  };
  isExpanded: boolean;
  expansionDetails: string;
  rhetoricalDevices: string[];
  grammaticalErrors: string[];
  expertComment: string;
}

