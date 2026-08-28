import React from 'react';

// Royal Flying Bird (Chim Hạc / Chim Én Hoàng Cung)
const FlyingCrane: React.FC<{ size?: number; className?: string; wingSpeed?: 'normal' | 'fast' }> = ({
  size = 40,
  className = '',
  wingSpeed = 'normal'
}) => (
  <svg
    width={size}
    height={size * 0.75}
    viewBox="0 0 100 75"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`filter drop-shadow-[0_2px_8px_rgba(255,215,0,0.35)] ${className}`}
  >
    {/* Body and head */}
    <path
      d="M30 42 C40 38 55 36 72 40 C78 41 86 36 90 32 C88 38 82 46 70 48 C52 50 40 48 24 52 C16 54 8 58 2 64 C6 56 16 48 30 42 Z"
      fill="url(#craneBodyGrad)"
    />
    {/* Beak */}
    <path d="M90 32 L98 33 L91 35 Z" fill="#f59e0b" />
    {/* Crown crest */}
    <circle cx="86" cy="33" r="2" fill="#ef4444" />
    
    {/* Animated Wings */}
    <g className={wingSpeed === 'fast' ? 'animate-wing-fast' : 'animate-wing'}>
      {/* Upper main wing */}
      <path
        d="M48 40 C52 24 64 6 78 2 C72 12 65 24 58 42 Z"
        fill="url(#craneWingGrad)"
        opacity="0.95"
      />
      {/* Secondary wing feather */}
      <path
        d="M42 42 C44 26 54 12 66 8 C60 18 54 28 48 44 Z"
        fill="#e5c158"
        opacity="0.7"
      />
      {/* Wing tip feathers accent */}
      <path d="M78 2 C82 5 74 14 68 22 Z" fill="#290710" />
    </g>

    {/* Tail Feathers */}
    <path d="M4 64 C8 60 18 54 24 52 C16 56 10 66 4 72 Z" fill="#290710" opacity="0.8" />
    <path d="M2 64 C6 62 14 56 20 54 C12 60 8 68 2 74 Z" fill="#e5c158" opacity="0.6" />

    <defs>
      <linearGradient id="craneBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fffdf0" />
        <stop offset="60%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#eab308" />
      </linearGradient>
      <linearGradient id="craneWingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="50%" stopColor="#fef08a" />
        <stop offset="85%" stopColor="#ca8a04" />
        <stop offset="100%" stopColor="#713f12" />
      </linearGradient>
    </defs>
  </svg>
);

// Imperial Peony (Hoa Mẫu Đơn - Quốc sắc thiên hương)
export const ImperialPeony: React.FC<{ size?: number; className?: string }> = ({ size = 90, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block filter drop-shadow-[0_4px_12px_rgba(225,29,72,0.3)] ${className}`}
  >
    {/* Outer Grand Petals */}
    <circle cx="50" cy="50" r="44" fill="url(#peonyOuterGrad)" opacity="0.85" />
    
    {/* Layer 1: Outer ruffled petals */}
    <path d="M50 10 C62 10 74 22 74 36 C74 44 65 52 50 52 C35 52 26 44 26 36 C26 22 38 10 50 10 Z" fill="#9f1239" opacity="0.9" />
    <path d="M18 42 C18 28 32 20 44 28 C52 34 52 48 44 58 C34 58 18 54 18 42 Z" fill="#be123c" opacity="0.95" />
    <path d="M82 42 C82 28 68 20 56 28 C48 34 48 48 56 58 C66 58 82 54 82 42 Z" fill="#be123c" opacity="0.95" />
    <path d="M30 82 C20 72 24 56 36 50 C46 54 50 68 44 78 C38 84 34 84 30 82 Z" fill="#e11d48" />
    <path d="M70 82 C80 72 76 56 64 50 C54 54 50 68 56 78 C62 84 66 84 70 82 Z" fill="#e11d48" />

    {/* Layer 2: Middle blooming petals */}
    <circle cx="50" cy="50" r="28" fill="url(#peonyInnerGrad)" />
    <path d="M50 28 C58 28 66 36 64 46 C60 54 50 56 50 56 C50 56 40 54 36 46 C34 36 42 28 50 28 Z" fill="#f43f5e" />
    <path d="M34 50 C34 40 44 36 52 42 C56 46 54 56 46 62 C38 60 34 56 34 50 Z" fill="#fb7185" />
    <path d="M66 50 C66 40 56 36 48 42 C44 46 46 56 54 62 C62 60 66 56 66 50 Z" fill="#fb7185" />

    {/* Center Golden Core / Stamen */}
    <circle cx="50" cy="50" r="12" fill="#ffd700" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="47" cy="47" r="2.5" fill="#78350f" />
    <circle cx="53" cy="47" r="2.5" fill="#78350f" />
    <circle cx="50" cy="53" r="2.5" fill="#78350f" />
    <circle cx="45" cy="51" r="1.5" fill="#92400e" />
    <circle cx="55" cy="51" r="1.5" fill="#92400e" />

    <defs>
      <radialGradient id="peonyOuterGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f43f5e" />
        <stop offset="70%" stopColor="#881337" />
        <stop offset="100%" stopColor="#4c0519" />
      </radialGradient>
      <radialGradient id="peonyInnerGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffe4e6" />
        <stop offset="50%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#be123c" />
      </radialGradient>
    </defs>
  </svg>
);

// Imperial Velvet Rose (Hoa Hồng Quốc Gia)
export const ImperialRose: React.FC<{ size?: number; className?: string }> = ({ size = 70, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block filter drop-shadow-[0_3px_10px_rgba(185,28,28,0.35)] ${className}`}
  >
    {/* Rose petals spiral */}
    <path
      d="M50 15 C70 15 88 30 85 52 C82 74 65 88 50 88 C35 88 18 74 15 52 C12 30 30 15 50 15 Z"
      fill="#881337"
    />
    <path
      d="M50 22 C64 22 78 34 76 50 C74 66 62 76 50 76 C38 76 26 66 24 50 C22 34 36 22 50 22 Z"
      fill="#b91c1c"
    />
    <path
      d="M42 32 C54 26 68 34 68 46 C68 58 56 66 46 64 C36 62 32 50 36 40 C38 36 40 34 42 32 Z"
      fill="#dc2626"
    />
    <path
      d="M48 38 C56 38 60 44 58 50 C56 56 50 58 46 56 C42 54 42 46 46 42 C47 40 48 39 48 38 Z"
      fill="#ef4444"
    />
    {/* Golden dewdrops */}
    <circle cx="58" cy="38" r="2" fill="#fef08a" opacity="0.9" />
    <circle cx="40" cy="56" r="1.5" fill="#fef08a" opacity="0.8" />
  </svg>
);

// Imperial Chrysanthemum (Hoa Cúc Hoàng Kim)
export const ImperialChrysanthemum: React.FC<{ size?: number; className?: string }> = ({ size = 75, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block filter drop-shadow-[0_3px_10px_rgba(234,179,8,0.35)] ${className}`}
  >
    {/* Radiating floral petals */}
    {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((deg, idx) => (
      <path
        key={idx}
        d="M50 50 C46 30 44 14 50 6 C56 14 54 30 50 50 Z"
        fill={idx % 2 === 0 ? '#fbbf24' : '#f59e0b'}
        stroke="#d97706"
        strokeWidth="0.75"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
    {/* Inner second tier petals */}
    {[10, 30, 50, 70, 90, 110, 130, 150, 170, 190, 210, 230, 250, 270, 290, 310, 330, 350].map((deg, idx) => (
      <path
        key={`inner-${idx}`}
        d="M50 50 C47 38 46 26 50 20 C54 26 53 38 50 50 Z"
        fill="#fef08a"
        stroke="#f59e0b"
        strokeWidth="0.5"
        transform={`rotate(${deg} 50 50)`}
      />
    ))}
    {/* Center orange stamen disc */}
    <circle cx="50" cy="50" r="12" fill="#d97706" stroke="#b45309" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="8" fill="#f59e0b" />
    <circle cx="50" cy="50" r="4" fill="#fef08a" />
  </svg>
);

// Imperial Bamboo Grove (Rặng Tre / Trúc Xanh Hoàng Cung)
export const ImperialBamboo: React.FC<{ side: 'left' | 'right'; className?: string }> = ({ side, className = '' }) => {
  const isLeft = side === 'left';
  return (
    <svg
      viewBox="0 0 160 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-28 sm:w-40 md:w-52 h-auto pointer-events-none opacity-80 filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] ${
        isLeft ? 'animate-bamboo-left' : 'animate-bamboo-right'
      } ${className}`}
      style={{ transformOrigin: isLeft ? 'bottom left' : 'bottom right' }}
    >
      {/* Bamboo Culm 1 (Main thick stalk) */}
      <g>
        {/* Segments */}
        <path d="M50 580 L52 480 L64 480 L62 580 Z" fill="url(#bambooGreen)" stroke="#14532d" strokeWidth="1.5" />
        <path d="M52 475 L54 360 L66 360 L64 475 Z" fill="url(#bambooGreen)" stroke="#14532d" strokeWidth="1.5" />
        <path d="M54 355 L56 220 L67 220 L66 355 Z" fill="url(#bambooGreen)" stroke="#14532d" strokeWidth="1.5" />
        <path d="M56 215 L58 90 L68 90 L67 215 Z" fill="url(#bambooGreen)" stroke="#14532d" strokeWidth="1.5" />
        <path d="M58 85 L60 0 L68 0 L68 85 Z" fill="url(#bambooGreen)" stroke="#14532d" strokeWidth="1.5" />

        {/* Nodes (Mắt tre viền vàng) */}
        <ellipse cx="58" cy="478" rx="8" ry="3" fill="#eab308" stroke="#166534" strokeWidth="1" />
        <ellipse cx="60" cy="358" rx="8" ry="3" fill="#eab308" stroke="#166534" strokeWidth="1" />
        <ellipse cx="61.5" cy="218" rx="7.5" ry="3" fill="#eab308" stroke="#166534" strokeWidth="1" />
        <ellipse cx="63" cy="88" rx="7" ry="2.5" fill="#eab308" stroke="#166534" strokeWidth="1" />
      </g>

      {/* Bamboo Culm 2 (Slender stalk behind) */}
      <g opacity="0.85">
        <path d="M100 580 L102 440 L110 440 L108 580 Z" fill="url(#bambooLight)" stroke="#166534" strokeWidth="1" />
        <path d="M102 435 L104 290 L111 290 L110 435 Z" fill="url(#bambooLight)" stroke="#166534" strokeWidth="1" />
        <path d="M104 285 L106 130 L112 130 L111 285 Z" fill="url(#bambooLight)" stroke="#166534" strokeWidth="1" />
        <path d="M106 125 L108 10 L113 10 L112 125 Z" fill="url(#bambooLight)" stroke="#166534" strokeWidth="1" />

        <ellipse cx="106" cy="438" rx="6" ry="2.5" fill="#ca8a04" stroke="#14532d" strokeWidth="1" />
        <ellipse cx="107.5" cy="288" rx="5.5" ry="2.5" fill="#ca8a04" stroke="#14532d" strokeWidth="1" />
        <ellipse cx="109" cy="128" rx="5" ry="2" fill="#ca8a04" stroke="#14532d" strokeWidth="1" />
      </g>

      {/* Bamboo Leaves (Lá trúc uốn lượn phong thủy) */}
      {/* Node 1 leaves */}
      <path d="M50 475 C30 460 10 480 0 500 C15 480 35 470 50 475 Z" fill="#22c55e" stroke="#15803d" strokeWidth="0.8" />
      <path d="M50 475 C25 450 15 440 5 445 C18 450 35 460 50 475 Z" fill="#16a34a" />
      <path d="M64 475 C85 460 105 470 120 490 C100 475 80 470 64 475 Z" fill="#4ade80" />

      {/* Node 2 leaves */}
      <path d="M54 355 C30 330 10 340 0 365 C18 345 38 342 54 355 Z" fill="#22c55e" stroke="#15803d" strokeWidth="0.8" />
      <path d="M54 355 C20 320 10 300 2 305 C15 315 36 335 54 355 Z" fill="#15803d" />
      <path d="M66 355 C90 335 120 345 135 370 C110 350 85 348 66 355 Z" fill="#4ade80" />
      <path d="M66 355 C95 320 130 310 150 325 C125 325 95 335 66 355 Z" fill="#22c55e" />

      {/* Node 3 leaves */}
      <path d="M56 215 C30 190 8 200 0 220 C20 205 40 205 56 215 Z" fill="#16a34a" />
      <path d="M56 215 C25 180 15 155 5 160 C18 175 38 195 56 215 Z" fill="#4ade80" />
      <path d="M67 215 C95 195 125 200 145 230 C120 210 90 208 67 215 Z" fill="#22c55e" />
      <path d="M67 215 C100 180 135 170 155 185 C130 185 98 198 67 215 Z" fill="#86efac" />

      {/* Top Node leaves */}
      <path d="M58 85 C35 55 15 65 5 85 C25 70 45 70 58 85 Z" fill="#4ade80" />
      <path d="M68 85 C100 60 135 70 155 95 C128 78 98 75 68 85 Z" fill="#22c55e" />

      <defs>
        <linearGradient id="bambooGreen" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#14532d" />
          <stop offset="45%" stopColor="#22c55e" />
          <stop offset="80%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
        <linearGradient id="bambooLight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#166534" />
          <stop offset="50%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#14532d" />
        </linearGradient>
      </defs>
    </svg>
  );
};

// FULL INTEGRATED ROYAL NATURE SCENERY
export const RoyalNatureScenery: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10 select-none">
      
      {/* 1. FLYING ROYAL BIRDS (ĐÀN CHIM LƯỢN BAY TRÊN BẦU TRỜI) */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Bird 1: Lead Royal Crane */}
        <div className="absolute animate-fly-1">
          <FlyingCrane size={48} wingSpeed="normal" />
        </div>

        {/* Bird 2: Companion Swallow */}
        <div className="absolute animate-fly-2">
          <FlyingCrane size={36} wingSpeed="fast" />
        </div>

        {/* Bird 3: Returning Crane in opposite trajectory */}
        <div className="absolute animate-fly-3">
          <FlyingCrane size={42} wingSpeed="normal" />
        </div>
      </div>

      {/* 2. BAMBOO GROVES ON SIDES (RẶNG TRE / TRÚC XANH QUỐC GIA) */}
      <div className="absolute bottom-0 -left-6 sm:-left-4 md:left-0 z-10">
        <ImperialBamboo side="left" />
      </div>
      <div className="absolute bottom-0 -right-6 sm:-right-4 md:right-0 z-10 scale-x-[-1]">
        <ImperialBamboo side="right" />
      </div>

      {/* 3. IMPERIAL FLORAL BOUQUET (HOA MẪU ĐƠN, HOA HỒNG, HOA CÚC QUỐC GIA) */}
      {/* Bottom Left Bouquet */}
      <div className="absolute bottom-3 left-6 sm:left-12 flex items-end space-x-[-18px] animate-floral opacity-90 z-20">
        <ImperialChrysanthemum size={58} className="transform -rotate-12 translate-y-2" />
        <ImperialPeony size={84} className="transform rotate-6" />
        <ImperialRose size={54} className="transform rotate-18 translate-y-1" />
      </div>

      {/* Bottom Right Bouquet */}
      <div className="absolute bottom-3 right-6 sm:right-12 flex items-end space-x-[-18px] animate-floral opacity-90 z-20">
        <ImperialRose size={54} className="transform -rotate-18 translate-y-1" />
        <ImperialPeony size={84} className="transform -rotate-6 scale-x-[-1]" />
        <ImperialChrysanthemum size={58} className="transform rotate-12 translate-y-2" />
      </div>

    </div>
  );
};
