import React, { useState } from 'react';
import { User, School, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { StudentInfo } from '../types';
import { RoyalCorner, ImperialLotus, ImperialSeal, RoyalDivider } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface StudentFormProps {
  initialData: StudentInfo | null;
  onSubmit: (info: StudentInfo) => void;
  onBack: () => void;
  soundEnabled: boolean;
}

export const StudentForm: React.FC<StudentFormProps> = ({
  initialData,
  onSubmit,
  onBack,
  soundEnabled
}) => {
  const [name, setName] = useState(initialData?.name || '');
  const [className, setClassName] = useState(initialData?.className || '');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedClass = className.trim();

    if (!trimmedName || !trimmedClass) {
      setErrorMsg('Em hãy điền đầy đủ tên và lớp trước khi tiếp tục nhé.');
      royalAudio.playIncorrect(soundEnabled);
      return;
    }

    setErrorMsg('');
    royalAudio.playCorrect(soundEnabled);
    onSubmit({ name: trimmedName, className: trimmedClass });
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#250a14]/95 via-[#1c070f]/95 to-[#120409]/95 border-2 border-[#d4af37]/70 shadow-[0_20px_50px_rgba(0,0,0,0.8)] p-6 sm:p-10">
        
        {/* Palace Corner Ornaments */}
        <RoyalCorner position="top-left" className="absolute top-2 left-2" />
        <RoyalCorner position="top-right" className="absolute top-2 right-2" />
        <RoyalCorner position="bottom-left" className="absolute bottom-2 left-2" />
        <RoyalCorner position="bottom-right" className="absolute bottom-2 right-2" />

        {/* Inner border */}
        <div className="absolute inset-3 border border-[#d4af37]/20 rounded-xl pointer-events-none" />

        {/* Header with seal */}
        <div className="text-center mb-6">
          <div className="flex justify-center items-center space-x-2 mb-2">
            <ImperialLotus size={28} />
            <ImperialSeal text="DANH BỘ" subtext="NGƯỜI HỌC" size="sm" />
            <ImperialLotus size={28} />
          </div>

          <h2 className="font-royal text-2xl sm:text-3xl font-black gold-text-shimmer uppercase tracking-wider">
            THÔNG TIN NGƯỜI HỌC
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#e0cfb8] mt-1">
            Ghi danh vào Bảng vàng Thư viện Quốc gia
          </p>
        </div>

        <RoyalDivider className="my-4" />

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Error notification */}
          {errorMsg && (
            <div className="flex items-center space-x-2 p-3 bg-[#7f1d1d]/40 border border-[#ef4444]/60 rounded-lg text-xs sm:text-sm text-[#fecaca] animate-pulse">
              <AlertCircle className="w-4 h-4 text-[#ef4444] shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* 1. Họ và tên */}
          <div className="space-y-1.5 text-left">
            <label 
              htmlFor="student-name-input"
              className="block font-royal text-xs sm:text-sm font-bold tracking-wider text-[#ffd700] uppercase"
            >
              1. HỌ VÀ TÊN
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#d4af37]">
                <User className="w-4 h-4" />
              </div>
              <input
                id="student-name-input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Nhập tên của em…"
                className="w-full pl-10 pr-4 py-3 bg-[#17050b] border border-[#d4af37]/50 focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700] rounded-xl text-sm sm:text-base text-[#fdfbf7] placeholder-[#8c7457] outline-none transition-all"
                autoFocus
              />
            </div>
          </div>

          {/* 2. Lớp */}
          <div className="space-y-1.5 text-left">
            <label 
              htmlFor="student-class-input"
              className="block font-royal text-xs sm:text-sm font-bold tracking-wider text-[#ffd700] uppercase"
            >
              2. LỚP
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#d4af37]">
                <School className="w-4 h-4" />
              </div>
              <input
                id="student-class-input"
                type="text"
                value={className}
                onChange={(e) => {
                  setClassName(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Ví dụ: 7A1"
                className="w-full pl-10 pr-4 py-3 bg-[#17050b] border border-[#d4af37]/50 focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700] rounded-xl text-sm sm:text-base text-[#fdfbf7] placeholder-[#8c7457] outline-none transition-all"
              />
            </div>
          </div>

          <p className="text-[11px] text-[#bda78a] font-serif italic text-left">
            * Thông tin chỉ dùng để ghi danh trên Bảng Vinh Danh và lưu trên thiết bị của em.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 pt-3">
            <button
              id="student-form-back-btn"
              type="button"
              onClick={onBack}
              className="w-1/3 py-3 rounded-xl bg-[#2b0c16] hover:bg-[#3d1120] border border-[#d4af37]/40 text-xs sm:text-sm font-semibold text-[#eedfc7] transition-all"
            >
              QUAY LẠI
            </button>

            <button
              id="student-form-submit-btn"
              type="submit"
              className="w-2/3 py-3 rounded-xl bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] hover:from-[#fff176] hover:to-[#ffd54f] text-[#1f080f] font-royal font-black text-xs sm:text-sm tracking-wider uppercase border border-[#fff9c4] shadow-[0_0_15px_rgba(255,215,0,0.4)] flex items-center justify-center space-x-2 transition-all transform active:scale-98"
            >
              <span>TIẾP TỤC</span>
              <ArrowRight className="w-4 h-4" />
              <Sparkles className="w-3.5 h-3.5 text-[#800000]" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
