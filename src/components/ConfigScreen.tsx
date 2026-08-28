import React, { useState, useMemo } from 'react';
import { 
  Bird, Music, Heart, Compass, Sparkles, BookOpen, 
  CheckCircle2, Flame, Swords, Crown, Play, Eye, Layers
} from 'lucide-react';
import { TopicId, SkillType, DifficultyLevel, QuizConfig, StudentInfo } from '../types';
import { TOPICS_DATA, QUESTION_BANK, TOPIC_QUESTIONS_MAP } from '../data/questionBank';
import { RoyalCorner, RoyalHeaderRibbon } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface ConfigScreenProps {
  studentInfo: StudentInfo;
  onStartQuiz: (config: QuizConfig) => void;
  onBack: () => void;
  soundEnabled: boolean;
  preselectedTopicId?: TopicId;
}

const SKILLS_LIST: SkillType[] = [
  'TẤT CẢ',
  'ĐỌC',
  'THỰC HÀNH TIẾNG VIỆT',
  'VIẾT',
  'NÓI VÀ NGHE',
  'CỦNG CỐ, MỞ RỘNG',
  'THỰC HÀNH ĐỌC',
  'ĐỌC MỞ RỘNG',
  'ÔN TẬP HỌC KÌ I'
];

const QUESTION_COUNTS = [5, 10, 20, 30, 50, 100, 200];

const LEVELS_CONFIG = [
  {
    level: 1 as DifficultyLevel,
    name: 'MỨC 1 — KHỞI ĐẦU',
    target: 'Nhận biết',
    desc: 'Làm quen và ghi nhớ kiến thức cơ bản.',
    icon: BookOpen,
    accentColor: '#38bdf8'
  },
  {
    level: 2 as DifficultyLevel,
    name: 'MỨC 2 — KHÁM PHÁ',
    target: 'Thông hiểu',
    desc: 'Hiểu nội dung và nhận ra ý nghĩa sâu sắc.',
    icon: Flame,
    accentColor: '#4ade80'
  },
  {
    level: 3 as DifficultyLevel,
    name: 'MỨC 3 — THỬ TÀI',
    target: 'Vận dụng',
    desc: 'Áp dụng kiến thức để giải quyết câu hỏi.',
    icon: Swords,
    accentColor: '#fbbf24'
  },
  {
    level: 4 as DifficultyLevel,
    name: 'MỨC 4 — BẬC THẦY',
    target: 'Vận dụng cao',
    desc: 'Thử thách khả năng suy luận và kết nối.',
    icon: Crown,
    accentColor: '#f43f5e'
  }
];

export const ConfigScreen: React.FC<ConfigScreenProps> = ({
  studentInfo,
  onStartQuiz,
  onBack,
  soundEnabled,
  preselectedTopicId = 'all'
}) => {
  const [selectedTopic, setSelectedTopic] = useState<TopicId>(preselectedTopicId);
  const [selectedSkill, setSelectedSkill] = useState<SkillType>('TẤT CẢ');
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isPracticeMode, setIsPracticeMode] = useState<boolean>(true);

  // Helper icon renderer
  const getTopicIcon = (name: string) => {
    switch (name) {
      case 'Bird': return <Bird className="w-5 h-5 text-[#ffd700]" />;
      case 'Music': return <Music className="w-5 h-5 text-[#ffd700]" />;
      case 'Heart': return <Heart className="w-5 h-5 text-[#ffd700]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#ffd700]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#ffd700]" />;
      default: return <BookOpen className="w-5 h-5 text-[#ffd700]" />;
    }
  };

  // Filter pool preview using TOPIC_QUESTIONS_MAP
  const availableQuestionsCount = useMemo(() => {
    const basePool = selectedTopic === 'all' 
      ? QUESTION_BANK 
      : (TOPIC_QUESTIONS_MAP[selectedTopic] || []);

    return basePool.filter(q => {
      const skillMatch = selectedSkill === 'TẤT CẢ' || q.skill === selectedSkill;
      const levelMatch = selectedLevel === 'all' || q.level === selectedLevel;
      return skillMatch && levelMatch;
    }).length;
  }, [selectedTopic, selectedSkill, selectedLevel]);

  const handleStart = () => {
    royalAudio.playRoyalFanfare(soundEnabled);
    onStartQuiz({
      topicId: selectedTopic,
      skill: selectedSkill,
      level: selectedLevel === 'all' ? 1 : selectedLevel,
      questionCount: questionCount,
      isPracticeMode
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 space-y-8">
      
      {/* Royal Header */}
      <div className="text-center">
        <RoyalHeaderRibbon 
          title="CHỌN HÀNH TRÌNH ÔN TẬP" 
          subtitle={`Học sinh: ${studentInfo.name} • Lớp: ${studentInfo.className} • Giáo viên: Hoàng Hậu Nương Nương`} 
        />
      </div>

      {/* SECTION 1: CHỦ ĐỀ / BÀI HỌC */}
      <section className="space-y-3">
        <div className="flex items-center space-x-2 text-left">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700]" />
          <h3 className="font-royal text-base sm:text-lg font-bold text-[#fef08a] uppercase tracking-wider">
            I. CHỌN CHỦ ĐỀ BÀI HỌC (SGK TẬP 1)
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {TOPICS_DATA.map((topic) => {
            const isSelected = selectedTopic === topic.id;
            return (
              <div
                key={topic.id}
                id={`topic-card-${topic.id}`}
                onClick={() => {
                  royalAudio.playClick(soundEnabled);
                  setSelectedTopic(topic.id);
                }}
                className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#3b0f1b] via-[#2d0914] to-[#1e050c] border-2 border-[#ffd700] shadow-[0_8px_25px_rgba(212,175,55,0.35)]'
                    : 'bg-[#1e070f]/80 hover:bg-[#2b0c16]/90 border border-[#d4af37]/35 shadow-md'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-5 h-5 text-[#ffd700] fill-[#ffd700]/20" />
                  </div>
                )}
                
                <div className="flex items-center space-x-2.5 mb-2">
                  <div className="p-2 rounded-lg bg-[#501220]/70 border border-[#d4af37]/40">
                    {getTopicIcon(topic.iconName)}
                  </div>
                  <div>
                    <span className="text-[10px] font-royal font-black text-[#f59e0b] tracking-wider">
                      {topic.code}
                    </span>
                    <h4 className={`text-sm sm:text-base font-heading font-bold ${isSelected ? 'text-[#ffd700]' : 'text-[#fdfbf7]'}`}>
                      {topic.title}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-[#e0ceb5] font-body line-clamp-2 mb-2">
                  {topic.subtitle}
                </p>

                <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-[#d4af37]/15">
                  {topic.texts.slice(0, 3).map((txt, idx) => (
                    <span key={idx} className="text-[10px] px-1.5 py-0.5 rounded bg-[#100307] text-[#cbb694] border border-[#d4af37]/20 truncate max-w-[140px]">
                      {txt}
                    </span>
                  ))}
                  {topic.texts.length > 3 && (
                    <span className="text-[10px] px-1 py-0.5 text-[#e5c158]">
                      +{topic.texts.length - 3}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: NHÓM KỸ NĂNG */}
      <section className="space-y-3">
        <div className="flex items-center space-x-2 text-left">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700]" />
          <h3 className="font-royal text-base sm:text-lg font-bold text-[#fef08a] uppercase tracking-wider">
            II. PHÂN LOẠI KỸ NĂNG
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {SKILLS_LIST.map((sk) => {
            const isSelected = selectedSkill === sk;
            return (
              <button
                key={sk}
                id={`skill-btn-${sk.replace(/\s+/g, '-').toLowerCase()}`}
                type="button"
                onClick={() => {
                  royalAudio.playClick(soundEnabled);
                  setSelectedSkill(sk);
                }}
                className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#991b1b] to-[#b91c1c] text-white border border-[#ffd700] shadow-[0_0_12px_rgba(220,38,38,0.5)]'
                    : 'bg-[#1f070f] hover:bg-[#2e0b17] text-[#eedfc6] border border-[#d4af37]/30'
                }`}
              >
                {sk}
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: 4 MỨC ĐỘ ĐÁNH GIÁ */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-left">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700]" />
            <h3 className="font-royal text-base sm:text-lg font-bold text-[#fef08a] uppercase tracking-wider">
              III. MỨC ĐỘ THỬ THÁCH
            </h3>
          </div>

          <button
            onClick={() => setSelectedLevel('all')}
            className={`text-xs px-2.5 py-1 rounded border transition-all ${
              selectedLevel === 'all'
                ? 'bg-[#d4af37] text-[#1a050b] font-bold border-[#ffd700]'
                : 'text-[#d4af37] border-[#d4af37]/40 hover:bg-[#38101e]'
            }`}
          >
            Tất cả mức độ
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LEVELS_CONFIG.map((lvl) => {
            const isSelected = selectedLevel === lvl.level;
            const Icon = lvl.icon;
            return (
              <div
                key={lvl.level}
                id={`level-card-${lvl.level}`}
                onClick={() => {
                  royalAudio.playClick(soundEnabled);
                  setSelectedLevel(lvl.level);
                }}
                className={`relative p-3.5 rounded-xl cursor-pointer text-left transition-all transform hover:-translate-y-0.5 ${
                  isSelected
                    ? 'bg-[#3b0f1b] border-2 border-[#ffd700] shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : 'bg-[#1e070f]/80 hover:bg-[#2c0c16] border border-[#d4af37]/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-lg bg-[#140409] border border-[#d4af37]/30">
                    <Icon className="w-4 h-4" style={{ color: lvl.accentColor }} />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#120408] text-[#fcd34d] border border-[#d4af37]/30">
                    {lvl.target}
                  </span>
                </div>
                <h4 className="font-royal text-xs sm:text-sm font-bold text-[#fef08a] tracking-wide">
                  {lvl.name}
                </h4>
                <p className="text-xs text-[#d6c2a5] font-serif italic mt-1 leading-snug">
                  “{lvl.desc}”
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: SỐ CÂU HỎI & CHẾ ĐỘ ÔN TẬP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Số câu hỏi (Lên tới 200 câu) */}
        <div className="p-4 rounded-xl bg-[#1e070f]/90 border border-[#d4af37]/40 space-y-2 text-left">
          <div className="flex items-center justify-between">
            <h4 className="font-royal text-xs sm:text-sm font-bold text-[#fef08a] uppercase tracking-wider flex items-center space-x-1.5">
              <Layers className="w-4 h-4 text-[#ffd700]" />
              <span>SỐ CÂU HỎI (KHO TÀNG 200 CÂU / CHỦ ĐỀ)</span>
            </h4>
            <span className="text-[10px] text-[#f59e0b] font-bold">Kho tàng phong phú</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 pt-1">
            {QUESTION_COUNTS.map((cnt) => {
              const isSelected = questionCount === cnt;
              return (
                <button
                  key={cnt}
                  id={`count-btn-${cnt}`}
                  type="button"
                  onClick={() => {
                    royalAudio.playClick(soundEnabled);
                    setQuestionCount(cnt);
                  }}
                  className={`py-2 rounded-lg text-xs sm:text-sm font-bold font-royal transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#ffe082] to-[#ffd54f] text-[#1c060d] border border-[#fff9c4] shadow-[0_0_10px_rgba(255,215,0,0.5)]'
                      : 'bg-[#150409] hover:bg-[#280a13] text-[#eedfc6] border border-[#d4af37]/30'
                  }`}
                >
                  {cnt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chế độ ôn tập: Luyện tập vs Khảo thí */}
        <div className="p-4 rounded-xl bg-[#1e070f]/90 border border-[#d4af37]/40 space-y-2 text-left">
          <h4 className="font-royal text-xs sm:text-sm font-bold text-[#fef08a] uppercase tracking-wider flex items-center space-x-1.5">
            <Eye className="w-4 h-4 text-[#ffd700]" />
            <span>HÌNH THỨC TRẢI NGHIỆM</span>
          </h4>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              id="mode-practice-btn"
              type="button"
              onClick={() => {
                royalAudio.playClick(soundEnabled);
                setIsPracticeMode(true);
              }}
              className={`p-2.5 rounded-lg text-left transition-all ${
                isPracticeMode
                  ? 'bg-[#3b0f1b] border-2 border-[#ffd700] text-[#fef08a] shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                  : 'bg-[#150409] text-[#cbb89b] border border-[#d4af37]/30 hover:bg-[#260912]'
              }`}
            >
              <div className="font-bold text-xs">Luyện Tập Trực Quan</div>
              <div className="text-[10px] text-[#cbb89b] italic mt-0.5">Hiện đáp án & giải thích "Vì sao?" ngay</div>
            </button>

            <button
              id="mode-exam-btn"
              type="button"
              onClick={() => {
                royalAudio.playClick(soundEnabled);
                setIsPracticeMode(false);
              }}
              className={`p-2.5 rounded-lg text-left transition-all ${
                !isPracticeMode
                  ? 'bg-[#3b0f1b] border-2 border-[#ffd700] text-[#fef08a] shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                  : 'bg-[#150409] text-[#cbb89b] border border-[#d4af37]/30 hover:bg-[#260912]'
              }`}
            >
              <div className="font-bold text-xs">Khảo Thí Hoàng Cung</div>
              <div className="text-[10px] text-[#cbb89b] italic mt-0.5">Làm một mạch rồi xem Bảng Vinh Danh</div>
            </button>
          </div>
        </div>

      </div>

      {/* Available questions info bar */}
      <div className="p-3.5 rounded-xl bg-[#18050c] border border-[#d4af37]/30 text-xs text-[#eedfc7] flex items-center justify-between">
        <span>
          Hiện có <strong className="text-[#ffd700]">{availableQuestionsCount}</strong> câu hỏi phù hợp trong kho lưu trữ quốc gia.
          {availableQuestionsCount < questionCount && availableQuestionsCount > 0 && (
            <span className="text-[#fca5a5] ml-2">
              (Hệ thống sẽ lấy tối đa {availableQuestionsCount} câu khả dụng)
            </span>
          )}
          {availableQuestionsCount === 0 && (
            <span className="text-[#ef4444] ml-2 font-bold">
              Chưa có câu hỏi cho bộ lọc này. Hãy thử chọn chủ đề hoặc mức độ khác.
            </span>
          )}
        </span>
      </div>

      {/* Main Start Action */}
      <div className="flex items-center justify-center space-x-4 pt-2">
        <button
          id="config-back-btn"
          type="button"
          onClick={onBack}
          className="px-6 py-3.5 rounded-xl bg-[#260a12] hover:bg-[#3b101d] border border-[#d4af37]/40 text-xs sm:text-sm font-semibold text-[#eedfc7] transition-all"
        >
          QUAY LẠI
        </button>

        <button
          id="config-start-btn"
          type="button"
          disabled={availableQuestionsCount === 0}
          onClick={handleStart}
          className={`px-8 sm:px-14 py-3.5 rounded-xl font-royal font-black text-sm sm:text-base uppercase tracking-widest flex items-center space-x-2.5 transition-all transform active:scale-98 ${
            availableQuestionsCount === 0
              ? 'opacity-50 cursor-not-allowed bg-stone-700 text-stone-300'
              : 'bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] hover:from-[#fff176] hover:to-[#ffd54f] text-[#1c060d] border border-[#fff9c4] shadow-[0_0_20px_rgba(255,215,0,0.4)]'
          }`}
        >
          <Play className="w-5 h-5 fill-current text-[#4a0d17]" />
          <span>BẮT ĐẦU HÀNH TRÌNH</span>
        </button>
      </div>

    </div>
  );
};
