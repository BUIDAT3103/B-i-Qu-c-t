import React, { useState } from 'react';
import { X, Trash2, Award, Calendar, Clock, BookOpen, AlertTriangle } from 'lucide-react';
import { QuizResult } from '../types';
import { ImperialLotus, ImperialSeal } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface HistoryModalProps {
  isOpen: boolean;
  history: QuizResult[];
  soundEnabled: boolean;
  onClose: () => void;
  onClearHistory: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  history,
  soundEnabled,
  onClose,
  onClearHistory
}) => {
  const [showConfirmClear, setShowConfirmClear] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleClear = () => {
    royalAudio.playClick(soundEnabled);
    onClearHistory();
    setShowConfirmClear(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-[#1e0710] border-2 border-[#d4af37] shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#d4af37]/40 flex items-center justify-between bg-[#280a15]">
          <div className="flex items-center space-x-2.5">
            <ImperialLotus size={28} />
            <div>
              <h3 className="font-royal text-lg sm:text-xl font-bold gold-text-shimmer uppercase">
                LỊCH SỬ KẾT QUẢ ÔN TẬP
              </h3>
              <p className="text-xs text-[#d1b996] font-serif italic">
                Hồ sơ lưu trữ thành tích quốc gia
              </p>
            </div>
          </div>

          <button
            id="history-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#3b0f1c] hover:bg-[#501325] text-[#eedfc7] border border-[#d4af37]/30 transition-all"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3">
          {history.length === 0 ? (
            <div className="py-12 text-center text-stone-400 space-y-2">
              <BookOpen className="w-12 h-12 mx-auto text-[#d4af37]/40" />
              <p className="text-sm font-serif italic text-[#eedfc7]">
                Chưa có bài ôn tập nào được lưu lại.
              </p>
              <p className="text-xs text-[#9c8266]">
                Hãy bắt đầu hành trình ôn tập đầu tiên để ghi danh vào bảng vàng nhé!
              </p>
            </div>
          ) : (
            history.map((item, idx) => (
              <div
                key={item.id || idx}
                className="p-3.5 sm:p-4 rounded-xl bg-[#2a0b16]/90 border border-[#d4af37]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:border-[#ffd700] transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-royal font-bold text-[#ffd700]">
                      {item.topicTitle}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#150409] text-[#fcd34d] border border-[#d4af37]/30">
                      Mức độ {item.level}
                    </span>
                  </div>

                  <div className="text-xs text-[#e8d7be]">
                    Học sinh: <strong className="text-[#fef08a]">{item.studentName}</strong> ({item.className})
                  </div>

                  <div className="flex items-center space-x-3 text-[11px] text-[#bda78a]">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-[#d4af37]" />
                      <span>{item.date}</span>
                    </span>
                    <span>•</span>
                    <span>Đúng {item.correctCount}/{item.totalQuestions} ({item.accuracy}%)</span>
                  </div>
                </div>

                {/* Score & Badge right */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-[#d4af37]/20">
                  <div className="text-lg font-heading font-black text-[#ffd700]">
                    {item.score} <span className="text-xs text-stone-300 font-normal">/ 10</span>
                  </div>
                  <div className="text-[11px] font-royal font-bold text-[#fbcfe8] flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5 text-[#f472b6]" />
                    <span>{item.badgeTitle}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        {history.length > 0 && (
          <div className="p-4 border-t border-[#d4af37]/30 bg-[#280a15] flex items-center justify-between">
            <span className="text-xs text-[#cbb597]">
              Tổng số bài đã làm: <strong className="text-[#ffd700]">{history.length}</strong>
            </span>

            <button
              id="history-clear-btn"
              type="button"
              onClick={() => setShowConfirmClear(true)}
              className="px-3 py-1.5 rounded-lg bg-[#7f1d1d]/80 hover:bg-[#991b1b] text-xs font-semibold text-[#fecaca] border border-[#ef4444]/60 flex items-center space-x-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>XÓA LỊCH SỬ</span>
            </button>
          </div>
        )}

        {/* Clear Confirmation Sub-Modal */}
        {showConfirmClear && (
          <div className="absolute inset-0 z-10 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <div className="p-6 rounded-xl bg-[#2a0b16] border-2 border-[#ef4444] text-center space-y-3 max-w-sm">
              <AlertTriangle className="w-8 h-8 text-[#ef4444] mx-auto" />
              <h4 className="font-royal text-base font-bold text-[#fecaca] uppercase">
                XÁC NHẬN XÓA LỊCH SỬ
              </h4>
              <p className="text-xs text-[#eedfc7]">
                Hành động này sẽ xóa toàn bộ danh sách kết quả bài thi đã lưu trên máy. Em có chắc chắn không?
              </p>
              <div className="flex justify-center space-x-3 pt-2">
                <button
                  id="confirm-cancel-btn"
                  onClick={() => setShowConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 text-xs text-stone-300"
                >
                  HỦY
                </button>
                <button
                  id="confirm-delete-btn"
                  onClick={handleClear}
                  className="px-4 py-1.5 rounded-lg bg-[#ef4444] text-white text-xs font-bold"
                >
                  ĐỒNG Ý XÓA
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
