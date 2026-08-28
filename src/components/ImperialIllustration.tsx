import React, { useEffect, useRef } from 'react';
import { ImperialRank } from '../types';
import { Crown, Sparkles, Award, Coins, BookOpen, Feather, Scroll, Flower, Heart, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ImperialIllustrationProps {
  rank: ImperialRank;
  accuracy: number;
  studentName: string;
  className: string;
  goldBars: number;
}

export const ImperialIllustration: React.FC<ImperialIllustrationProps> = ({
  rank,
  accuracy,
  studentName,
  className,
  goldBars
}) => {
  // Trigger falling particles based on the EXACT rank specifications:
  // - 100% TRANG_NGUYEN: NỀN ĐỎ -> VÀNG BẠC CHÂU BÁU RƠI
  // - 80% BANG_NHAN: NỀN VÀNG -> RƠI RA BẠC
  // - 70% THAM_HOA: NỀN HỒNG -> RƠI RA VĂN THƠ LÁ HOA
  useEffect(() => {
    const duration = 6500;
    const animationEnd = Date.now() + duration;

    if (rank === 'TRANG_NGUYEN' || rank === 'HOANG_HAU') {
      // 100%: VÀNG BẠC CHÂU BÁU (Gold, Ruby Red, Diamond Blue, Emerald)
      const colors = ['#ffd700', '#f59e0b', '#dc2626', '#ef4444', '#fef08a', '#38bdf8', '#fbbf24'];
      const interval: NodeJS.Timeout = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        confetti({
          particleCount: 50,
          spread: 360,
          startVelocity: 35,
          ticks: 80,
          origin: { x: 0.2 + Math.random() * 0.6, y: Math.random() - 0.2 },
          colors,
          shapes: ['circle', 'square']
        });
      }, 300);
      return () => clearInterval(interval);
    } 
    else if (rank === 'BANG_NHAN' || rank === 'HOANG_QUY_PHI') {
      // 80%: BẠC TRẮNG LẤP LÁNH (Silver, Platinum, White Pearl, Diamond)
      const colors = ['#e2e8f0', '#cbd5e1', '#f8fafc', '#94a3b8', '#e0f2fe', '#ffffff'];
      const interval: NodeJS.Timeout = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        confetti({
          particleCount: 40,
          spread: 360,
          startVelocity: 30,
          ticks: 75,
          origin: { x: 0.2 + Math.random() * 0.6, y: Math.random() - 0.2 },
          colors,
          shapes: ['circle', 'square']
        });
      }, 350);
      return () => clearInterval(interval);
    }
    else if (rank === 'THAM_HOA') {
      // 70%: VĂN THƠ LÁ HOA (Rose Pink, Peach, Blossom, Spring Green, Golden Leaf)
      const colors = ['#f472b6', '#fb7185', '#fda4af', '#fecdd3', '#86efac', '#fef08a', '#e879f9'];
      const interval: NodeJS.Timeout = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        confetti({
          particleCount: 35,
          spread: 300,
          startVelocity: 25,
          ticks: 90,
          scalar: 1.2,
          origin: { x: 0.2 + Math.random() * 0.6, y: Math.random() - 0.2 },
          colors,
          shapes: ['circle']
        });
      }, 350);
      return () => clearInterval(interval);
    }
  }, [rank]);

  // Normalize rank
  const effectiveRank = rank === 'HOANG_HAU' ? 'TRANG_NGUYEN' : rank === 'HOANG_QUY_PHI' ? 'BANG_NHAN' : rank;

  // ==================== 1. TRẠNG NGUYÊN (100% ĐÚNG - NỀN ĐỎ - VÀNG BẠC CHÂU BÁU RƠI) ====================
  if (effectiveRank === 'TRANG_NGUYEN') {
    return (
      <div className="relative w-full space-y-6">
        {/* SẮC PHONG TRẠNG NGUYÊN VINH QUY BÁI TỔ - NỀN ĐỎ HOÀNG KIM */}
        <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-[#991b1b] via-[#b91c1c] to-[#7f1d1d] border-4 border-[#ffd700] shadow-[0_0_50px_rgba(239,68,68,0.85)] text-[#fef08a] overflow-hidden">
          
          {/* Dragon Imperial Watermarks & Corners */}
          <div className="absolute inset-2 border-2 border-[#ffd700]/70 rounded-2xl pointer-events-none" />
          <div className="absolute top-3 left-3 text-[#fde047] text-2xl font-serif">🐉</div>
          <div className="absolute top-3 right-3 text-[#fde047] text-2xl font-serif">🐉</div>
          <div className="absolute bottom-3 left-3 text-[#fde047] text-2xl font-serif">🪷</div>
          <div className="absolute bottom-3 right-3 text-[#fde047] text-2xl font-serif">🪷</div>

          {/* Top Header */}
          <div className="text-center space-y-1.5 mb-5 relative z-10">
            <span className="font-royal text-xs sm:text-sm font-black tracking-widest text-[#7f1d1d] uppercase bg-gradient-to-r from-[#fef08a] via-[#fde047] to-[#fef08a] px-5 py-1.5 rounded-full border-2 border-[#ffd700] shadow-md inline-block">
              CHIẾU CHỈ SẮC PHONG HOÀNG TRIỀU
            </span>
            <h2 className="font-royal text-2xl sm:text-4xl font-black text-[#ffd700] uppercase tracking-wider drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              TRẠNG NGUYÊN — VINH QUY BÁI TỔ
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-[#fecaca]">
              Phụng thiên thừa vận • Hoàng đế sắc chỉ ban khen
            </p>
          </div>

          {/* Decree Scroll Text */}
          <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-[#581016]/90 border-2 border-[#ffd700]/60 font-serif text-xs sm:text-sm leading-relaxed text-[#fef9c3] text-justify space-y-3 shadow-inner">
            <p>
              Trẫm ngự lãm bài thi của sĩ tử <strong>{studentName}</strong> (Lớp <strong>{className}</strong>) trong kỳ thi Khảo Thí Ngữ Văn 7. 
              Thí sinh đã xuất sắc đạt điểm tuyệt đối <strong>100% CÂU ĐÚNG</strong>, kinh luân quán triệt, ngòi bút nở hoa, xứng đáng là bậc kỳ tài thiên hạ.
            </p>
            <p>
              Nay đặc cách sắc phong đỗ đầu bảng vàng: <strong>ĐỆ NHẤT DANH TIẾN SĨ — TRẠNG NGUYÊN ĐẠI KHOA</strong>. Ban thưởng <strong>ÁO MŨ CÂN ĐAI, NGỰA BẠCH CỜ HOA, TRỞ VỀ QUÊ HƯƠNG VINH QUY BÁI TỔ</strong>, 
              thưởng <strong>{goldBars} THỎI VÀNG RÒNG</strong> cùng vàng bạc châu báu rơi rực rỡ khắp sân điện, muôn dân vạn tuế chúc mừng!
            </p>
            <div className="flex justify-between items-end pt-3 border-t border-[#ffd700]/40 font-royal font-bold text-xs">
              <span className="text-[#fde047]">Khâm thử!</span>
              <div className="text-center">
                <div className="w-16 h-16 rounded border-2 border-[#ffd700] bg-[#7f1d1d] flex items-center justify-center text-[#ffd700] font-royal font-black text-[10px] uppercase leading-tight p-1 shadow-lg">
                  TRẠNG NGUYÊN CHI ẤN
                </div>
                <span className="text-[10px] text-[#fef08a] font-mono block mt-0.5">HOÀNG KIM ẤN</span>
              </div>
            </div>
          </div>

          {/* VISUAL ILLUSTRATION: TRẠNG NGUYÊN VINH QUY BÁI TỔ & GOLDEN RAIN */}
          <div className="relative z-10 mt-6 rounded-2xl bg-gradient-to-t from-[#450a0a] via-[#7f1d1d] to-[#991b1b] p-5 text-center shadow-xl border-2 border-[#ffd700]">
            <div className="flex flex-col items-center justify-center py-3 space-y-3">
              
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#f59e0b] to-[#fef08a] border-4 border-[#fff] shadow-[0_0_35px_#ffd700] flex items-center justify-center">
                  <Crown className="w-14 h-14 sm:w-16 sm:h-16 text-[#7f1d1d] animate-bounce" />
                </div>
                <span className="absolute -bottom-2.5 bg-[#ffd700] text-[#7f1d1d] px-3.5 py-0.5 rounded-full text-[10px] font-royal font-black border-2 border-white uppercase shadow">
                  Vinh Quy Bái Tổ
                </span>
              </div>

              <div className="space-y-1 max-w-md">
                <h4 className="font-royal text-lg sm:text-xl font-black text-[#ffd700] uppercase">
                  VÀNG BẠC CHÂU BÁU RƠI ĐẦY SÂN ĐIỆN
                </h4>
                <p className="text-xs text-[#fef08a] font-serif italic">
                  “Cờ hoa rực rỡ ngựa đón rước, Trạng Nguyên bái tổ vang danh non sông!”
                </p>
              </div>

              {/* Falling Rewards */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#ffd700] text-[#7f1d1d] font-royal font-black text-xs flex items-center space-x-1.5 shadow-md">
                  <Coins className="w-4 h-4 text-[#b45309]" />
                  <span>+ {goldBars} Thỏi Vàng Ròng</span>
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#fef08a] text-[#7f1d1d] font-royal font-black text-xs flex items-center space-x-1 shadow-md">
                  <Sparkles className="w-4 h-4 text-[#dc2626]" />
                  <span>Châu Báu Đầy Cung Điện</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }

  // ==================== 2. BẢNG NHÃN (80% ĐÚNG - NỀN VÀNG - BẠC RƠI RA) ====================
  if (effectiveRank === 'BANG_NHAN') {
    return (
      <div className="relative w-full space-y-6">
        {/* SẮC PHONG BẢNG NHÃN ĐỆ NHỊ DANH - NỀN VÀNG HOÀNG TRIỀU */}
        <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-[#fef08a] via-[#fde047] to-[#eab308] border-4 border-[#b45309] shadow-[0_0_45px_rgba(234,179,8,0.85)] text-[#713f12] overflow-hidden">
          
          <div className="absolute inset-2 border-2 border-[#b45309]/60 rounded-2xl pointer-events-none" />
          <div className="absolute top-3 left-3 text-[#92400e] text-2xl font-serif">🐉</div>
          <div className="absolute top-3 right-3 text-[#92400e] text-2xl font-serif">🐉</div>
          <div className="absolute bottom-3 left-3 text-[#92400e] text-2xl font-serif">🪷</div>
          <div className="absolute bottom-3 right-3 text-[#92400e] text-2xl font-serif">🪷</div>

          {/* Top Header */}
          <div className="text-center space-y-1.5 mb-5 relative z-10">
            <span className="font-royal text-xs sm:text-sm font-black tracking-widest text-[#78350f] uppercase bg-[#fffbeb] px-5 py-1.5 rounded-full border-2 border-[#d97706] shadow-md inline-block">
              CHIẾU CHỈ SẮC PHONG HOÀNG TRIỀU
            </span>
            <h2 className="font-royal text-2xl sm:text-4xl font-black text-[#713f12] uppercase tracking-wider drop-shadow-sm">
              ĐỆ NHỊ DANH (BẢNG NHÃN)
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-[#854d0e]">
              Bảng vàng đề danh • Đệ Nhị Giáp Tiến Sĩ Xuất Thân
            </p>
          </div>

          {/* Decree Scroll Text */}
          <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-[#fffbeb]/95 border-2 border-[#ca8a04]/50 font-serif text-xs sm:text-sm leading-relaxed text-[#582b0a] text-justify space-y-3 shadow-inner">
            <p>
              Hoàng đế ban chiếu: Thí sinh <strong>{studentName}</strong> (Lớp <strong>{className}</strong>) trong kỳ thi Khảo Thí Ngữ Văn 7 đã đạt <strong>{accuracy}% CÂU ĐÚNG</strong> (Đạt chuẩn 80%+ xuất sắc), câu chữ uyển chuyển, lập luận chặt chẽ.
            </p>
            <p>
              Nay sắc phong tước vị: <strong>ĐỆ NHỊ DANH — BẢNG NHÃN KHẢO THÍ</strong>. Ban mũ áo Bảng Nhãn xanh ngọc, ban thưởng <strong>{goldBars} THỎI VÀNG VÀ BẠC TRẮNG CHÂU SA RƠI LẤP LÁNH</strong> khắp sân đình!
            </p>
            <div className="flex justify-between items-end pt-3 border-t border-[#ca8a04]/40 font-royal font-bold text-xs">
              <span className="text-[#854d0e]">Khâm thử!</span>
              <div className="text-center">
                <div className="w-16 h-16 rounded border-2 border-[#b45309] bg-[#fef3c7] flex items-center justify-center text-[#78350f] font-royal font-black text-[10px] uppercase leading-tight p-1 shadow-md">
                  BẢNG NHÃN CHI ẤN
                </div>
                <span className="text-[10px] text-[#854d0e] font-mono block mt-0.5">BẠC NGỌC ẤN</span>
              </div>
            </div>
          </div>

          {/* VISUAL ILLUSTRATION: BẢNG NHÃN & SILVER RAIN */}
          <div className="relative z-10 mt-6 rounded-2xl bg-gradient-to-t from-[#78350f] via-[#b45309] to-[#d97706] p-5 text-white text-center shadow-xl border-2 border-[#fef08a]">
            <div className="flex flex-col items-center justify-center py-3 space-y-3">
              
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#e2e8f0] to-[#ffffff] border-4 border-[#fff] shadow-[0_0_35px_#e2e8f0] flex items-center justify-center">
                  <Award className="w-14 h-14 sm:w-16 sm:h-16 text-[#78350f]" />
                </div>
                <span className="absolute -bottom-2.5 bg-[#f8fafc] text-[#0f172a] px-3.5 py-0.5 rounded-full text-[10px] font-royal font-black border-2 border-[#cbd5e1] uppercase shadow">
                  Bảng Nhãn Đệ Nhị
                </span>
              </div>

              <div className="space-y-1 max-w-md">
                <h4 className="font-royal text-lg sm:text-xl font-black text-[#fef08a] uppercase">
                  MƯA BẠC TRẮNG LẤP LÁNH RƠI ĐẦY SÂN
                </h4>
                <p className="text-xs text-[#fffbeb] font-serif italic">
                  “Ngọc bích thỏi bạc rơi rộn rã, Bảng Nhãn tiến bước rạng danh dòng tộc!”
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#f8fafc] text-[#1e293b] font-royal font-black text-xs flex items-center space-x-1.5 shadow-md">
                  <Coins className="w-4 h-4 text-[#64748b]" />
                  <span>+ {goldBars} Thỏi Bạc Lấp Lánh</span>
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#fef08a] text-[#78350f] font-royal font-black text-xs flex items-center space-x-1 shadow-md">
                  <Sparkles className="w-4 h-4 text-[#b45309]" />
                  <span>Chúc Mừng Bảng Nhãn</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }

  // ==================== 3. THÁM HOA (70% ĐÚNG - NỀN HỒNG - VĂN THƠ LÁ HOA RƠI) ====================
  if (effectiveRank === 'THAM_HOA') {
    return (
      <div className="relative w-full space-y-6">
        {/* SẮC PHONG THÁM HOA ĐỆ TAM DANH - NỀN HỒNG GẤM CUNG ĐÌNH */}
        <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-[#fce7f3] via-[#fbcfe8] to-[#f472b6] border-4 border-[#db2777] shadow-[0_0_45px_rgba(244,114,182,0.85)] text-[#831843] overflow-hidden">
          
          <div className="absolute inset-2 border-2 border-[#db2777]/50 rounded-2xl pointer-events-none" />
          <div className="absolute top-3 left-3 text-[#be185d] text-2xl font-serif">🌸</div>
          <div className="absolute top-3 right-3 text-[#be185d] text-2xl font-serif">🌸</div>
          <div className="absolute bottom-3 left-3 text-[#be185d] text-2xl font-serif">🪷</div>
          <div className="absolute bottom-3 right-3 text-[#be185d] text-2xl font-serif">🪷</div>

          {/* Top Header */}
          <div className="text-center space-y-1.5 mb-5 relative z-10">
            <span className="font-royal text-xs sm:text-sm font-black tracking-widest text-[#831843] uppercase bg-[#fff1f2] px-5 py-1.5 rounded-full border-2 border-[#f43f5e] shadow-md inline-block">
              CHIẾU CHỈ SẮC PHONG HOÀNG TRIỀU
            </span>
            <h2 className="font-royal text-2xl sm:text-4xl font-black text-[#9d174d] uppercase tracking-wider drop-shadow-sm">
              ĐỆ TAM DANH (THÁM HOA)
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-[#be185d]">
              Thám Hoa yến tiệc • Thưởng hoa đào lầu son
            </p>
          </div>

          {/* Decree Scroll Text */}
          <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-[#fff1f2]/95 border-2 border-[#f472b6]/60 font-serif text-xs sm:text-sm leading-relaxed text-[#701a75] text-justify space-y-3 shadow-inner">
            <p>
              Hoàng đế sắc dụ: Học trò <strong>{studentName}</strong> (Lớp <strong>{className}</strong>) trong kỳ thi Khảo Thí Ngữ Văn 7 đã đạt <strong>{accuracy}% CÂU ĐÚNG</strong> (Đạt chuẩn 70%+ danh giá), tâm hồn thi sĩ tao nhã, văn phong thanh thoát.
            </p>
            <p>
              Nay ban sắc phong: <strong>ĐỆ TAM DANH — THÁM HOA TIẾN SĨ</strong>. Được mời dự <strong>YẾN TIỆC THƯỞNG HOA CUNG ĐÌNH</strong>, thưởng <strong>{goldBars} THỎI VÀNG CÙNG VĂN THƠ LÁ HOA, CÁNH SEN ĐÀO RƠI BAY LÃNG MẠN</strong> khắp đất trời!
            </p>
            <div className="flex justify-between items-end pt-3 border-t border-[#f472b6]/40 font-royal font-bold text-xs">
              <span className="text-[#be185d]">Khâm thử!</span>
              <div className="text-center">
                <div className="w-16 h-16 rounded border-2 border-[#db2777] bg-[#fce7f3] flex items-center justify-center text-[#9d174d] font-royal font-black text-[10px] uppercase leading-tight p-1 shadow-md">
                  THÁM HOA CHI ẤN
                </div>
                <span className="text-[10px] text-[#db2777] font-mono block mt-0.5">SEN ĐÀO ẤN</span>
              </div>
            </div>
          </div>

          {/* VISUAL ILLUSTRATION: THÁM HOA & POETRY PETALS FALLING */}
          <div className="relative z-10 mt-6 rounded-2xl bg-gradient-to-t from-[#831843] via-[#9d174d] to-[#be185d] p-5 text-white text-center shadow-xl border-2 border-[#fbcfe8]">
            <div className="flex flex-col items-center justify-center py-3 space-y-3">
              
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tr from-[#f472b6] to-[#fda4af] border-4 border-[#fff] shadow-[0_0_35px_#f472b6] flex items-center justify-center">
                  <Flower className="w-14 h-14 sm:w-16 sm:h-16 text-[#831843]" />
                </div>
                <span className="absolute -bottom-2.5 bg-[#fdf2f8] text-[#9d174d] px-3.5 py-0.5 rounded-full text-[10px] font-royal font-black border-2 border-[#f472b6] uppercase shadow">
                  Thám Hoa Đệ Tam
                </span>
              </div>

              <div className="space-y-1 max-w-md">
                <h4 className="font-royal text-lg sm:text-xl font-black text-[#fdf2f8] uppercase">
                  VĂN THƠ & HOA LÁ RƠI BAY LÃNG MẠN
                </h4>
                <p className="text-xs text-[#fce7f3] font-serif italic">
                  “Cánh sen đào rụng ngập vườn ngự, khúc ca thi vị chúc mừng tân khoa!”
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                <span className="px-3.5 py-1.5 rounded-xl bg-[#fff1f2] text-[#831843] font-royal font-black text-xs flex items-center space-x-1.5 shadow-md">
                  <Feather className="w-4 h-4 text-[#db2777]" />
                  <span>Văn Thơ & Cánh Đào Rơi</span>
                </span>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#fbcfe8] text-[#831843] font-royal font-black text-xs flex items-center space-x-1 shadow-md">
                  <Coins className="w-4 h-4 text-[#db2777]" />
                  <span>+ {goldBars} Thỏi Vàng Cung Đình</span>
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    );
  }

  // ==================== 4. TÚ TÀI (50% - 69% ĐÚNG - NỀN XANH NGỌC - CẦN RÈN LUYỆN THÊM) ====================
  if (effectiveRank === 'TU_TAI' || effectiveRank === 'TICH_THU_GIA_SAN') {
    return (
      <div className="relative w-full space-y-6">
        <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-[#134e4a] via-[#0f766e] to-[#042f2e] border-4 border-[#2dd4bf] shadow-[0_0_40px_rgba(45,212,191,0.7)] text-[#ccfbf1] overflow-hidden">
          
          <div className="absolute inset-2 border-2 border-[#2dd4bf]/40 rounded-2xl pointer-events-none" />

          <div className="text-center space-y-1.5 mb-5 relative z-10">
            <span className="font-royal text-xs sm:text-sm font-black tracking-widest text-[#042f2e] uppercase bg-[#ccfbf1] px-5 py-1.5 rounded-full border-2 border-[#5eead4] shadow-md inline-block">
              HỌC NGHIỆP HOÀNG TRIỀU
            </span>
            <h2 className="font-royal text-2xl sm:text-4xl font-black text-[#5eead4] uppercase tracking-wider drop-shadow-sm">
              TÚ TÀI — CẦN TIẾP TỤC RÈN LUYỆN
            </h2>
            <p className="font-serif italic text-xs sm:text-sm text-[#99f6e4]">
              Đạt 50% - 69% • Đèn sách dùi mài thêm kinh sử
            </p>
          </div>

          <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-[#042f2e]/90 border border-[#2dd4bf]/40 font-serif text-xs sm:text-sm leading-relaxed text-[#f0fdfa] text-justify space-y-3 shadow-inner">
            <p>
              Giáo viên AI và Hội đồng Khảo thí nhận xét: Thí sinh <strong>{studentName}</strong> (Lớp <strong>{className}</strong>) đạt <strong>{accuracy}% CÂU ĐÚNG</strong>. 
              Em đã nắm được kiến thức nền tảng, tuy nhiên cần chú ý thêm các biện pháp tu từ và kỹ năng đọc hiểu văn bản.
            </p>
            <p>
              Hãy chăm chỉ ôn tập lại các bài học Ngữ văn 7 để lần thi tới vinh quy bái tổ đỗ danh Trạng Nguyên!
            </p>
          </div>

          <div className="relative z-10 mt-6 rounded-2xl bg-gradient-to-t from-[#042f2e] via-[#115e59] to-[#0f766e] p-5 text-white text-center shadow-xl border border-[#2dd4bf]">
            <div className="flex flex-col items-center justify-center py-3 space-y-2">
              <BookOpen className="w-12 h-12 text-[#5eead4]" />
              <h4 className="font-royal text-base sm:text-lg font-bold text-[#ccfbf1]">
                CHĂM CHỈ ÔN TẬP — TƯƠNG LAI RẠNG RỠ
              </h4>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ==================== 5. THƯ SINH (< 50% ĐÚNG) ====================
  return (
    <div className="relative w-full space-y-6">
      <div className="relative rounded-3xl p-6 sm:p-9 bg-gradient-to-b from-[#292524] via-[#1c1917] to-[#0c0a09] border-4 border-[#f87171] shadow-[0_0_40px_rgba(239,68,68,0.6)] text-[#fee2e2] overflow-hidden">
        
        <div className="absolute inset-2 border-2 border-[#f87171]/40 rounded-2xl pointer-events-none" />

        <div className="text-center space-y-1.5 mb-5 relative z-10">
          <span className="font-royal text-xs sm:text-sm font-black tracking-widest text-[#450a0a] uppercase bg-[#fecaca] px-5 py-1.5 rounded-full border border-[#ef4444] shadow-md inline-block">
            LỜI NHẮC NHỞ TỪ GIÁO VIÊN AI
          </span>
          <h2 className="font-royal text-2xl sm:text-4xl font-black text-[#f87171] uppercase tracking-wider drop-shadow-sm">
            THƯ SINH ĐỒNG ẤU — CẦN HỌC LẠI
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#d6d3d1]">
            Đạt dưới 50% ({accuracy}%) • Quyết tâm phục hận
          </p>
        </div>

        <div className="relative z-10 p-5 sm:p-6 rounded-2xl bg-[#0c0a09]/90 border border-[#f87171]/40 font-serif text-xs sm:text-sm leading-relaxed text-[#e7e5e4] text-justify space-y-3 shadow-inner">
          <p>
            Học trò <strong>{studentName}</strong> (Lớp <strong>{className}</strong>) thân mến! Kết quả <strong>{accuracy}%</strong> cho thấy em cần xem lại lý thuyết 5 chủ đề Ngữ văn 7.
          </p>
          <p>
            Đừng nản lòng! Vạn dặm đường xa bắt đầu từ bước chân đầu tiên. Hãy nhấn <strong>Luyện tập lại</strong> để Giáo viên AI hướng dẫn giải chi tiết từng câu nhé!
          </p>
        </div>

      </div>
    </div>
  );
};
