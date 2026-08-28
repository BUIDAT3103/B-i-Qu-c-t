import React from 'react';
import { X, Volume2, VolumeX, Eye, Sparkles, User, Info, Check } from 'lucide-react';
import { AppSettings, StudentInfo } from '../types';
import { ImperialLotus, ImperialSeal } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface SettingsModalProps {
  isOpen: boolean;
  settings: AppSettings;
  studentInfo: StudentInfo | null;
  onClose: () => void;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onEditProfile: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  settings,
  studentInfo,
  onClose,
  onUpdateSettings,
  onEditProfile
}) => {
  if (!isOpen) return null;

  const toggleSound = () => {
    const next = !settings.soundEnabled;
    royalAudio.playClick(next);
    onUpdateSettings({ ...settings, soundEnabled: next });
  };

  const toggleAnimations = () => {
    royalAudio.playClick(settings.soundEnabled);
    onUpdateSettings({ ...settings, animationsEnabled: !settings.animationsEnabled });
  };

  const toggleContrast = () => {
    royalAudio.playClick(settings.soundEnabled);
    onUpdateSettings({ ...settings, highContrast: !settings.highContrast });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-[#1e0710] border-2 border-[#d4af37] shadow-2xl overflow-hidden text-left">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#d4af37]/40 flex items-center justify-between bg-[#280a15]">
          <div className="flex items-center space-x-2.5">
            <ImperialLotus size={28} />
            <div>
              <h3 className="font-royal text-lg font-bold gold-text-shimmer uppercase">
                CÀI ĐẶT ỨNG DỤNG
              </h3>
              <p className="text-xs text-[#d1b996] font-serif italic">
                Tùy chỉnh không gian học tập quốc gia
              </p>
            </div>
          </div>

          <button
            id="settings-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#3b0f1c] hover:bg-[#501325] text-[#eedfc7] border border-[#d4af37]/30 transition-all"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Setting items */}
        <div className="p-5 space-y-4">
          
          {/* Sound Setting */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#2a0b16] border border-[#d4af37]/30">
            <div className="flex items-center space-x-3">
              {settings.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#ffd700]" />
              ) : (
                <VolumeX className="w-5 h-5 text-stone-500" />
              )}
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#fdfbf7]">Âm Thanh Chuông & Khánh</h4>
                <p className="text-[11px] text-[#bda78a]">Hiệu ứng âm thanh khi bấm và trả lời</p>
              </div>
            </div>

            <button
              id="settings-toggle-sound-btn"
              type="button"
              onClick={toggleSound}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                settings.soundEnabled
                  ? 'bg-[#ffd700] text-[#1c060d]'
                  : 'bg-stone-800 text-stone-400 border border-stone-700'
              }`}
            >
              {settings.soundEnabled ? 'BẬT' : 'TẮT'}
            </button>
          </div>

          {/* Animations Setting */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#2a0b16] border border-[#d4af37]/30">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-[#ffd700]" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#fdfbf7]">Hiệu Ứng Chuyển Cảnh</h4>
                <p className="text-[11px] text-[#bda78a]">Chuyển trang mềm mại như lật giấy da</p>
              </div>
            </div>

            <button
              id="settings-toggle-anim-btn"
              type="button"
              onClick={toggleAnimations}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                settings.animationsEnabled
                  ? 'bg-[#ffd700] text-[#1c060d]'
                  : 'bg-stone-800 text-stone-400 border border-stone-700'
              }`}
            >
              {settings.animationsEnabled ? 'BẬT' : 'TẮT'}
            </button>
          </div>

          {/* High Contrast Reading Mode */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#2a0b16] border border-[#d4af37]/30">
            <div className="flex items-center space-x-3">
              <Eye className="w-5 h-5 text-[#ffd700]" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#fdfbf7]">Độ Tương Phản Đọc Sách</h4>
                <p className="text-[11px] text-[#bda78a]">Tăng độ tương phản chữ để đọc dễ dàng</p>
              </div>
            </div>

            <button
              id="settings-toggle-contrast-btn"
              type="button"
              onClick={toggleContrast}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                settings.highContrast
                  ? 'bg-[#ffd700] text-[#1c060d]'
                  : 'bg-stone-800 text-stone-400 border border-stone-700'
              }`}
            >
              {settings.highContrast ? 'BẬT' : 'TẮT'}
            </button>
          </div>

          {/* Student Profile Shortcut */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#2a0b16] border border-[#d4af37]/30">
            <div className="flex items-center space-x-3">
              <User className="w-5 h-5 text-[#ffd700]" />
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#fdfbf7]">Hồ Sơ Người Học</h4>
                <p className="text-[11px] text-[#bda78a]">
                  {studentInfo?.name ? `${studentInfo.name} (${studentInfo.className})` : 'Chưa nhập thông tin'}
                </p>
              </div>
            </div>

            <button
              id="settings-edit-profile-btn"
              type="button"
              onClick={() => {
                onClose();
                onEditProfile();
              }}
              className="px-3 py-1.5 rounded-lg bg-[#3b0f1c] hover:bg-[#501325] text-xs font-bold text-[#ffd700] border border-[#d4af37]/40"
            >
              ĐỔI
            </button>
          </div>

          {/* System Info Footnote */}
          <div className="p-3 rounded-xl bg-[#150409] border border-[#d4af37]/20 text-[11px] text-[#bda78a] space-y-1">
            <div className="flex items-center space-x-1.5 text-[#ffd700] font-royal font-bold">
              <Info className="w-3.5 h-3.5" />
              <span>HỌC VĂN KHÔNG KHÓ - GIÁO VIÊN HƯỚNG DẪN: GIÁO VIÊN AI</span>
            </div>
            <p>• Bám sát SGK Ngữ văn 7 Tập 1 - Kết nối tri thức với cuộc sống</p>
            <p>• Dữ liệu lưu an toàn trên trình duyệt của em</p>
          </div>

        </div>

      </div>
    </div>
  );
};
