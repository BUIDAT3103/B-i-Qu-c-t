import React from 'react';

// Royal Vietnamese Palace & Renaissance Corner Ornaments
export const RoyalCorner: React.FC<{ className?: string; position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }> = ({ className = '', position }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right': return 'scaleX(-1)';
      case 'bottom-left': return 'scaleY(-1)';
      case 'bottom-right': return 'scale(-1, -1)';
      default: return 'none';
    }
  };

  return (
    <svg
      className={`w-8 h-8 md:w-12 md:h-12 pointer-events-none text-[#d4af37] opacity-80 ${className}`}
      style={{ transform: getTransform() }}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Traditional Vietnamese Palace / Lacquer Corner with Clouds & Gold Filigree */}
      <path d="M4 96 V 16 C 4 9.37 9.37 4 16 4 H 96" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 96 V 24 C 12 17.37 17.37 12 24 12 H 96" stroke="#e5c158" strokeWidth="2" strokeDasharray="3 3" opacity="0.8" />
      <circle cx="28" cy="28" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="28" cy="28" r="3" fill="#b91c1c" />
      <path d="M4 36 C 18 36 26 26 26 12" stroke="currentColor" strokeWidth="2" />
      <path d="M4 56 C 24 56 40 40 40 16" stroke="#b8860b" strokeWidth="2" />
      {/* Lotus petal curl */}
      <path d="M28 20 C 32 14 38 16 38 22 C 38 28 32 30 28 20 Z" fill="#d4af37" opacity="0.6" />
    </svg>
  );
};

// Imperial Lotus Medallion (Hoa Sen Hoàng Cung)
export const ImperialLotus: React.FC<{ size?: number; className?: string }> = ({ size = 36, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    <circle cx="50" cy="50" r="46" stroke="#d4af37" strokeWidth="2.5" strokeDasharray="4 2" />
    <circle cx="50" cy="50" r="40" fill="#200a10" stroke="#f59e0b" strokeWidth="1.5" />
    {/* Central Lotus Flower */}
    <path
      d="M50 20 C42 34 38 48 50 68 C62 48 58 34 50 20 Z"
      fill="url(#goldGrad)"
      stroke="#fff6d1"
      strokeWidth="1.5"
    />
    <path
      d="M50 68 C35 60 25 45 30 32 C38 40 44 54 50 68 Z"
      fill="#b91c1c"
      stroke="#d4af37"
      strokeWidth="1.2"
      opacity="0.9"
    />
    <path
      d="M50 68 C65 60 75 45 70 32 C62 40 56 54 50 68 Z"
      fill="#b91c1c"
      stroke="#d4af37"
      strokeWidth="1.2"
      opacity="0.9"
    />
    <path
      d="M50 72 C30 72 20 62 18 52 C28 56 40 64 50 72 Z"
      fill="#d4af37"
      opacity="0.75"
    />
    <path
      d="M50 72 C70 72 80 62 82 52 C72 56 60 64 50 72 Z"
      fill="#d4af37"
      opacity="0.75"
    />
    <circle cx="50" cy="52" r="4" fill="#fff6d1" />
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff6d1" />
        <stop offset="50%" stopColor="#e5c158" />
        <stop offset="100%" stopColor="#9e741a" />
      </linearGradient>
    </defs>
  </svg>
);

// Imperial Seal Stamp (Triện Ấn Chu Phê Quốc Gia)
export const ImperialSeal: React.FC<{ text?: string; subtext?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  text = 'HOÀNG HẬU',
  subtext = 'NGỰ PHÊ',
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'p-1.5 text-[10px] min-w-[70px]',
    md: 'p-2 text-xs min-w-[90px]',
    lg: 'p-3 text-sm min-w-[120px]'
  };

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center border-2 border-[#b91c1c] bg-[#800000]/15 text-[#dc2626] font-royal uppercase tracking-widest rounded shadow-[0_0_12px_rgba(185,28,28,0.25)] select-none transform -rotate-2 ${sizeClasses[size]}`}
    >
      <div className="absolute inset-0.5 border border-dashed border-[#b91c1c]/40 rounded-sm pointer-events-none" />
      <span className="font-black text-[#ef4444] drop-shadow-sm leading-tight">{text}</span>
      <span className="text-[9px] text-[#b91c1c] font-bold tracking-normal opacity-90">{subtext}</span>
    </div>
  );
};

// Royal Architectural Polychrome Ribbon (Dải hoa văn xà đình cung điện)
export const RoyalHeaderRibbon: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="relative w-full py-4 text-center my-2">
    {/* Architectural Beam Bar */}
    <div className="relative max-w-2xl mx-auto px-6 py-3 rounded-lg bg-gradient-to-r from-[#20080f] via-[#52101b] to-[#20080f] border-2 border-[#d4af37]/80 shadow-[0_4px_25px_rgba(0,0,0,0.7)] overflow-hidden">
      {/* Intricate decorative border line */}
      <div className="absolute top-1 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#ffd700] to-transparent opacity-75" />
      <div className="absolute bottom-1 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#ffd700] to-transparent opacity-75" />
      
      {/* Left/Right Cloud Medallions */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 hidden sm:block">
        <ImperialLotus size={24} />
      </div>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:block">
        <ImperialLotus size={24} />
      </div>

      <h2 className="text-xl md:text-2xl font-bold font-royal tracking-wide gold-text-shimmer uppercase drop-shadow-md">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs md:text-sm text-[#e8d5b5] font-serif italic mt-0.5 tracking-wider">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);

// Mother of Pearl Border Divider (Hoa văn khảm xà cừ)
export const RoyalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center space-x-3 my-4 opacity-80 ${className}`}>
    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
    <span className="text-[#d4af37] text-xs">❖ ✤ ❖</span>
    <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
  </div>
);
