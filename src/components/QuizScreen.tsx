import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, CheckCircle, XCircle, 
  HelpCircle, Sparkles, BookOpen, Send, Flame, 
  Coins, Moon, AlertTriangle, ShieldAlert
} from 'lucide-react';
import { Question, QuizConfig, StudentInfo, UserAnswerRecord, QuizResult, ImperialRank } from '../types';
import { RoyalCorner, ImperialLotus, ImperialSeal, RoyalDivider } from './RoyalDecoration';
import { BADGES_DATA } from '../data/questionBank';
import { royalAudio } from '../utils/audio';

interface QuizScreenProps {
  studentInfo: StudentInfo;
  config: QuizConfig;
  questions: Question[];
  soundEnabled: boolean;
  onFinishQuiz: (result: QuizResult) => void;
  onExit: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  studentInfo,
  config,
  questions,
  soundEnabled,
  onFinishQuiz,
  onExit
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [qIndex: number]: number }>({});
  const [answeredState, setAnsweredState] = useState<{ [qIndex: number]: boolean }>({});
  
  // Realtime game mechanics requested by the user
  const [goldBars, setGoldBars] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [recentGoldReward, setRecentGoldReward] = useState<boolean>(false);
  const [recentWrongAlert, setRecentWrongAlert] = useState<boolean>(false);

  const [startTime] = useState<number>(Date.now());
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);

  const currentQ = questions[currentIndex];
  const total = questions.length;
  const selectedOptionIndex = userAnswers[currentIndex] ?? -1;
  const isQuestionAnswered = answeredState[currentIndex] === true;

  // Calculate Darkness Level for Progressive Blackout (0% to 95%)
  // As requested: "càng sai màn hình càng dần chuyển màu đen dần tối om không thấy gì nếu sai quá nhiều"
  const darknessPercent = Math.min(wrongCount * 16, 92);

  // Instant Feedback Handler: User selects an option -> Immediate result & consequences
  const handleSelectOption = (idx: number) => {
    if (isQuestionAnswered) return; // Locked once answered for instant consequence

    const isCorrect = idx === currentQ.answer;

    // Save answer
    setUserAnswers(prev => ({
      ...prev,
      [currentIndex]: idx
    }));
    setAnsweredState(prev => ({
      ...prev,
      [currentIndex]: true
    }));

    if (isCorrect) {
      // Reward +1 Gold Bar and golden chime
      setGoldBars(prev => prev + 1);
      setCorrectCount(prev => prev + 1);
      royalAudio.playGoldEarned(soundEnabled);
      setRecentGoldReward(true);
      setTimeout(() => setRecentGoldReward(false), 2000);
    } else {
      // Increase wrong counter -> Screen darkens + dark tension sound
      setWrongCount(prev => prev + 1);
      royalAudio.playDarkTension(soundEnabled);
      setRecentWrongAlert(true);
      setTimeout(() => setRecentWrongAlert(false), 2000);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      royalAudio.playClick(soundEnabled);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < total - 1) {
      royalAudio.playClick(soundEnabled);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSubmit = () => {
    const durationSeconds = Math.round((Date.now() - startTime) / 1000);

    let finalCorrect = 0;
    const answerRecords: UserAnswerRecord[] = questions.map((q, idx) => {
      const selected = userAnswers[idx] ?? -1;
      const isCorrect = selected === q.answer;
      if (isCorrect) finalCorrect++;
      return {
        question: q,
        selectedOption: selected,
        isCorrect
      };
    });

    const finalWrong = total - finalCorrect;
    const rawScore = (finalCorrect / total) * 10;
    const score = Math.round(rawScore * 10) / 10;
    const accuracy = Math.round((finalCorrect / total) * 100);

    // Determine Imperial Rank based on user prompt:
    // - 100% -> Sắc phong Trạng Nguyên vinh quy bái tổ (nền đỏ, vàng bạc châu báu rơi)
    // - 80% (>=80% - 99%) -> Đệ nhị danh (Bảng nhãn) (nền vàng, rơi ra bạc)
    // - 70% (>=70% - 79%) -> Đệ tam danh (Thám hoa) (nền hồng, văn thơ lá hoa rơi)
    // - 50% (>=50% - 69%) -> Tú tài (cần rèn luyện thêm)
    // - <50% -> Thư sinh (ôn tập lại)
    let imperialRank: ImperialRank = 'CHEM_DAU';
    let rankTitle = 'THƯ SINH ĐỒNG ẤU (CẦN ÔN TẬP LẠI)';
    let rankSubtitle = 'Lời khuyên nhủ từ Giáo viên AI • Quyết tâm phục hận';
    let rankDecreeText = 'Đạt dưới 50%, kiến thức còn nhiều thiếu sót, hãy bấm Luyện tập lại để Giáo viên AI hướng dẫn giải từng câu!';

    if (accuracy === 100) {
      imperialRank = 'TRANG_NGUYEN';
      rankTitle = 'TRẠNG NGUYÊN (VINH QUY BÁI TỔ)';
      rankSubtitle = 'Sắc phong Chiếu Chỉ Hoàng Cung (Nền Đỏ) • Vàng bạc châu báu rơi đầy điện ngọc';
      rankDecreeText = 'Văn tài quán tuyệt thiên hạ, đối đáp trôi chảy 100% câu đúng, sắc phong Trạng Nguyên vinh quy bái tổ, muôn dân vỗ tay reo mừng!';
      royalAudio.playCheeringApplause(soundEnabled);
    } else if (accuracy >= 80) {
      imperialRank = 'BANG_NHAN';
      rankTitle = 'ĐỆ NHỊ DANH (BẢNG NHÃN)';
      rankSubtitle = 'Sắc phong Chiếu Chỉ Hoàng Triều (Nền Vàng) • Bạc trắng lấp lánh rơi đầy sân đình';
      rankDecreeText = 'Đạt thành tích 80%+ xuất sắc, câu chữ uyển chuyển, sắc phong Đệ Nhị Danh (Bảng Nhãn), ban thưởng thỏi bạc châu sa!';
      royalAudio.playCheeringApplause(soundEnabled);
    } else if (accuracy >= 70) {
      imperialRank = 'THAM_HOA';
      rankTitle = 'ĐỆ TAM DANH (THÁM HOA)';
      rankSubtitle = 'Sắc phong Chiếu Chỉ Cung Đình (Nền Hồng) • Văn thơ lá hoa cánh đào rơi bay';
      rankDecreeText = 'Đạt thành tích 70%+ danh giá, tâm hồn thi sĩ tao nhã, sắc phong Đệ Tam Danh (Thám Hoa), mời dự yến tiệc cung đình thưởng hoa!';
      royalAudio.playCheeringApplause(soundEnabled);
    } else if (accuracy >= 50) {
      imperialRank = 'TU_TAI';
      rankTitle = 'TÚ TÀI TIẾN SĨ (CẦN RÈN LUYỆN THÊM)';
      rankSubtitle = 'Chiếu chỉ rèn luyện kinh sử • Nền Xanh Ngọc Bích';
      rankDecreeText = 'Đạt 50%-69%, đã nắm được kiến thức căn bản nhưng cần rèn luyện thêm để đỗ Trạng Nguyên!';
      royalAudio.playConfiscationGong(soundEnabled);
    } else {
      imperialRank = 'CHEM_DAU';
      royalAudio.playExecutionDrums(soundEnabled);
    }

    // Determine badge
    let earnedBadge = BADGES_DATA[0];
    for (const b of BADGES_DATA) {
      if (accuracy >= b.minAccuracy) {
        earnedBadge = b;
      }
    }

    const result: QuizResult = {
      id: 'quiz-' + Date.now(),
      studentName: studentInfo.name,
      className: studentInfo.className,
      teacherName: 'Giáo viên AI',
      topicTitle: config.topicId === 'all' ? 'Ôn tập tổng hợp Tập 1' : `Bài 0${config.topicId}`,
      skillTitle: config.skill,
      level: config.level,
      date: new Date().toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      score,
      totalQuestions: total,
      correctCount: finalCorrect,
      wrongCount: finalWrong,
      accuracy,
      timeSpentSeconds: durationSeconds,
      goldBars,
      imperialRank,
      rankTitle,
      rankSubtitle,
      rankDecreeText,
      badgeTitle: earnedBadge.title,
      badgeDescription: earnedBadge.description,
      userAnswers: answerRecords
    };

    onFinishQuiz(result);
  };

  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);
  const answeredCount = Object.keys(userAnswers).length;

  return (
    <div className="relative min-h-screen pb-16 overflow-hidden">

      {/* DYNAMIC PROGRESSIVE DARKNESS OVERLAY (MÀN HÌNH TỐI DẦN KHI SAI) */}
      {darknessPercent > 0 && (
        <div 
          className="fixed inset-0 pointer-events-none z-30 transition-all duration-700 ease-in-out"
          style={{
            backgroundColor: `rgba(0, 0, 0, ${darknessPercent / 100})`,
            boxShadow: `inset 0 0 ${wrongCount * 35}px rgba(185, 28, 28, ${Math.min(wrongCount * 0.2, 0.8)})`
          }}
        />
      )}

      {/* Extreme darkness red vignette danger mist when wrongCount >= 4 */}
      {wrongCount >= 4 && (
        <div className="fixed inset-0 pointer-events-none z-30 bg-gradient-to-t from-red-950/40 via-transparent to-black/60 animate-pulse" />
      )}

      {/* Floating Notifications */}
      {recentGoldReward && (
        <div className="fixed top-20 right-6 z-50 animate-bounce bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-stone-950 font-royal font-black text-sm px-4 py-2 rounded-xl shadow-[0_0_25px_#ffd700] border-2 border-white flex items-center space-x-2">
          <Coins className="w-5 h-5 text-amber-900 fill-amber-700" />
          <span>+1 THỎI VÀNG QUỐC GIA!</span>
        </div>
      )}

      {recentWrongAlert && (
        <div className="fixed top-20 left-6 z-50 animate-pulse bg-gradient-to-r from-red-700 via-rose-900 to-black text-white font-royal font-black text-xs sm:text-sm px-4 py-2 rounded-xl shadow-[0_0_25px_#ef4444] border-2 border-red-500 flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-red-300" />
          <span>TRẢ LỜI SAI! MÀN ĐÊM BUÔNG XUỐNG ({wrongCount} LẦN SAI)</span>
        </div>
      )}

      <div className="relative z-40 max-w-4xl mx-auto px-4 py-6 md:py-8 space-y-6">
        
        {/* TOP STATUS BAR: GOLD COUNTER & DARKNESS LEVEL */}
        <div className="p-4 rounded-2xl bg-[#1f070f]/95 border-2 border-[#d4af37]/50 shadow-2xl space-y-3 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            
            {/* Question Index Display */}
            <div className="flex items-center space-x-2">
              <span className="font-royal text-lg sm:text-xl font-black gold-text-shimmer">
                CÂU {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded bg-[#350d18] text-[#fcd34d] border border-[#d4af37]/40 font-bold">
                Mức {currentQ.level}
              </span>
            </div>

            {/* GOLD INVENTORY & DARKNESS LEVEL */}
            <div className="flex items-center space-x-3">
              {/* Gold Bars Counter */}
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-amber-900/90 to-amber-700/90 border border-amber-400 text-amber-200 font-royal font-black text-xs sm:text-sm shadow-[0_0_12px_rgba(251,191,36,0.5)]">
                <Coins className="w-4 h-4 text-yellow-300 fill-yellow-400 animate-spin" />
                <span>{goldBars} THỎI VÀNG</span>
              </div>

              {/* Darkness Danger Level */}
              <div className={`flex items-center space-x-1 px-3 py-1 rounded-xl border text-xs font-bold ${
                wrongCount === 0
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                  : wrongCount < 3
                  ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                  : 'bg-red-950/90 border-red-500 text-red-300 animate-pulse'
              }`}>
                <Moon className="w-3.5 h-3.5" />
                <span>Hắc ám: {darknessPercent}%</span>
              </div>
            </div>

            {/* Topic & Answered Info */}
            <div className="flex items-center space-x-2 text-xs text-[#eedfc7]">
              <span className="px-2 py-0.5 rounded bg-[#120408] text-[#ffd700] border border-[#d4af37]/20 font-serif truncate max-w-[150px]">
                {currentQ.lesson}
              </span>
              <span className="text-xs text-[#eedfc7]">
                Đã làm: <strong className="text-[#ffd700]">{answeredCount}</strong>/{total}
              </span>
            </div>
          </div>

          {/* Custom Royal Progress Bar */}
          <div className="w-full bg-[#120408] h-2.5 rounded-full overflow-hidden border border-[#d4af37]/40 p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-[#b45309] via-[#f59e0b] to-[#ffd700] rounded-full transition-all duration-300 shadow-[0_0_10px_#ffd700]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* MAIN PARCHMENT QUESTION CARD */}
        <div className="relative rounded-2xl parchment-card p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-left min-h-[440px] flex flex-col justify-between overflow-hidden border-2 border-[#b8860b]">
          
          {/* Corner Ornaments */}
          <RoyalCorner position="top-left" className="absolute top-2 left-2 text-[#8b6508]" />
          <RoyalCorner position="top-right" className="absolute top-2 right-2 text-[#8b6508]" />
          <RoyalCorner position="bottom-left" className="absolute bottom-2 left-2 text-[#8b6508]" />
          <RoyalCorner position="bottom-right" className="absolute bottom-2 right-2 text-[#8b6508]" />

          {/* Faint Lotus Watermark Background */}
          <div className="absolute right-4 bottom-4 opacity-5 pointer-events-none">
            <ImperialLotus size={200} />
          </div>

          <div>
            {/* Source Text citation badge */}
            {currentQ.sourceText && (
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-[#ebd7af] border border-[#b8860b]/40 text-[11px] text-[#5c3a10] font-serif italic mb-3">
                <BookOpen className="w-3.5 h-3.5 text-[#8b6508]" />
                <span>Văn bản / Kỹ năng: {currentQ.sourceText}</span>
              </div>
            )}

            {/* Question Text */}
            <h3 className="font-heading text-base sm:text-xl md:text-2xl font-bold text-[#2d1208] leading-relaxed mb-6">
              {currentQ.question}
            </h3>

            {/* 4 Large Options (A, B, C, D) with Instant Result Highlighting */}
            <div className="space-y-3 my-4">
              {currentQ.options.map((opt, oIdx) => {
                const optionLetters = ['A', 'B', 'C', 'D'];
                const isSelected = selectedOptionIndex === oIdx;
                const isCorrectOption = oIdx === currentQ.answer;

                let cardBgStyle = 'bg-[#fffcf4] hover:bg-[#faebd0] border-[#cbb387] text-[#331c11]';
                let badgeBgStyle = 'bg-[#e8d2a6] text-[#4a2800] border-[#b8860b]';

                if (isQuestionAnswered) {
                  if (isCorrectOption) {
                    cardBgStyle = 'bg-[#dcfce7] border-[#16a34a] text-[#14532d] ring-2 ring-[#22c55e] shadow-md';
                    badgeBgStyle = 'bg-[#22c55e] text-white border-[#15803d]';
                  } else if (isSelected && !isCorrectOption) {
                    cardBgStyle = 'bg-[#fee2e2] border-[#dc2626] text-[#7f1d1d] ring-2 ring-[#ef4444] shadow-md';
                    badgeBgStyle = 'bg-[#ef4444] text-white border-[#b91c1c]';
                  } else {
                    cardBgStyle = 'opacity-60 bg-[#f5f0e1] border-[#d4caa8] text-[#6b5847]';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    id={`option-${currentIndex}-${oIdx}`}
                    type="button"
                    disabled={isQuestionAnswered}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full p-3.5 sm:p-4 rounded-xl border-2 text-left flex items-center space-x-3.5 transition-all duration-200 ${
                      isQuestionAnswered ? 'cursor-default' : 'cursor-pointer transform hover:-translate-y-0.5'
                    } ${cardBgStyle}`}
                  >
                    <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-royal font-black text-sm border ${badgeBgStyle}`}>
                      {optionLetters[oIdx]}
                    </span>

                    <span className="font-body text-xs sm:text-sm md:text-base font-medium leading-normal flex-1">
                      {opt}
                    </span>

                    {isQuestionAnswered && isCorrectOption && (
                      <div className="flex items-center space-x-1 text-[#16a34a] font-bold text-xs">
                        <CheckCircle className="w-5 h-5 shrink-0" />
                        <span className="hidden sm:inline">ĐÚNG</span>
                      </div>
                    )}
                    {isQuestionAnswered && isSelected && !isCorrectOption && (
                      <div className="flex items-center space-x-1 text-[#dc2626] font-bold text-xs">
                        <XCircle className="w-5 h-5 shrink-0" />
                        <span className="hidden sm:inline">SAI</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* INSTANT EXPLANATION BOX ("VÌ SAO?") */}
            {isQuestionAnswered && (
              <div className={`mt-5 p-4 rounded-xl border-2 transition-all shadow-inner ${
                selectedOptionIndex === currentQ.answer
                  ? 'bg-[#f0fdf4] border-[#86efac] text-[#14532d]'
                  : 'bg-[#fff1f2] border-[#fecdd3] text-[#881337]'
              }`}>
                <div className="flex items-center justify-between font-royal font-bold text-sm sm:text-base mb-1">
                  {selectedOptionIndex === currentQ.answer ? (
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-[#16a34a]" />
                      <span className="text-[#16a34a]">CHÍNH XÁC! (+1 THỎI VÀNG)</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-[#e11d48]" />
                      <span className="text-[#e11d48]">CHƯA CHÍNH XÁC!</span>
                      <span className="text-xs font-serif font-normal text-stone-600 ml-2">
                        (Đáp án đúng: <strong className="text-[#15803d]">{['A', 'B', 'C', 'D'][currentQ.answer]}</strong>)
                      </span>
                    </div>
                  )}

                  <span className="text-xs font-serif italic text-stone-600">
                    {selectedOptionIndex === currentQ.answer ? 'Thưởng 1 thỏi vàng' : 'Màn đêm phủ tối dần'}
                  </span>
                </div>

                <div className="mt-2 pt-2 border-t border-stone-300/70">
                  <span className="font-royal text-xs font-bold text-[#8b6508] uppercase tracking-wider block mb-0.5">
                    VÌ SAO? (GIẢI NGHĨA HOÀNG CUNG):
                  </span>
                  <p className="text-xs sm:text-sm font-body leading-relaxed text-[#2c1809]">
                    {currentQ.explanation}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between pt-6 mt-4 border-t border-[#b8860b]/30">
            <button
              id="quiz-prev-btn"
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className={`px-4 sm:px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center space-x-1.5 transition-all ${
                currentIndex === 0
                  ? 'opacity-40 cursor-not-allowed bg-stone-200 text-stone-500 border-stone-300'
                  : 'bg-[#faf0d7] hover:bg-[#f3e2ba] text-[#422006] border-[#b8860b]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>CÂU TRƯỚC</span>
            </button>

            {currentIndex < total - 1 ? (
              <button
                id="quiz-next-btn"
                type="button"
                onClick={handleNext}
                className="px-5 sm:px-7 py-2.5 rounded-xl bg-gradient-to-r from-[#991b1b] to-[#7f1d1d] hover:from-[#b91c1c] hover:to-[#991b1b] text-white border border-[#ffd700] text-xs sm:text-sm font-royal font-bold uppercase tracking-wider flex items-center space-x-2 shadow-md transition-all transform active:scale-98"
              >
                <span>CÂU TIẾP THEO</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="quiz-submit-btn"
                type="button"
                onClick={() => setShowConfirmSubmit(true)}
                className="px-6 sm:px-8 py-2.5 rounded-xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#ffd700] text-[#1e070e] border-2 border-[#fff9c4] text-xs sm:text-sm font-royal font-black uppercase tracking-wider flex items-center space-x-2 shadow-[0_0_15px_rgba(255,215,0,0.5)] transition-all transform active:scale-98"
              >
                <Send className="w-4 h-4" />
                <span>NỘP BÀI KHẢO THÍ</span>
              </button>
            )}
          </div>

        </div>

        {/* Direct Quick Jump Bar */}
        <div className="p-3 rounded-xl bg-[#1b060d]/90 border border-[#d4af37]/40 flex flex-wrap items-center justify-center gap-1.5 backdrop-blur-sm">
          <span className="text-[11px] text-[#cbb89b] font-royal font-bold mr-2">DANH SÁCH:</span>
          {questions.map((q, qIdx) => {
            const isDone = answeredState[qIdx] === true;
            const isCorrect = userAnswers[qIdx] === q.answer;
            const isCurrent = qIdx === currentIndex;

            let btnStyle = 'bg-[#290c15] text-[#bda98c] border-[#d4af37]/20';
            if (isCurrent) {
              btnStyle = 'bg-[#ffd700] text-[#1c060d] ring-2 ring-white scale-110 shadow-md font-black';
            } else if (isDone) {
              btnStyle = isCorrect
                ? 'bg-[#166534] text-[#dcfce7] border-[#22c55e]'
                : 'bg-[#991b1b] text-[#fee2e2] border-[#ef4444]';
            }

            return (
              <button
                key={qIdx}
                id={`quick-jump-btn-${qIdx}`}
                type="button"
                onClick={() => {
                  royalAudio.playClick(soundEnabled);
                  setCurrentIndex(qIdx);
                }}
                className={`w-7 h-7 rounded text-[11px] font-royal font-bold transition-all border ${btnStyle}`}
              >
                {qIdx + 1}
              </button>
            );
          })}
        </div>

        {/* Confirmation Modal Before Submission */}
        {showConfirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-md p-6 rounded-2xl bg-[#200810] border-2 border-[#d4af37] text-center space-y-4 shadow-2xl">
              <ImperialLotus size={36} />
              <h4 className="font-royal text-xl font-black gold-text-shimmer uppercase">
                XÁC NHẬN NỘP BÀI KHẢO THÍ
              </h4>
              <p className="text-xs sm:text-sm text-[#eedfc7] leading-relaxed">
                Em đã hoàn thành <strong className="text-[#ffd700]">{answeredCount}/{total}</strong> câu hỏi. 
                Hiện em đang tích lũy <strong className="text-[#ffd700]">{goldBars} thỏi vàng</strong>.
                {answeredCount < total && (
                  <span className="text-[#f87171] block mt-1">
                    (Còn {total - answeredCount} câu chưa chọn)
                  </span>
                )}
                Em đã sẵn sàng diện kiến Hoàng Triều để nhận Sắc Phong hoặc Phán Quyết chưa?
              </p>

              <div className="flex items-center justify-center space-x-3 pt-2">
                <button
                  id="submit-cancel-btn"
                  type="button"
                  onClick={() => setShowConfirmSubmit(false)}
                  className="px-4 py-2 rounded-xl bg-[#2d0f18] hover:bg-[#421523] border border-[#d4af37]/40 text-xs font-semibold text-[#eedfc7]"
                >
                  LÀM TIẾP
                </button>
                <button
                  id="submit-confirm-btn"
                  type="button"
                  onClick={handleSubmit}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] text-[#1e070e] font-royal font-black text-xs uppercase tracking-wider border border-[#fff9c4] shadow-md"
                >
                  XÁC NHẬN NỘP
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
