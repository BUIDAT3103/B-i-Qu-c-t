import React from 'react';
import { Home, BookOpen, History, Settings, ArrowLeft, Volume2, VolumeX, UserCheck, Feather, Sparkles, Camera, Crown, Compass } from 'lucide-react';
import { StudentInfo, AppSettings, ScreenType } from '../types';
import { ImperialLotus } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface HeaderNavProps {
  currentScreen: ScreenType;
  studentInfo: StudentInfo | null;
  settings: AppSettings;
  onNavigate: (screen: ScreenType) => void;
  onBack?: () => void;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onToggleSound: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentScreen,
  studentInfo,
  settings,
  onNavigate,
  onBack,
  onOpenHistory,
  onOpenSettings,
  onToggleSound
}) => {
  const handleAction = (cb: () => void) => {
    royalAudio.playClick(settings.soundEnabled);
    cb();
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#16060c]/90 border-b border-[#d4af37]/40 shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between">
        
        {/* Brand & Imperial Seal */}
        <div 
          onClick={() => handleAction(() => onNavigate('hero'))}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="relative">
            <ImperialLotus size={34} className="group-hover:rotate-12 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-full bg-[#d4af37]/10 blur-sm pointer-events-none" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-royal text-base sm:text-lg font-black tracking-wider gold-text-shimmer drop-shadow">
                HỌC VĂN KHÔNG KHÓ
              </span>
              <span className="hidden md:inline-block px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-[#7f1d1d]/80 text-[#fef08a] border border-[#d4af37]/60 rounded">
                QUỐC GIA
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-[#d1b894] font-serif italic -mt-0.5">
              GIÁO VIÊN HƯỚNG DẪN: GIÁO VIÊN AI
            </p>
          </div>
        </div>

        {/* Student Tag with Avatar if active */}
        {studentInfo && studentInfo.name && (
          <div 
            onClick={() => handleAction(() => onNavigate('face-id'))}
            className="hidden xl:flex items-center space-x-2 px-3 py-1 bg-[#2a0e16]/90 hover:bg-[#3d1320] border border-[#d4af37]/50 rounded-full text-xs text-[#e5c158] cursor-pointer transition-all shadow-inner group"
            title="Nhấn để xem hoặc đổi ảnh đại diện FaceID & Luận tướng mạo"
          >
            {studentInfo.avatarUrl ? (
              <div className="relative">
                <img 
                  src={studentInfo.avatarUrl} 
                  alt={studentInfo.name} 
                  className="w-6 h-6 rounded-full object-cover border-2 border-[#ffd700] shadow"
                />
                <Crown className="w-3 h-3 text-[#ffd700] absolute -top-1.5 -right-1.5 fill-[#ffd700]" />
              </div>
            ) : (
              <UserCheck className="w-3.5 h-3.5 text-[#ffd700]" />
            )}
            <span className="font-semibold text-[#ffd700] group-hover:underline">{studentInfo.name}</span>
            <span className="text-[#997b4d]">|</span>
            <span className="font-serif italic text-[#fce7f3]">{studentInfo.className}</span>
            <span className="text-[10px] bg-[#7f1d1d] text-[#fef08a] px-1.5 py-0.2 rounded text-xs font-mono">FaceID</span>
          </div>
        )}

        {/* Action Navigation Controls */}
        <div className="flex items-center space-x-1 sm:space-x-1.5">
          {onBack && currentScreen !== 'hero' && (
            <button
              id="nav-back-btn"
              onClick={() => handleAction(onBack)}
              className="flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#2d0f17] hover:bg-[#431422] border border-[#d4af37]/40 text-[#f5ecd5] hover:text-[#ffd700] transition-all"
              title="Quay lại"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">QUAY LẠI</span>
            </button>
          )}

          <button
            id="nav-home-btn"
            onClick={() => handleAction(() => onNavigate('hero'))}
            className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              currentScreen === 'hero'
                ? 'bg-gradient-to-r from-[#851e2b] to-[#a82937] text-white border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                : 'bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden md:inline">TRANG CHỦ</span>
          </button>

          {/* Ôn trắc nghiệm */}
          <button
            id="nav-quiz-btn"
            onClick={() => handleAction(() => {
              if (studentInfo && studentInfo.name) {
                onNavigate('config');
              } else {
                onNavigate('student-form');
              }
            })}
            className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              currentScreen === 'config' || currentScreen === 'quiz' || currentScreen === 'result'
                ? 'bg-gradient-to-r from-[#851e2b] to-[#a82937] text-white border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                : 'bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#ffd700]" />
            <span className="hidden md:inline">TRẮC NGHIỆM</span>
          </button>

          {/* Ôn tập Tiếng Việt */}
          <button
            id="nav-vietnamese-btn"
            onClick={() => handleAction(() => onNavigate('vietnamese-review'))}
            className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              currentScreen === 'vietnamese-review'
                ? 'bg-gradient-to-r from-[#851e2b] to-[#a82937] text-white border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                : 'bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#ffd700]" />
            <span className="hidden sm:inline">TIẾNG VIỆT</span>
          </button>

          {/* Luyện tập Làm văn (Tiến sĩ chấm bài) */}
          <button
            id="nav-essay-btn"
            onClick={() => handleAction(() => onNavigate('essay-practice'))}
            className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              currentScreen === 'essay-practice'
                ? 'bg-gradient-to-r from-[#851e2b] to-[#a82937] text-white border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                : 'bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30'
            }`}
          >
            <Feather className="w-3.5 h-3.5 text-[#ffd700]" />
            <span className="hidden sm:inline">LÀM VĂN</span>
          </button>

          {/* FaceID & Bói Tướng Mặt Quốc Gia */}
          <button
            id="nav-faceid-btn"
            onClick={() => handleAction(() => onNavigate('face-id'))}
            className={`flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              currentScreen === 'face-id'
                ? 'bg-gradient-to-r from-[#851e2b] to-[#a82937] text-white border border-[#ffd700] shadow-[0_0_10px_rgba(212,175,55,0.4)]'
                : 'bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30'
            }`}
            title="FaceID & Bói Tướng Mặt Quốc Gia"
          >
            <Camera className="w-3.5 h-3.5 text-[#ffd700]" />
            <span className="hidden sm:inline">FACE ID & TƯỚNG MẶT</span>
          </button>

          <button
            id="nav-history-btn"
            onClick={() => handleAction(onOpenHistory)}
            className="flex items-center space-x-1 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] hover:text-[#ffd700] border border-[#d4af37]/30 transition-all"
            title="Lịch sử kết quả"
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">LỊCH SỬ</span>
          </button>

          {/* Sound Toggle */}
          <button
            id="nav-sound-btn"
            onClick={() => handleAction(onToggleSound)}
            className="p-1.5 sm:px-2 py-1.5 text-xs rounded-lg bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30 hover:border-[#ffd700] transition-all"
            title={settings.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            aria-label="Cài đặt âm thanh"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#ffd700]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-stone-400" />
            )}
          </button>

          {/* Settings Modal */}
          <button
            id="nav-settings-btn"
            onClick={() => handleAction(onOpenSettings)}
            className="p-1.5 sm:px-2 py-1.5 text-xs rounded-lg bg-[#200b12] hover:bg-[#38121f] text-[#f6edd9] border border-[#d4af37]/30 hover:border-[#ffd700] transition-all"
            title="Cài đặt ứng dụng"
            aria-label="Cài đặt"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </header>
  );
};
