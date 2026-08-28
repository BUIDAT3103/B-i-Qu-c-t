import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Sparkles,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Lightbulb,
  HelpCircle,
  Cpu,
  RefreshCw,
  Award,
  Layers,
  Flame,
  Check
} from 'lucide-react';
import { VietnameseTopicLesson, SentenceAnalysisResult } from '../types';
import { VIETNAMESE_TOPICS_DATA } from '../data/vietnameseData';

interface VietnameseReviewScreenProps {
  onBack: () => void;
}

export const VietnameseReviewScreen: React.FC<VietnameseReviewScreenProps> = ({ onBack }) => {
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'theory' | 'drills' | 'ai-scanner' | 'ai-challenge'>('theory');

  // Interactive Drills State
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});

  // AI Sentence Diagnostic State
  const [inputSentence, setInputSentence] = useState<string>(
    'Vào một buổi sớm mùa xuân khi sương mù còn giăng mắc trên sườn đồi, bầy chim non cất tiếng hót líu lo.'
  );
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<SentenceAnalysisResult | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // AI Challenge State
  const [isGeneratingChallenge, setIsGeneratingChallenge] = useState<boolean>(false);
  const [challengeData, setChallengeData] = useState<{
    question: string;
    sourceSnippet?: string;
    options: string[];
    answer: number;
    explanation: string;
    grammarRule: string;
  } | null>(null);
  const [selectedChallengeOption, setSelectedChallengeOption] = useState<number | null>(null);
  const [hasAnsweredChallenge, setHasAnsweredChallenge] = useState<boolean>(false);

  const activeTopic: VietnameseTopicLesson = VIETNAMESE_TOPICS_DATA[selectedTopicIndex] || VIETNAMESE_TOPICS_DATA[0];

  const toggleSolution = (drillId: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [drillId]: !prev[drillId] }));
  };

  const toggleHint = (drillId: string) => {
    setRevealedHints((prev) => ({ ...prev, [drillId]: !prev[drillId] }));
  };

  // Analyze Sentence with AI Server Endpoint
  const handleAnalyzeSentence = async () => {
    if (!inputSentence.trim()) return;

    setIsAnalyzing(true);
    setAnalysisError(null);
    setAnalysisResult(null);

    try {
      const response = await fetch('/api/vietnamese/analyze-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sentence: inputSentence.trim(),
          topic: activeTopic.title
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Lỗi kết nối phân tích ngữ pháp.');
      }
      setAnalysisResult(data.analysis);
    } catch (err: any) {
      console.error('Error analyzing sentence:', err);
      setAnalysisError(err.message || 'Không thể phân tích ngữ pháp lúc này.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Generate AI Challenge
  const handleGenerateChallenge = async () => {
    setIsGeneratingChallenge(true);
    setChallengeData(null);
    setSelectedChallengeOption(null);
    setHasAnsweredChallenge(false);

    try {
      const response = await fetch('/api/vietnamese/generate-challenge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: activeTopic.title,
          level: 3
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Không thể tạo câu hỏi thử thách lúc này.');
      }
      setChallengeData(data.challenge);
    } catch (err: any) {
      console.error('Error generating challenge:', err);
    } finally {
      setIsGeneratingChallenge(false);
    }
  };

  return (
    <div className="w-full min-h-screen pb-20 pt-4 px-3 sm:px-6 max-w-6xl mx-auto text-[#f5ebd7] font-sans">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between gap-4 mb-6 border-b border-[#d4af37]/30 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2a131b] border border-[#d4af37]/40 text-[#eed8ae] hover:bg-[#3d1a27] hover:border-[#d4af37] text-sm font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
          Về Học Viện Thông Thái
        </button>

        <div className="flex items-center gap-2 text-xs font-serif text-[#f5c768]">
          <BookOpen className="w-4 h-4 text-[#d4af37]" />
          Chuyên Đề Ngữ Văn 7 • KNTT
        </div>
      </div>

      {/* Hero Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#3d1a27] border border-[#d4af37]/60 text-xs font-bold text-[#f5c768] uppercase tracking-widest mb-3 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
          Thực Hành Tiếng Việt Hoàng Cung
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe082] via-[#f5c768] to-[#d4af37] drop-shadow-md">
          ÔN TẬP VÀ THỰC HÀNH TIẾNG VIỆT 7
        </h1>
        <p className="text-sm sm:text-base text-[#b89e7e] max-w-2xl mx-auto mt-2 font-serif italic">
          Khám phá tinh hoa ngữ pháp, tu từ học và quy tắc chính tả SGK Ngữ văn 7. 
          Trau dồi ngòi bút sắc bén cùng Kính Soi Ngữ Pháp AI của Bậc Thầy Ngôn Từ.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Topic Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-[#1b0a11]/90 border-2 border-[#d4af37]/40 rounded-2xl p-4 shadow-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] block mb-3 border-b border-[#d4af37]/20 pb-2">
              Chuyên Đề Tiếng Việt SGK 7
            </span>

            <div className="space-y-2">
              {VIETNAMESE_TOPICS_DATA.map((topic, idx) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicIndex(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs flex items-start gap-3 ${
                    selectedTopicIndex === idx
                      ? 'bg-[#3d1a27] border-[#d4af37] shadow-lg shadow-[#d4af37]/15'
                      : 'bg-[#220d16] border-[#d4af37]/20 hover:border-[#d4af37]/50 text-[#b89e7e]'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg mt-0.5 ${
                      selectedTopicIndex === idx
                        ? 'bg-[#d4af37] text-[#1a050d]'
                        : 'bg-[#2a131b] text-[#d4af37]'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-[#f5c768] font-semibold">{topic.badge}</div>
                    <div className="font-bold text-[#f5ebd7] text-sm mt-0.5 line-clamp-2">{topic.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick AI Scanner Action Banner */}
          <div className="bg-gradient-to-br from-[#2a131b] to-[#17050d] border border-[#d4af37]/40 rounded-2xl p-4 text-center">
            <h4 className="text-xs font-bold uppercase text-[#ffe082] mb-1">
              Kính Soi Ngữ Pháp AI
            </h4>
            <p className="text-xs text-[#b89e7e] mb-3">
              Nhập bất kỳ câu văn nào để AI phân tích cấu trúc C-V, trạng ngữ và biện pháp tu từ ngay lập tức.
            </p>
            <button
              onClick={() => setActiveTab('ai-scanner')}
              className="w-full py-2 px-3 rounded-lg bg-[#d4af37] text-[#1a050d] font-bold text-xs hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              Mở Kính Soi Ngữ Pháp
            </button>
          </div>
        </div>

        {/* Right Content Area (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-2 bg-[#1b0a11] border border-[#d4af37]/30 p-1.5 rounded-xl overflow-x-auto">
            <button
              onClick={() => setActiveTab('theory')}
              className={`flex-1 min-w-[120px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'theory'
                  ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                  : 'text-[#eed8ae] hover:bg-[#2a131b]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Lý Thuyết & Quy Tắc
            </button>
            <button
              onClick={() => setActiveTab('drills')}
              className={`flex-1 min-w-[120px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'drills'
                  ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                  : 'text-[#eed8ae] hover:bg-[#2a131b]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Bài Tập Thực Hành ({activeTopic.drills.length})
            </button>
            <button
              onClick={() => setActiveTab('ai-scanner')}
              className={`flex-1 min-w-[120px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'ai-scanner'
                  ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                  : 'text-[#eed8ae] hover:bg-[#2a131b]'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              Kính Soi Ngữ Pháp AI
            </button>
            <button
              onClick={() => {
                setActiveTab('ai-challenge');
                if (!challengeData) handleGenerateChallenge();
              }}
              className={`flex-1 min-w-[120px] py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'ai-challenge'
                  ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                  : 'text-[#eed8ae] hover:bg-[#2a131b]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              Thử Thách Quốc Gia AI
            </button>
          </div>

          {/* TAB 1: Theory & Diagrams */}
          {activeTab === 'theory' && (
            <div className="bg-[#1b0a11]/95 border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-2xl space-y-6">
              <div>
                <div className="text-xs font-bold text-[#f5c768] uppercase tracking-wider mb-1">
                  {activeTopic.badge}
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-black text-[#ffe082]">
                  {activeTopic.title}
                </h2>
              </div>

              {/* Core Rule */}
              <div className="bg-[#2a131b] border-l-4 border-[#d4af37] p-4 rounded-r-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] block mb-1">
                  Kiến Thức Cốt Lõi SGK
                </span>
                <p className="text-sm text-[#f5ebd7] leading-relaxed whitespace-pre-line font-serif">
                  {activeTopic.coreRule}
                </p>
              </div>

              {/* Structure Diagram */}
              {activeTopic.structureDiagram && (
                <div className="bg-[#12050b] border border-[#d4af37]/30 rounded-xl p-4 text-center">
                  <span className="text-xs font-bold text-[#f5c768] block mb-2 uppercase">
                    Mô Hình Cấu Trúc Ngữ Pháp
                  </span>
                  <div className="font-mono text-xs sm:text-sm text-[#86efac] bg-[#1a050d] p-3 rounded-lg border border-[#d4af37]/20 whitespace-pre-line">
                    {activeTopic.structureDiagram}
                  </div>
                </div>
              )}

              {/* SGK Examples */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f5c768] mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#d4af37]" />
                  Ví Dụ Phân Tích Mẫu Từ SGK
                </h3>
                <div className="space-y-3">
                  {activeTopic.sgkExamples.map((ex, i) => (
                    <div key={i} className="bg-[#220c16] border border-[#d4af37]/20 rounded-xl p-4 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-sm font-bold text-[#ffe082]">"{ex.sentence}"</span>
                        <span className="px-2 py-0.5 rounded bg-[#3d1a27] border border-[#d4af37]/30 text-[10px] text-[#f5c768] whitespace-nowrap">
                          {ex.highlight}
                        </span>
                      </div>
                      <p className="text-[#b89e7e] leading-relaxed italic">{ex.analysis}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Pitfalls */}
              <div className="bg-[#33111b] border border-[#ff6b6b]/40 rounded-xl p-4 text-xs space-y-2">
                <span className="font-bold text-[#ff8e8e] uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-[#ff6b6b]" />
                  Các Bẫy Ngữ Pháp & Lỗi Sai Thường Gặp
                </span>
                <ul className="space-y-1.5 text-[#fecaca]">
                  {activeTopic.commonPitfalls.map((pit, pi) => (
                    <li key={pi} className="flex items-start gap-2">
                      <span className="text-[#ff6b6b] font-bold">•</span>
                      <span>{pit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: Interactive Drills */}
          {activeTab === 'drills' && (
            <div className="bg-[#1b0a11]/95 border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="border-b border-[#d4af37]/30 pb-3">
                <h3 className="text-lg font-serif font-bold text-[#ffe082]">
                  Luyện Tập Thực Hành: {activeTopic.title}
                </h3>
                <p className="text-xs text-[#b89e7e]">
                  Tự suy nghĩ đáp án trước khi mở gợi ý và lời giải mẫu của Ban Giám Khảo.
                </p>
              </div>

              <div className="space-y-6">
                {activeTopic.drills.map((drill, idx) => (
                  <div
                    key={drill.id}
                    className="bg-[#220d16] border border-[#d4af37]/40 rounded-2xl p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#3d1a27] border border-[#d4af37]/40 text-xs font-bold text-[#f5c768]">
                        Bài tập {idx + 1}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-[#f5ebd7]">{drill.prompt}</p>

                    <div className="bg-[#12050b] p-3 rounded-xl border border-[#d4af37]/20 text-sm font-serif italic text-[#ffe082]">
                      "{drill.originalSentence}"
                    </div>

                    <div className="text-xs text-[#dcd0b8] bg-[#2a131b] p-2.5 rounded-lg border border-[#d4af37]/15">
                      <strong className="text-[#f5c768]">Yêu cầu:</strong> {drill.task}
                    </div>

                    {/* Hint & Solution Actions */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-[#d4af37]/20">
                      <button
                        onClick={() => toggleHint(drill.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#2a131b] border border-[#d4af37]/30 text-xs text-[#eed8ae] hover:bg-[#3d1a27] flex items-center gap-1.5"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-[#f5c768]" />
                        {revealedHints[drill.id] ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                      </button>

                      <button
                        onClick={() => toggleSolution(drill.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#3d1a27] border border-[#d4af37] text-xs font-bold text-[#ffe082] hover:bg-[#521c30] flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4ade80]" />
                        {revealedSolutions[drill.id] ? 'Ẩn lời giải mẫu' : 'Xem lời giải mẫu'}
                      </button>
                    </div>

                    {/* Hint Box */}
                    {revealedHints[drill.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-[#2a1b14] border border-[#f59e0b]/40 rounded-xl p-3 text-xs text-[#fed7aa]"
                      >
                        💡 <strong className="text-[#f59e0b]">Gợi ý:</strong> {drill.hint}
                      </motion.div>
                    )}

                    {/* Solution Box */}
                    {revealedSolutions[drill.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-[#142818] border border-[#4ade80]/40 rounded-xl p-4 text-xs text-[#d1fae5] space-y-1"
                      >
                        <div className="font-bold text-[#4ade80] flex items-center gap-1.5">
                          <Check className="w-4 h-4" />
                          Lời Giải Mẫu Mực:
                        </div>
                        <p className="text-sm font-serif italic text-[#ffffff] pt-1">
                          "{drill.solution}"
                        </p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: AI Grammar Diagnostic Tool (Kính Soi Ngữ Pháp) */}
          {activeTab === 'ai-scanner' && (
            <div className="bg-[#1b0a11]/95 border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-2xl space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3d1a27] border border-[#d4af37]/40 text-xs font-bold text-[#f5c768] mb-2">
                  <Cpu className="w-3.5 h-3.5 text-[#d4af37]" />
                  Kính Soi Ngữ Pháp Quốc Gia
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-black text-[#ffe082]">
                  CHẨN ĐOÁN CÚ PHÁP & BIỆN PHÁP TU TỪ TỨC THÌ
                </h3>
                <p className="text-xs text-[#b89e7e]">
                  Nhập bất kỳ câu văn nào (tự sáng tác hoặc trích từ bài viết) để Bậc Thầy Ngữ Pháp phân tách Chủ - Vị, Trạng ngữ và chỉ ra lỗi câu què/cụt.
                </p>
              </div>

              {/* Input Area */}
              <div className="space-y-3">
                <textarea
                  value={inputSentence}
                  onChange={(e) => setInputSentence(e.target.value)}
                  placeholder="Nhập một câu văn cần phân tích cú pháp..."
                  rows={3}
                  className="w-full bg-[#12050b] border-2 border-[#d4af37]/30 rounded-xl p-3 text-sm text-[#f5ebd7] font-serif focus:outline-none focus:border-[#d4af37]"
                />

                <div className="flex justify-end">
                  <button
                    onClick={handleAnalyzeSentence}
                    disabled={isAnalyzing || !inputSentence.trim()}
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f5c768] to-[#d4af37] text-[#1a050d] font-bold text-xs sm:text-sm hover:brightness-110 active:scale-95 disabled:opacity-50 flex items-center gap-2 cursor-pointer transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Đang Khảo Thí Cú Pháp...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        Phân Tích Cú Pháp Ngay
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Analysis Result */}
              {analysisError && (
                <div className="p-3 bg-[#3d141b] border border-[#ff6b6b] rounded-xl text-xs text-[#ffd2d2]">
                  {analysisError}
                </div>
              )}

              {analysisResult && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#220d16] border-2 border-[#d4af37] rounded-2xl p-5 space-y-4"
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#f5c768] border-b border-[#d4af37]/30 pb-2">
                    Kết Quả Khảo Thí Ngữ Pháp
                  </h4>

                  {/* Syntactic Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    {/* Adverbials */}
                    <div className="bg-[#17060e] p-3 rounded-xl border border-[#d4af37]/20">
                      <span className="font-bold text-[#f5c768] block mb-1">Trạng Ngữ (TN):</span>
                      <div className="text-[#86efac] font-serif">
                        {analysisResult.syntacticStructure.adverbials &&
                        analysisResult.syntacticStructure.adverbials.length > 0
                          ? analysisResult.syntacticStructure.adverbials.join(' | ')
                          : 'Không có trạng ngữ'}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="bg-[#17060e] p-3 rounded-xl border border-[#d4af37]/20">
                      <span className="font-bold text-[#f5c768] block mb-1">Chủ Ngữ (CN):</span>
                      <div className="text-[#93c5fd] font-serif">
                        {analysisResult.syntacticStructure.subject || 'Chưa rõ (Khuyết CN)'}
                      </div>
                    </div>

                    {/* Predicate */}
                    <div className="bg-[#17060e] p-3 rounded-xl border border-[#d4af37]/20">
                      <span className="font-bold text-[#f5c768] block mb-1">Vị Ngữ (VN):</span>
                      <div className="text-[#fca5a5] font-serif">
                        {analysisResult.syntacticStructure.predicate || 'Chưa rõ (Khuyết VN)'}
                      </div>
                    </div>
                  </div>

                  {/* Expansion details */}
                  <div className="bg-[#2a131b] p-3 rounded-xl border border-[#d4af37]/20 text-xs">
                    <strong className="text-[#f5c768]">Chi tiết mở rộng thành phần:</strong>
                    <p className="text-[#eed8ae] mt-1">{analysisResult.expansionDetails}</p>
                  </div>

                  {/* Rhetorical Devices */}
                  {analysisResult.rhetoricalDevices && analysisResult.rhetoricalDevices.length > 0 && (
                    <div className="bg-[#2a131b] p-3 rounded-xl border border-[#d4af37]/20 text-xs">
                      <strong className="text-[#4ade80]">Biện pháp tu từ & Nghệ thuật biểu cảm:</strong>
                      <ul className="list-disc list-inside mt-1 text-[#d1fae5]">
                        {analysisResult.rhetoricalDevices.map((dev, i) => (
                          <li key={i}>{dev}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Errors / Warnings */}
                  {analysisResult.grammaticalErrors && analysisResult.grammaticalErrors.length > 0 && (
                    <div className="bg-[#3d141b] p-3 rounded-xl border border-[#ff6b6b]/40 text-xs">
                      <strong className="text-[#ff8e8e] flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Nhận định lỗi ngữ pháp:
                      </strong>
                      <ul className="list-disc list-inside mt-1 text-[#ffd2d2]">
                        {analysisResult.grammaticalErrors.map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Expert Advice */}
                  <div className="bg-[#18050e] p-3.5 rounded-xl border border-[#d4af37]/40 text-xs italic font-serif text-[#ffe082]">
                    "{analysisResult.expertComment}"
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* TAB 4: AI Challenge Generator */}
          {activeTab === 'ai-challenge' && (
            <div className="bg-[#1b0a11]/95 border-2 border-[#d4af37]/40 rounded-2xl p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#d4af37]/30 pb-3">
                <div>
                  <h3 className="text-lg font-serif font-black text-[#ffe082]">
                    THỬ THÁCH TIẾNG VIỆT QUỐC GIA (AI)
                  </h3>
                  <p className="text-xs text-[#b89e7e]">
                    Câu hỏi chuyên sâu được AI tự động sinh ra bám sát SGK Kết nối tri thức.
                  </p>
                </div>
                <button
                  onClick={handleGenerateChallenge}
                  disabled={isGeneratingChallenge}
                  className="px-3.5 py-1.5 rounded-lg bg-[#2a131b] border border-[#d4af37]/40 text-xs text-[#eed8ae] hover:bg-[#3d1a27] flex items-center gap-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#d4af37] ${isGeneratingChallenge ? 'animate-spin' : ''}`} />
                  Tạo câu mới
                </button>
              </div>

              {isGeneratingChallenge ? (
                <div className="py-12 text-center text-xs text-[#b89e7e] flex flex-col items-center gap-2">
                  <RefreshCw className="w-6 h-6 animate-spin text-[#d4af37]" />
                  <span>Ban Giám Khảo Hoàng Cung đang soạn thảo thử thách...</span>
                </div>
              ) : challengeData ? (
                <div className="space-y-4">
                  {challengeData.sourceSnippet && (
                    <div className="bg-[#12050b] p-3 rounded-xl border border-[#d4af37]/20 text-xs font-serif italic text-[#ffe082]">
                      "{challengeData.sourceSnippet}"
                    </div>
                  )}

                  <h4 className="text-sm font-semibold text-[#f5ebd7] leading-relaxed">
                    {challengeData.question}
                  </h4>

                  {/* Options */}
                  <div className="space-y-2">
                    {challengeData.options.map((opt, i) => {
                      const isSelected = selectedChallengeOption === i;
                      const isCorrect = i === challengeData.answer;
                      let btnClass = 'bg-[#220d16] border-[#d4af37]/20 text-[#eed8ae] hover:border-[#d4af37]';

                      if (hasAnsweredChallenge) {
                        if (isCorrect) {
                          btnClass = 'bg-[#142818] border-[#4ade80] text-[#86efac] font-bold';
                        } else if (isSelected) {
                          btnClass = 'bg-[#3d141b] border-[#ff6b6b] text-[#fca5a5]';
                        }
                      } else if (isSelected) {
                        btnClass = 'bg-[#3d1a27] border-[#d4af37] text-[#fff]';
                      }

                      return (
                        <button
                          key={i}
                          disabled={hasAnsweredChallenge}
                          onClick={() => {
                            setSelectedChallengeOption(i);
                            setHasAnsweredChallenge(true);
                          }}
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-center gap-3 ${btnClass}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-[#1b0a11] border border-[#d4af37]/40 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {hasAnsweredChallenge && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#2a131b] border border-[#d4af37]/40 rounded-xl p-4 text-xs space-y-2"
                    >
                      <div className="font-bold text-[#f5c768] flex items-center gap-1.5">
                        <Award className="w-4 h-4" />
                        {selectedChallengeOption === challengeData.answer ? '★ CHÍNH XÁC!' : '✗ CHƯA CHÍNH XÁC!'}
                      </div>
                      <p className="text-[#dcd0b8] leading-relaxed">{challengeData.explanation}</p>
                      <div className="pt-2 border-t border-[#d4af37]/20 text-[11px] text-[#86efac]">
                        <strong>Ghi nhớ cốt lõi:</strong> {challengeData.grammarRule}
                      </div>
                    </motion.div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
