import React from 'react';
import { BookOpen, Sparkles, Award, Scroll, Compass, Heart, Feather, ShieldCheck, Camera, Crown } from 'lucide-react';
import { RoyalCorner, ImperialLotus, ImperialSeal, RoyalDivider } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface HeroHomeProps {
  onStart: () => void;
  onExploreTopic: (topicId: string) => void;
  onOpenVietnamese: () => void;
  onOpenEssay: () => void;
  onOpenFaceId: () => void;
  soundEnabled: boolean;
}

export const HeroHome: React.FC<HeroHomeProps> = ({
  onStart,
  onExploreTopic,
  onOpenVietnamese,
  onOpenEssay,
  onOpenFaceId,
  soundEnabled
}) => {
  const handleStart = () => {
    royalAudio.playRoyalFanfare(soundEnabled);
    onStart();
  };

  const handleVietnamese = () => {
    royalAudio.playClick(soundEnabled);
    onOpenVietnamese();
  };

  const handleEssay = () => {
    royalAudio.playClick(soundEnabled);
    onOpenEssay();
  };

  const handleFaceId = () => {
    royalAudio.playClick(soundEnabled);
    onOpenFaceId();
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 py-8 md:py-12 overflow-hidden">
      
      {/* Background Decorative Gradient & Royal Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#16060c] via-[#210912] to-[#0d0407] -z-20" />
      
      {/* Subtle Royal Damask / Cloud Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 bg-repeat -z-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#d4af37 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* Glow aura behind main hero */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[350px] sm:h-[450px] bg-[#991b1b]/20 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Renaissance & Oriental Palace Framed Container */}
      <div className="relative w-full max-w-5xl mx-auto rounded-2xl bg-gradient-to-b from-[#240b13]/95 via-[#1a070e]/95 to-[#130409]/95 border-2 border-[#d4af37]/70 shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-6 sm:p-10 md:p-14 text-center">
        
        {/* 4 Palace Corner Ornaments */}
        <RoyalCorner position="top-left" className="absolute top-2 left-2" />
        <RoyalCorner position="top-right" className="absolute top-2 right-2" />
        <RoyalCorner position="bottom-left" className="absolute bottom-2 left-2" />
        <RoyalCorner position="bottom-right" className="absolute bottom-2 right-2" />

        {/* Inner Gold Foil Filigree Border */}
        <div className="absolute inset-3.5 sm:inset-5 border border-[#d4af37]/25 rounded-xl pointer-events-none" />

        {/* Imperial Seal at top */}
        <div className="flex items-center justify-center space-x-3 mb-4">
          <ImperialLotus size={32} />
          <ImperialSeal text="HỌC VĂN" subtext="KHÔNG KHÓ" size="sm" />
          <ImperialLotus size={32} />
        </div>

        {/* HERO CENTER TEXT: HỌC VĂN KHÔNG KHÓ */}
        <div className="relative inline-block mb-1">
          <h1 className="font-royal text-3xl sm:text-5xl md:text-6xl font-black tracking-wider gold-text-shimmer uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
            HỌC VĂN KHÔNG KHÓ
          </h1>
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#ffd700] to-transparent mt-1" />
        </div>

        {/* SUBTITLE 1: ÔN TẬP NGỮ VĂN 7 */}
        <h2 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-[#fdfbf7] tracking-wide mt-3 drop-shadow">
          ÔN TẬP NGỮ VĂN 7
        </h2>

        {/* SUBTITLE 2: “Cùng khám phá thế giới văn chương” */}
        <p className="font-serif italic text-base sm:text-xl text-[#f3dfbd] mt-3 tracking-widest font-light">
          “Cùng khám phá thế giới văn chương”
        </p>

        {/* TEACHER CREDENTIAL: GIÁO VIÊN HƯỚNG DẪN: GIÁO VIÊN AI */}
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 mt-5 bg-[#3a0d19]/80 border border-[#d4af37]/50 rounded-full text-xs sm:text-sm text-[#fed7aa] shadow-inner">
          <Feather className="w-4 h-4 text-[#ffd700]" />
          <span className="font-royal font-bold tracking-wider text-[#ffd700]">
            GIÁO VIÊN HƯỚNG DẪN: GIÁO VIÊN AI
          </span>
          <span className="text-[#a87f4a]">•</span>
          <span className="font-sans text-[11px] text-[#fde047]">Bộ sách Kết nối tri thức</span>
        </div>

        <RoyalDivider className="my-6" />

        {/* Hero Narrative / Invitation */}
        <p className="max-w-3xl mx-auto text-xs sm:text-sm md:text-base text-[#e5d4bb] leading-relaxed font-body font-normal px-2">
          Chào mừng các em học sinh lớp 7 bước vào <strong className="text-[#ffd700] font-semibold">Trường Thi Quốc Gia</strong>. 
          Nơi hội tụ kho tàng câu hỏi chuẩn mực 5 chủ đề, phòng chấm văn nghiêm cẩn và phòng nhận diện tướng mạo FaceID quốc gia.
        </p>

        {/* 4 Main Palace Academies (4 Trụ Cột Học Thuật Hoàng Cung) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8 text-left">
          {/* Card 1: Trắc Nghiệm Hoàng Cung */}
          <div
            onClick={handleStart}
            className="p-5 rounded-2xl bg-gradient-to-b from-[#35121f] to-[#1e0710] border-2 border-[#d4af37]/60 hover:border-[#ffd700] hover:scale-[1.02] active:scale-98 transition-all cursor-pointer shadow-xl group relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-[#d4af37] text-[#1a050d] font-bold">
                  <BookOpen className="w-5 h-5" />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#4d1325] text-[#ffd700] border border-[#d4af37]/40">
                  SẮC PHONG TRẠNG NGUYÊN
                </span>
              </div>
              <h3 className="font-royal text-base font-black text-[#ffe082] group-hover:text-[#fff] transition-colors mb-1.5">
                THI HƯƠNG TRẮC NGHIỆM
              </h3>
              <p className="text-xs text-[#dcd0b8] leading-relaxed font-serif">
                Kho tàng câu hỏi trắc nghiệm logic bám sát 5 bài học. Đạt 100% sắc phong Trạng Nguyên rước kiệu vinh quy, 80% Bảng Nhãn, 70% Thám Hoa.
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#ffd700] group-hover:translate-x-1 transition-transform">
              <span>Bước vào trường thi</span>
              <span>→</span>
            </div>
          </div>

          {/* Card 2: Ôn Tập Tiếng Việt */}
          <div
            onClick={handleVietnamese}
            className="p-5 rounded-2xl bg-gradient-to-b from-[#1b2b24] to-[#0c1813] border-2 border-[#4ade80]/60 hover:border-[#86efac] hover:scale-[1.02] active:scale-98 transition-all cursor-pointer shadow-xl group relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-[#4ade80] text-[#062e1b] font-bold">
                  <Sparkles className="w-5 h-5" />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#133d2a] text-[#86efac] border border-[#4ade80]/40">
                  KÍNH SOI NGỮ PHÁP
                </span>
              </div>
              <h3 className="font-royal text-base font-black text-[#86efac] group-hover:text-[#fff] transition-colors mb-1.5">
                ÔN TẬP TIẾNG VIỆT
              </h3>
              <p className="text-xs text-[#d1fae5] leading-relaxed font-serif">
                Chuyên đề mở rộng trạng ngữ, cụm C-V, ẩn dụ, đảo ngữ, dấu câu. Kính soi cú pháp AI chẩn đoán lỗi câu què/cụt tức thì.
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#86efac] group-hover:translate-x-1 transition-transform">
              <span>Luyện tập ngữ pháp</span>
              <span>→</span>
            </div>
          </div>

          {/* Card 3: Luyện Tập Làm Văn */}
          <div
            onClick={handleEssay}
            className="p-5 rounded-2xl bg-gradient-to-b from-[#3a1d12] to-[#200c06] border-2 border-[#fb923c]/60 hover:border-[#fdba74] hover:scale-[1.02] active:scale-98 transition-all cursor-pointer shadow-xl group relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-[#fb923c] text-[#2c0e04] font-bold">
                  <Feather className="w-5 h-5" />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#4a1c0d] text-[#fdba74] border border-[#fb923c]/40">
                  SỬA ĐÚNG TRỌNG TÂM
                </span>
              </div>
              <h3 className="font-royal text-base font-black text-[#fdba74] group-hover:text-[#fff] transition-colors mb-1.5">
                LUYỆN TẬP LÀM VĂN
              </h3>
              <p className="text-xs text-[#fed7aa] leading-relaxed font-serif">
                Chấm bài bám sát ý đề bài. Trừ điểm nếu lạc đề, soi dung lượng và hướng dẫn nâng cấp câu từ sắc sảo.
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#fdba74] group-hover:translate-x-1 transition-transform">
              <span>Đệ trình bài văn</span>
              <span>→</span>
            </div>
          </div>

          {/* Card 4: FaceID & Luận Tướng Mặt Quốc Gia */}
          <div
            onClick={handleFaceId}
            className="p-5 rounded-2xl bg-gradient-to-b from-[#3b1235] to-[#1e071e] border-2 border-[#e879f9]/60 hover:border-[#f5d0fe] hover:scale-[1.02] active:scale-98 transition-all cursor-pointer shadow-xl group relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-[#e879f9] text-[#2c072b] font-bold">
                  <Camera className="w-5 h-5" />
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#4c1348] text-[#f5d0fe] border border-[#e879f9]/40">
                  FILTER & FACEID
                </span>
              </div>
              <h3 className="font-royal text-base font-black text-[#f5d0fe] group-hover:text-[#fff] transition-colors mb-1.5">
                FACE ID & TƯỚNG MẶT
              </h3>
              <p className="text-xs text-[#fce7f3] leading-relaxed font-serif">
                Tạo ảnh đại diện hoàng tộc với mũ Trạng Nguyên, miện Hoàng Hậu. Camera tự động tắt khi không dùng, AI Khâm Thiên Giám soi tướng thi cử.
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-[#f5d0fe] group-hover:translate-x-1 transition-transform">
              <span>Mở Gương Thần FaceID</span>
              <span>→</span>
            </div>
          </div>
        </div>

        {/* 5 Units Showcase Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 mt-8 pt-6 border-t border-[#d4af37]/20 text-left">
          <div 
            onClick={() => onExploreTopic('01')}
            className="p-2.5 rounded-lg bg-[#2b0c16]/70 border border-[#d4af37]/30 hover:border-[#ffd700] hover:bg-[#38101e] transition-all cursor-pointer group"
          >
            <span className="text-[10px] font-royal font-bold text-[#f59e0b]">BÀI 01</span>
            <p className="text-xs font-semibold text-[#fdfbf7] group-hover:text-[#ffd700] truncate">Bầu trời tuổi thơ</p>
            <p className="text-[10px] text-[#c9b493] italic truncate">Bầy chim chìa vôi...</p>
          </div>

          <div 
            onClick={() => onExploreTopic('02')}
            className="p-2.5 rounded-lg bg-[#2b0c16]/70 border border-[#d4af37]/30 hover:border-[#ffd700] hover:bg-[#38101e] transition-all cursor-pointer group"
          >
            <span className="text-[10px] font-royal font-bold text-[#f59e0b]">BÀI 02</span>
            <p className="text-xs font-semibold text-[#fdfbf7] group-hover:text-[#ffd700] truncate">Khúc nhạc tâm hồn</p>
            <p className="text-[10px] text-[#c9b493] italic truncate">Đồng dao mùa xuân...</p>
          </div>

          <div 
            onClick={() => onExploreTopic('03')}
            className="p-2.5 rounded-lg bg-[#2b0c16]/70 border border-[#d4af37]/30 hover:border-[#ffd700] hover:bg-[#38101e] transition-all cursor-pointer group"
          >
            <span className="text-[10px] font-royal font-bold text-[#f59e0b]">BÀI 03</span>
            <p className="text-xs font-semibold text-[#fdfbf7] group-hover:text-[#ffd700] truncate">Cội nguồn yêu thương</p>
            <p className="text-[10px] text-[#c9b493] italic truncate">Vừa nhắm mắt...</p>
          </div>

          <div 
            onClick={() => onExploreTopic('04')}
            className="p-2.5 rounded-lg bg-[#2b0c16]/70 border border-[#d4af37]/30 hover:border-[#ffd700] hover:bg-[#38101e] transition-all cursor-pointer group"
          >
            <span className="text-[10px] font-royal font-bold text-[#f59e0b]">BÀI 04</span>
            <p className="text-xs font-semibold text-[#fdfbf7] group-hover:text-[#ffd700] truncate">Giai điệu đất nước</p>
            <p className="text-[10px] text-[#c9b493] italic truncate">Mùa xuân nho nhỏ...</p>
          </div>

          <div 
            onClick={() => onExploreTopic('05')}
            className="col-span-2 sm:col-span-1 p-2.5 rounded-lg bg-[#2b0c16]/70 border border-[#d4af37]/30 hover:border-[#ffd700] hover:bg-[#38101e] transition-all cursor-pointer group"
          >
            <span className="text-[10px] font-royal font-bold text-[#f59e0b]">BÀI 05</span>
            <p className="text-xs font-semibold text-[#fdfbf7] group-hover:text-[#ffd700] truncate">Màu sắc trăm miền</p>
            <p className="text-[10px] text-[#c9b493] italic truncate">Tháng Giêng mơ về...</p>
          </div>
        </div>

      </div>

      {/* Feature Pillar Badges */}
      <div className="max-w-4xl mx-auto w-full grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-[#1d070e]/80 border border-[#d4af37]/30">
          <ShieldCheck className="w-5 h-5 text-[#ffd700] shrink-0" />
          <div className="text-left">
            <p className="text-xs font-bold text-[#f5ecd5]">Chuẩn SGK Tập 1</p>
            <p className="text-[10px] text-[#bda482]">Kết nối tri thức</p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-[#1d070e]/80 border border-[#d4af37]/30">
          <Award className="w-5 h-5 text-[#ffd700] shrink-0" />
          <div className="text-left">
            <p className="text-xs font-bold text-[#f5ecd5]">4 Mức độ Đánh giá</p>
            <p className="text-[10px] text-[#bda482]">Nhận biết đến Vận dụng cao</p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-[#1d070e]/80 border border-[#d4af37]/30">
          <Scroll className="w-5 h-5 text-[#ffd700] shrink-0" />
          <div className="text-left">
            <p className="text-xs font-bold text-[#f5ecd5]">Giải thích "Vì sao?"</p>
            <p className="text-[10px] text-[#bda482]">Khuyến khích học tập</p>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 p-3 rounded-xl bg-[#1d070e]/80 border border-[#d4af37]/30">
          <Sparkles className="w-5 h-5 text-[#ffd700] shrink-0" />
          <div className="text-left">
            <p className="text-xs font-bold text-[#f5ecd5]">Bảng Vinh Danh</p>
            <p className="text-[10px] text-[#bda482]">Huy hiệu Quốc gia</p>
          </div>
        </div>
      </div>

    </div>
  );
};
