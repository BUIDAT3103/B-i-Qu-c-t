import React from 'react';
import { ImperialRank } from '../types';
import { Crown, Award, Lock, Skull, Coins, Sparkles, Download, Printer, CheckCircle2 } from 'lucide-react';

interface RoyalHangingScrollProps {
  rank: ImperialRank;
  accuracy: number;
  score: number;
  totalQuestions: number;
  correctCount: number;
  studentName: string;
  className: string;
  teacherName?: string;
  topicTitle: string;
  goldBars: number;
  date?: string;
}

export const RoyalHangingScroll: React.FC<RoyalHangingScrollProps> = ({
  rank,
  accuracy,
  score,
  totalQuestions,
  correctCount,
  studentName,
  className,
  teacherName = 'Quan Thượng Thư Khảo Thí',
  topicTitle,
  goldBars,
  date = new Date().toLocaleDateString('vi-VN')
}) => {

  const isQueen = rank === 'HOANG_HAU';
  const isConsort = rank === 'HOANG_QUY_PHI';
  const isConfiscated = rank === 'TICH_THU_GIA_SAN';
  const isExecution = rank === 'CHEM_DAU';

  const getRankData = () => {
    switch (rank) {
      case 'HOANG_HAU':
        return {
          title: 'CHIẾU CHỈ SẮC PHONG HOÀNG HẬU',
          subtitle: 'MẪU NGHI THIÊN HẠ • QUỐC MẪU TRIỀU ĐÌNH',
          rankName: 'CHÍNH CUNG HOÀNG HẬU',
          sealText: 'SẮC MỆNH CHI BẢO',
          sealSub: 'NGỌC TỶ',
          sealColor: '#b91c1c',
          scrollBg: 'from-[#fff5c0] via-[#fde68a] to-[#fcd34d]',
          borderColor: '#b45309',
          textColor: '#451a03',
          proclamation: `Phụng thiên thừa vận, Hoàng đế chiếu viết: Trẫm duyệt lãm tài nghệ văn chương của học sĩ ${studentName} (Lớp ${className}), trong kỳ đại khảo "${topicTitle}" đã xuất sắc đạt điểm tuyệt đối 10/10 (${correctCount}/${totalQuestions} câu đúng), trí tuệ uyên bác, văn từ thấu triệt kim cổ. Nay đặc ban kim sách sắc phong ngôi vị CHÍNH CUNG HOÀNG HẬU, ban thưởng ${goldBars} thỏi vàng ròng cùng muôn vàn trân bảo rơi đầy điện ngọc. Thiên hạ muôn dân ca ngợi vạn tuế!`,
          closing: 'Khâm thử!',
          stampTitle: 'ĐẠI NỘI NỘI VỤ PHỦ'
        };
      case 'HOANG_QUY_PHI':
        return {
          title: 'CHIẾU CHỈ SẮC PHONG HOÀNG PHI',
          subtitle: 'THANH NGỌC LONG VĂN • ĐỆ NHẤT QUÝ PHI',
          rankName: 'ĐỆ NHẤT HOÀNG QUÝ PHI',
          sealText: 'HOÀNG PHI CHI ẤN',
          sealSub: 'NGỌC ẤN',
          sealColor: '#047857',
          scrollBg: 'from-[#ecfdf5] via-[#a7f3d0] to-[#6ee7b7]',
          borderColor: '#047857',
          textColor: '#064e3b',
          proclamation: `Phụng dụ Hoàng đế: Khen ngợi học sĩ ${studentName} (Lớp ${className}) tham dự kỳ khảo thí "${topicTitle}" đạt thành tích thượng hạng (${accuracy}% câu đúng). Lời văn trau chuốt, ý tứ tinh tế, thông tuệ chương mục. Nay hạ sắc chỉ gia phong tước hiệu HOÀNG QUÝ PHI, ban thưởng ${goldBars} thỏi vàng quốc gia và cửu châu bảo ngọc, lưu danh bảng vàng triều đình!`,
          closing: 'Khâm thử!',
          stampTitle: 'LỄ BỘ THƯỢNG THƯ'
        };
      case 'TICH_THU_GIA_SAN':
        return {
          title: 'CHIẾU CHỈ TỊCH THU TÀI SẢN',
          subtitle: 'HÌNH PHẠT TRIỀU ĐÌNH • BIẾM LÀM THỨ DÂN',
          rankName: 'PHẠM NHÂN TỊCH BIÊN',
          sealText: 'TỊCH BIÊN PHONG ẤN',
          sealSub: 'HÌNH BỘ',
          sealColor: '#991b1b',
          scrollBg: 'from-[#f5f5f4] via-[#e7e5e4] to-[#d6d3d1]',
          borderColor: '#78716c',
          textColor: '#292524',
          proclamation: `Trẫm truyền chỉ phán định: Thí sinh ${studentName} (Lớp ${className}) trong kỳ thi "${topicTitle}" chỉ đạt ${score}/10 (${accuracy}%), bài làm còn nhiều sai sót, chưa thông hiểu đạo văn. Nay tuyên phạt: TỊCH THU TOÀN BỘ GIA SẢN, NIÊM PHONG PHỦ ĐỆ, thu hồi toàn bộ ${goldBars} thỏi vàng đã cấp, giáng làm thường dân về nhà đóng cửa chuyên tâm dùi mài kinh sử!`,
          closing: 'Hình Bộ phụng hành!',
          stampTitle: 'HÌNH BỘ NHA MÔN'
        };
      case 'CHEM_DAU':
      default:
        return {
          title: 'TRẢM HÌNH CHIẾU LỆNH',
          subtitle: 'ĐẠI TỘI TRIỀU ĐÌNH • PHÁP TRƯỜNG NGỌ MÔN',
          rankName: 'TRẢM HÌNH PHẠM TỘI',
          sealText: 'TRẢM QUYẾT CHI LỆNH',
          sealSub: 'QUÂN PHÁP',
          sealColor: '#7f1d1d',
          scrollBg: 'from-[#fee2e2] via-[#fca5a5] to-[#f87171]',
          borderColor: '#991b1b',
          textColor: '#450a0a',
          proclamation: `Hình Bộ định tội: Thí sinh ${studentName} (Lớp ${className}) khảo thí "${topicTitle}" phạm nhiều sai lầm nghiêm trọng (kết quả ${accuracy}% dưới mức trung bình), làm kinh động triều đình. Nay ban lệnh nghiêm: ĐƯA RA PHÁP TRƯỜNG NGỌ MÔN THI HÀNH LỆNH TRẢM QUYẾT THỊ CHÚNG trong tiếng trống trận sấm sét dồn dập, răn đe học trò lười biếng!`,
          closing: 'Lệnh chuẩn trảm lập quyết!',
          stampTitle: 'NGỰ TIỀN THỊ VỆ TY'
        };
    }
  };

  const data = getRankData();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-2 sm:px-4">
      {/* Scroll Controls (Print / Share) */}
      <div className="flex items-center justify-between mb-3 text-xs text-[#eedfc7]">
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffd700] animate-ping" />
          <span className="font-royal font-bold text-[#ffd700]">THÁNH CHỈ HOÀNG TRIỀU NGUYÊN BẢN</span>
        </div>
        <button
          onClick={handlePrint}
          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-[#2a0b16] hover:bg-[#431422] text-[#ffe082] border border-[#d4af37]/60 font-semibold cursor-pointer shadow transition-all"
          title="In chiếu chỉ"
        >
          <Printer className="w-3.5 h-3.5 mr-1" />
          <span>In Sắc Phong</span>
        </button>
      </div>

      {/* THE IMPERIAL HANGING SCROLL COMPONENT */}
      <div className="relative flex flex-col items-center select-none shadow-[0_30px_70px_rgba(0,0,0,0.85)]">
        
        {/* ================= TOP ROLLER (TRỤC CUỐN TRÊN BỌC VÀNG DẬP HOA VĂN) ================= */}
        <div className="relative w-[104%] flex items-center justify-center z-20">
          {/* Left Mahogany Wooden Finial Handle */}
          <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-l-md bg-gradient-to-r from-[#380b0e] via-[#63181e] to-[#2b080a] border-y-2 border-l-2 border-[#190406] shadow-md shrink-0 flex items-center justify-center">
            <div className="w-1.5 sm:w-2 h-3 sm:h-4 bg-[#8b232c] rounded-sm opacity-60" />
          </div>

          {/* Golden Carved Embossed Cylinder Tube Top */}
          <div className="relative flex-1 h-6 sm:h-8 rounded-sm bg-gradient-to-b from-[#fff7cc] via-[#e5b838] to-[#8c6512] border-y border-[#ffd700] shadow-[0_4px_12px_rgba(0,0,0,0.6)] flex items-center justify-between px-2 overflow-hidden">
            {/* Dragon / Cloud Carved Metal Texture Overlay */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#5a3e00_1px,transparent_1px)] [background-size:6px_6px]" />
            
            {/* Golden Ribbon Bands (Đai bọc vàng trang trí) */}
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-3 sm:w-4 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
          </div>

          {/* Right Mahogany Wooden Finial Handle */}
          <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-r-md bg-gradient-to-l from-[#380b0e] via-[#63181e] to-[#2b080a] border-y-2 border-r-2 border-[#190406] shadow-md shrink-0 flex items-center justify-center">
            <div className="w-1.5 sm:w-2 h-3 sm:h-4 bg-[#8b232c] rounded-sm opacity-60" />
          </div>
        </div>

        {/* ================= MAIN SCROLL CANVAS BODY (LÒNG SẮC PHONG GẤM HOÀNG KIM) ================= */}
        <div className="relative w-full flex bg-[#e8cc7a] border-x-2 border-[#8c6512] shadow-inner overflow-hidden">
          
          {/* Left Brocade Silk Border (Viền Gấm Hoa Văn Rồng Cổ Điển Bên Trái) */}
          <div className="w-5 sm:w-8 shrink-0 bg-gradient-to-r from-[#997324] via-[#c29c3d] to-[#8a641a] border-r-2 border-[#73510e] flex flex-col justify-around py-6 text-center select-none opacity-90 shadow-md">
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🐉</div>
            <div className="text-[10px] text-[#4a3407] font-serif">⚡</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🐉</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
          </div>

          {/* Central Silk Parchment (Dải Lụa Sắc Phong Trung Tâm) */}
          <div className={`relative flex-1 p-5 sm:p-8 md:p-10 bg-gradient-to-b ${data.scrollBg} text-[#3b1904] shadow-inner`}>
            
            {/* Watermark Dragon & Clouds Background (Chìm) */}
            <div className="absolute inset-0 pointer-events-none opacity-10 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-72 sm:w-96 h-72 sm:h-96 text-[#854d0e] fill-current">
                <path d="M100 20 C130 20 160 35 170 65 C180 95 160 125 140 140 C160 155 170 180 150 195 C120 205 90 195 80 170 C70 145 90 120 110 105 C80 95 60 70 70 45 C80 25 90 20 100 20 Z" />
              </svg>
            </div>

            {/* Inner Gold Inscribed Border (Khung chỉ viền nội cung) */}
            <div className="absolute inset-3 sm:inset-4 border-2 border-double border-[#92400e]/50 pointer-events-none rounded" />
            <div className="absolute inset-4 sm:inset-5 border border-dashed border-[#b45309]/30 pointer-events-none rounded" />

            {/* Four Corner Imperial Badges */}
            <div className="absolute top-4 left-4 text-xs font-serif text-[#78350f]">◈</div>
            <div className="absolute top-4 right-4 text-xs font-serif text-[#78350f]">◈</div>
            <div className="absolute bottom-4 left-4 text-xs font-serif text-[#78350f]">◈</div>
            <div className="absolute bottom-4 right-4 text-xs font-serif text-[#78350f]">◈</div>

            {/* TOP HEADER: Chiếu chỉ phong tặng */}
            <div className="text-center space-y-1.5 mb-5 relative z-10">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#fae8b4] border border-[#d97706] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
                <span className="font-royal text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#78350f]">
                  {data.title}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
              </div>

              <h2 className="font-royal text-xl sm:text-3xl md:text-4xl font-black uppercase tracking-wide drop-shadow-sm text-[#572605]">
                {data.rankName}
              </h2>

              <p className="font-serif italic text-xs sm:text-sm text-[#78350f] tracking-wider">
                {data.subtitle}
              </p>
            </div>

            {/* STUDENT & EXAM CREDENTIAL BADGE */}
            <div className="relative z-10 p-3 sm:p-4 rounded-xl bg-[#fffdf0]/80 border border-[#ca8a04]/60 font-serif text-xs sm:text-sm grid grid-cols-2 gap-2 text-left mb-4 shadow-sm">
              <div>
                <span className="text-[10px] font-royal text-[#854d0e] block">HỌC TRÒ KHẢO THÍ:</span>
                <span className="font-bold text-[#451a03] text-sm">{studentName}</span>
              </div>
              <div>
                <span className="text-[10px] font-royal text-[#854d0e] block">LỚP HỌC:</span>
                <span className="font-bold text-[#451a03] text-sm">{className}</span>
              </div>
              <div>
                <span className="text-[10px] font-royal text-[#854d0e] block">CHỦ ĐỀ KHẢO THÍ:</span>
                <span className="font-semibold text-[#582b0a] line-clamp-1">{topicTitle}</span>
              </div>
              <div>
                <span className="text-[10px] font-royal text-[#854d0e] block">THÀNH TÍCH ĐẠT ĐƯỢC:</span>
                <span className="font-bold text-[#991b1b]">{score}/10 Điểm ({correctCount}/{totalQuestions} câu - {accuracy}%)</span>
              </div>
            </div>

            {/* IMPERIAL PROCLAMATION BODY TEXT */}
            <div className="relative z-10 p-4 sm:p-5 rounded-xl bg-[#fffbf2]/90 border border-[#b45309]/30 font-serif text-xs sm:text-sm leading-relaxed text-[#431f08] text-justify space-y-3 shadow-inner">
              <p className="indent-4 leading-relaxed first-letter:text-2xl first-letter:font-royal first-letter:font-bold first-letter:text-[#991b1b]">
                {data.proclamation}
              </p>

              {/* Gold Bars Bonus Note */}
              <div className="flex items-center justify-between pt-2 border-t border-[#ca8a04]/30 text-xs font-royal font-bold">
                <div className="flex items-center space-x-1.5 text-[#b45309]">
                  <Coins className="w-4 h-4 text-[#d97706]" />
                  <span>ÂN THƯỞNG: {goldBars} THỎI VÀNG RÒNG</span>
                </div>
                <span className="text-[#854d0e] font-serif italic text-[11px]">{date}</span>
              </div>
            </div>

            {/* BOTTOM SEAL & VERDICT BANNER */}
            <div className="relative z-10 mt-5 pt-3 flex items-end justify-between border-t-2 border-double border-[#92400e]/40">
              
              <div className="text-left font-serif">
                <span className="font-royal text-xs font-black text-[#854d0e] block mb-1">
                  {data.closing}
                </span>
                <p className="text-[10px] text-[#78350f]">
                  Khảo quan phụng chỉ: <strong>{teacherName}</strong>
                </p>
                <p className="text-[9px] text-[#92400e]/70 italic">
                  Lưu trữ quốc tử giám quốc gia
                </p>
              </div>

              {/* ROYAL IMPERIAL RED JADE SEAL STAMP (NGỌC TỶ ĐỎ CHÓT) */}
              <div className="flex flex-col items-center">
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded border-4 flex flex-col items-center justify-center p-1.5 text-center shadow-lg transform rotate-[-4deg]"
                  style={{
                    borderColor: data.sealColor,
                    backgroundColor: `${data.sealColor}15`,
                    color: data.sealColor
                  }}
                >
                  <div className="text-[8px] sm:text-[9px] font-royal font-black uppercase tracking-wider leading-none mb-0.5">
                    {data.stampTitle}
                  </div>
                  <div className="text-xs sm:text-sm font-royal font-black uppercase border-y-2 py-0.5 my-0.5 leading-tight tracking-widest" style={{ borderColor: data.sealColor }}>
                    {data.sealText}
                  </div>
                  <div className="text-[8px] font-mono tracking-widest mt-0.5">
                    ★ {data.sealSub} ★
                  </div>
                </div>
                <span className="text-[9px] font-bold text-[#854d0e] mt-1 font-serif">
                  Ấn triện Hoàng triều
                </span>
              </div>

            </div>

          </div>

          {/* Right Brocade Silk Border (Viền Gấm Hoa Văn Rồng Cổ Điển Bên Phải) */}
          <div className="w-5 sm:w-8 shrink-0 bg-gradient-to-l from-[#997324] via-[#c29c3d] to-[#8a641a] border-l-2 border-[#73510e] flex flex-col justify-around py-6 text-center select-none opacity-90 shadow-md">
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🐉</div>
            <div className="text-[10px] text-[#4a3407] font-serif">⚡</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🐉</div>
            <div className="text-[10px] text-[#4a3407] font-serif">🪷</div>
          </div>

        </div>

        {/* ================= BOTTOM ROLLER (TRỤC CUỐN DƯỚI BỌC VÀNG DẬP HOA VĂN) ================= */}
        <div className="relative w-[104%] flex items-center justify-center z-20">
          {/* Left Mahogany Wooden Finial Handle */}
          <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-l-md bg-gradient-to-r from-[#380b0e] via-[#63181e] to-[#2b080a] border-y-2 border-l-2 border-[#190406] shadow-md shrink-0 flex items-center justify-center">
            <div className="w-1.5 sm:w-2 h-3 sm:h-4 bg-[#8b232c] rounded-sm opacity-60" />
          </div>

          {/* Golden Carved Embossed Cylinder Tube Bottom */}
          <div className="relative flex-1 h-6 sm:h-8 rounded-sm bg-gradient-to-b from-[#fff7cc] via-[#e5b838] to-[#8c6512] border-y border-[#ffd700] shadow-[0_6px_16px_rgba(0,0,0,0.7)] flex items-center justify-between px-2 overflow-hidden">
            {/* Dragon / Cloud Carved Metal Texture Overlay */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#5a3e00_1px,transparent_1px)] [background-size:6px_6px]" />
            
            {/* Golden Ribbon Bands (Đai bọc vàng trang trí) */}
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-3 sm:w-4 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
            <div className="w-2 sm:w-3 h-full bg-gradient-to-r from-[#ffd700] via-[#fff] to-[#d4af37] border-x border-[#8c6512] shadow" />
          </div>

          {/* Right Mahogany Wooden Finial Handle */}
          <div className="w-5 sm:w-7 h-5 sm:h-7 rounded-r-md bg-gradient-to-l from-[#380b0e] via-[#63181e] to-[#2b080a] border-y-2 border-r-2 border-[#190406] shadow-md shrink-0 flex items-center justify-center">
            <div className="w-1.5 sm:w-2 h-3 sm:h-4 bg-[#8b232c] rounded-sm opacity-60" />
          </div>
        </div>

      </div>
    </div>
  );
};
