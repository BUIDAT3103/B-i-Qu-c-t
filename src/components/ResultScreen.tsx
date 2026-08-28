import React, { useState, useEffect } from 'react';
import { 
  Award, RotateCcw, Home, BookOpen, CheckCircle, XCircle, 
  HelpCircle, Sparkles, Clock, Target, Calendar, User, School,
  ArrowRight, ShieldCheck, ChevronDown, ChevronUp, Coins, Crown
} from 'lucide-react';
import { QuizResult, UserAnswerRecord } from '../types';
import { RoyalCorner, ImperialLotus, ImperialSeal, RoyalDivider } from './RoyalDecoration';
import { ImperialIllustration } from './ImperialIllustration';
import { royalAudio } from '../utils/audio';

interface ResultScreenProps {
  result: QuizResult;
  soundEnabled: boolean;
  onRetry: () => void;
  onSelectAnother: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  soundEnabled,
  onRetry,
  onSelectAnother,
  onGoHome
}) => {
  const [showWrongList, setShowWrongList] = useState<boolean>(false);
  const [expandedQuestionIndex, setExpandedQuestionIndex] = useState<number | null>(null);

  const wrongAnswers = result.userAnswers.filter(a => !a.isCorrect);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins} phút ${secs} giây`;
  };

  // Play audio on mount based on rank
  useEffect(() => {
    if (result.accuracy === 100 || result.accuracy >= 80) {
      royalAudio.playCheeringApplause(soundEnabled);
    } else if (result.accuracy >= 50) {
      royalAudio.playConfiscationGong(soundEnabled);
    } else {
      royalAudio.playExecutionDrums(soundEnabled);
    }
  }, [result.accuracy, soundEnabled]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-center">
      
      {/* GRAND ROYAL IMPERIAL DECREE CONTAINER */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#2a0b16]/95 via-[#1e0710]/95 to-[#120409]/95 border-2 border-[#d4af37] shadow-[0_25px_80px_rgba(0,0,0,0.9)] p-6 sm:p-10 md:p-12 overflow-hidden">
        
        {/* 4 Palace Corner Ornaments */}
        <RoyalCorner position="top-left" className="absolute top-3 left-3" />
        <RoyalCorner position="top-right" className="absolute top-3 right-3" />
        <RoyalCorner position="bottom-left" className="absolute bottom-3 left-3" />
        <RoyalCorner position="bottom-right" className="absolute bottom-3 right-3" />

        {/* Inner Gold Foil Border */}
        <div className="absolute inset-3.5 sm:inset-5 border border-[#d4af37]/30 rounded-2xl pointer-events-none" />

        {/* Imperial Seal and Title */}
        <div className="flex items-center justify-center space-x-3 mb-3">
          <ImperialLotus size={32} />
          <ImperialSeal text="KHẢO THÍ" subtext="HOÀNG CUNG" size="sm" />
          <ImperialLotus size={32} />
        </div>

        <h1 className="font-royal text-2xl sm:text-4xl md:text-5xl font-black gold-text-shimmer uppercase tracking-widest drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          KẾT QUẢ KHẢO THÍ HOÀNG TRIỀU
        </h1>
        <p className="font-serif italic text-xs sm:text-base text-[#e5d4bc] mt-1 tracking-wider">
          Sắc phong tước hiệu & phán quyết dành cho học sĩ Ngữ văn 7
        </p>

        <RoyalDivider className="my-5" />

        {/* DEDICATED IMPERIAL DECREE & ARTISTIC ILLUSTRATION */}
        <div className="my-6">
          <ImperialIllustration
            rank={result.imperialRank}
            accuracy={result.accuracy}
            studentName={result.studentName}
            className={result.className}
            goldBars={result.goldBars}
          />
        </div>

        {/* Student & Teacher Info Card */}
        <div className="max-w-xl mx-auto p-4 rounded-xl bg-[#17050b]/90 border border-[#d4af37]/40 grid grid-cols-2 gap-3 text-left mb-6 shadow-md">
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-[#ffd700] shrink-0" />
            <div>
              <span className="text-[10px] text-[#bda78a] block font-royal">HỌC TRÒ</span>
              <span className="text-sm font-bold text-[#fef08a]">{result.studentName}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <School className="w-4 h-4 text-[#ffd700] shrink-0" />
            <div>
              <span className="text-[10px] text-[#bda78a] block font-royal">LỚP HỌC</span>
              <span className="text-sm font-bold text-[#fef08a]">{result.className}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 col-span-2 pt-2 border-t border-[#d4af37]/20">
            <ShieldCheck className="w-4 h-4 text-[#ffd700] shrink-0" />
            <div>
              <span className="text-[10px] text-[#bda78a] block font-royal">KHẢO QUAN ĐỒNG HÀNH</span>
              <span className="text-xs font-semibold text-[#fed7aa]">{result.teacherName}</span>
            </div>
          </div>
        </div>

        {/* Score & Gold Spotlight Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-6">
          
          {/* Score Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#3b0f1c] to-[#1c060d] border border-[#ffd700]/70 shadow-lg flex flex-col items-center justify-center">
            <span className="font-royal text-xs font-bold text-[#fcd34d] uppercase tracking-wider mb-1">
              ĐIỂM SỐ ĐẠT ĐƯỢC
            </span>
            <div className="font-heading text-4xl sm:text-5xl font-black text-[#ffd700] drop-shadow">
              {result.score} <span className="text-xl text-[#fef08a]/70 font-normal">/ 10</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-[#eedfc7]">
              {result.correctCount} / {result.totalQuestions} câu đúng ({result.accuracy}%)
            </div>
          </div>

          {/* Gold Bars Earned Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#3b0f1c] to-[#1c060d] border border-amber-400 shadow-lg flex flex-col items-center justify-center">
            <span className="font-royal text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
              THỎI VÀNG THƯỞNG
            </span>
            <div className="font-heading text-4xl sm:text-5xl font-black text-amber-300 drop-shadow flex items-center space-x-2">
              <Coins className="w-8 h-8 text-yellow-300 fill-yellow-400" />
              <span>{result.goldBars}</span>
            </div>
            <div className="mt-1 text-xs font-semibold text-amber-100">
              {result.accuracy >= 80 ? 'Vàng bạc châu báu rơi không xuể' : result.accuracy >= 50 ? 'Đã bị tịch thu gia sản' : 'Bị tịch thu sung công'}
            </div>
          </div>

          {/* Badge Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#3b0f1c] to-[#1c060d] border border-[#ffd700]/70 shadow-lg flex flex-col items-center justify-center">
            <span className="font-royal text-xs font-bold text-[#fcd34d] uppercase tracking-wider mb-1">
              DANH HIỆU KHẢO THÍ
            </span>
            <div className="inline-flex items-center space-x-1.5 my-1">
              <Award className="w-5 h-5 text-[#ffd700]" />
              <span className="font-royal text-sm sm:text-base font-black gold-text-shimmer uppercase tracking-wide">
                {result.badgeTitle}
              </span>
            </div>
            <p className="text-[11px] text-[#d6c2a5] font-serif italic max-w-xs mt-1">
              “{result.badgeDescription}”
            </p>
          </div>

        </div>

        {/* Detailed Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-3xl mx-auto text-left text-xs mb-6">
          <div className="p-3 rounded-xl bg-[#19060d] border border-[#d4af37]/30">
            <span className="text-[10px] text-[#a89073] block font-royal">CHỦ ĐỀ</span>
            <span className="font-semibold text-[#eedfc7] truncate block">{result.topicTitle}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#19060d] border border-[#d4af37]/30">
            <span className="text-[10px] text-[#a89073] block font-royal">KỸ NĂNG</span>
            <span className="font-semibold text-[#eedfc7] truncate block">{result.skillTitle}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#19060d] border border-[#d4af37]/30">
            <span className="text-[10px] text-[#a89073] block font-royal">THỜI GIAN LÀM</span>
            <span className="font-semibold text-[#eedfc7] flex items-center space-x-1">
              <Clock className="w-3 h-3 text-[#ffd700]" />
              <span>{formatTime(result.timeSpentSeconds)}</span>
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#19060d] border border-[#d4af37]/30">
            <span className="text-[10px] text-[#a89073] block font-royal">NGÀY KHẢO THÍ</span>
            <span className="font-semibold text-[#eedfc7] flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-[#ffd700]" />
              <span>{result.date}</span>
            </span>
          </div>
        </div>

        {/* Review Wrong Questions Trigger Button */}
        {wrongAnswers.length > 0 ? (
          <div className="mb-6">
            <button
              id="result-show-wrong-btn"
              type="button"
              onClick={() => {
                royalAudio.playClick(soundEnabled);
                setShowWrongList(!showWrongList);
              }}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#450a17] hover:bg-[#5c0e20] text-[#fecdd3] border border-[#f43f5e] font-royal font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md transition-all cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-[#fb7185]" />
              <span>XEM LẠI CÂU CHƯA ĐÚNG ({wrongAnswers.length} CÂU)</span>
              {showWrongList ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-[#064e3b]/80 border-2 border-[#10b981] text-xs sm:text-sm text-[#a7f3d0] font-bold mb-6 max-w-lg mx-auto shadow-[0_0_20px_rgba(16,185,129,0.5)]">
            ✨ Tuyệt đỉnh Hoàng Hậu! Em đã trả lời đúng 100% tất cả các câu hỏi!
          </div>
        )}

        {/* Expandable Wrong Answers Review List */}
        {showWrongList && wrongAnswers.length > 0 && (
          <div className="max-w-3xl mx-auto space-y-4 my-6 text-left border-t border-[#d4af37]/30 pt-6">
            <h3 className="font-royal text-sm sm:text-base font-bold text-[#ffd700] uppercase tracking-wider">
              DANH SÁCH CÂU CHƯA ĐÚNG ĐỂ RÚT KINH NGHIỆM ({wrongAnswers.length})
            </h3>

            {wrongAnswers.map((rec, rIdx) => {
              const isExpanded = expandedQuestionIndex === rIdx;
              const optionLetters = ['A', 'B', 'C', 'D'];

              return (
                <div 
                  key={rIdx}
                  className="rounded-xl parchment-card p-4 sm:p-5 border-2 border-[#b8860b] shadow-md transition-all"
                >
                  <div 
                    onClick={() => setExpandedQuestionIndex(isExpanded ? null : rIdx)}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#ef4444] text-white flex items-center justify-center font-royal font-bold text-xs shrink-0">
                        ✕
                      </span>
                      <h4 className="font-heading font-bold text-sm sm:text-base text-[#2d1208] line-clamp-1">
                        Câu {rec.question.id} — {rec.question.lesson}
                      </h4>
                    </div>

                    <button className="text-xs text-[#8b6508] font-bold underline">
                      {isExpanded ? 'Thu gọn' : 'Xem chi tiết'}
                    </button>
                  </div>

                  <p className="font-body text-xs sm:text-sm text-[#3b1d11] mt-2 leading-relaxed">
                    {rec.question.question}
                  </p>

                  {/* Detailed review */}
                  {isExpanded && (
                    <div className="mt-4 pt-3 border-t border-[#b8860b]/30 space-y-2 text-xs sm:text-sm">
                      <div className="p-2.5 rounded-lg bg-[#fee2e2] text-[#991b1b] border border-[#fca5a5]">
                        <strong>Đáp án của em:</strong>{' '}
                        {rec.selectedOption >= 0 
                          ? `${optionLetters[rec.selectedOption]}. ${rec.question.options[rec.selectedOption]}`
                          : 'Chưa chọn đáp án'}
                      </div>

                      <div className="p-2.5 rounded-lg bg-[#dcfce7] text-[#166534] border border-[#86efac]">
                        <strong>Đáp án đúng:</strong>{' '}
                        {`${optionLetters[rec.question.answer]}. ${rec.question.options[rec.question.answer]}`}
                      </div>

                      <div className="p-3 rounded-lg bg-[#fbf6e9] text-[#422006] border border-[#d4af37]/40">
                        <span className="font-royal text-xs font-bold text-[#8b6508] block mb-1">
                          VÌ SAO? (GIẢI THÍCH):
                        </span>
                        <p className="font-body leading-relaxed">{rec.question.explanation}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#d4af37]/30">
          <button
            id="result-retry-btn"
            type="button"
            onClick={() => {
              royalAudio.playClick(soundEnabled);
              onRetry();
            }}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#ffe082] to-[#ffd54f] hover:from-[#fff176] hover:to-[#ffd54f] text-[#1e070e] font-royal font-black text-xs sm:text-sm uppercase tracking-wider border border-[#fff9c4] shadow-md flex items-center space-x-2 transition-all transform active:scale-98 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>KHẢO THÍ LẠI ĐỂ THĂNG HÀM</span>
          </button>

          <button
            id="result-choose-another-btn"
            type="button"
            onClick={() => {
              royalAudio.playClick(soundEnabled);
              onSelectAnother();
            }}
            className="px-5 py-3 rounded-xl bg-[#3b0f1c] hover:bg-[#501325] text-[#eedfc7] hover:text-[#ffd700] font-semibold text-xs sm:text-sm border border-[#d4af37]/50 flex items-center space-x-2 transition-all cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>CHỌN BÀI HỌC KHÁC</span>
          </button>

          <button
            id="result-home-btn"
            type="button"
            onClick={() => {
              royalAudio.playClick(soundEnabled);
              onGoHome();
            }}
            className="px-5 py-3 rounded-xl bg-[#200810] hover:bg-[#330c1a] text-[#eedfc7] font-semibold text-xs sm:text-sm border border-[#d4af37]/40 flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>VỀ HOÀNG CUNG</span>
          </button>
        </div>

      </div>

    </div>
  );
};
