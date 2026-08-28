import React, { useState, useEffect, useRef } from 'react';
import { 
  Music, Play, Pause, Volume2, VolumeX, Sparkles, 
  ExternalLink, Disc, Link as LinkIcon, Radio, 
  ChevronUp, ChevronDown, Check, X, RefreshCw
} from 'lucide-react';
import { ImperialLotus } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  sourceType: 'youtube' | 'tiktok' | 'instagram' | 'audio' | 'embed';
  url: string;
  embedUrl: string;
  tag: string;
}

const PRESET_ROYAL_TRACKS: MusicTrack[] = [
  {
    id: 'preset-1',
    title: 'Cổ Phong Hoàng Cung: Hòa Tấu Đàn Tranh & Sáo Trúc',
    artist: 'Hoàng Triều Khảo Quan • Nhạc Cổ Truyền Việt Nam',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=77ZozI0rw7w',
    embedUrl: 'https://www.youtube.com/embed/77ZozI0rw7w?autoplay=1&enablejsapi=1&loop=1&playlist=77ZozI0rw7w',
    tag: 'Cổ Phong'
  },
  {
    id: 'preset-2',
    title: 'Lofi Học Tập Tĩnh Tâm: Mưa Rơi Bên Mái Cung Điện',
    artist: 'Chill Study Beats • Tập Trung Cao Độ 100%',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
    embedUrl: 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1&enablejsapi=1&loop=1&playlist=jfKfPfyJRdk',
    tag: 'Lofi Học Tập'
  },
  {
    id: 'preset-3',
    title: 'Nhạc Thiền Sóng Não Alpha: Ghi Nhớ Sâu & Khắc Sâu Kiến Thức',
    artist: 'Zen Meditation • Khai Sáng Trí Tuệ',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=WPni755-Krg',
    embedUrl: 'https://www.youtube.com/embed/WPni755-Krg?autoplay=1&enablejsapi=1&loop=1&playlist=WPni755-Krg',
    tag: 'Nhạc Thiền'
  },
  {
    id: 'preset-4',
    title: 'Khúc Ca Quê Hương Đất Nước: Giai Điệu Dân Tộc Hào Khí',
    artist: 'Âm Vang Non Sông • Kết Nối Tri Thức',
    sourceType: 'youtube',
    url: 'https://www.youtube.com/watch?v=2OEL4P1Rz04',
    embedUrl: 'https://www.youtube.com/embed/2OEL4P1Rz04?autoplay=1&enablejsapi=1&loop=1&playlist=2OEL4P1Rz04',
    tag: 'Quê Hương'
  }
];

// Helper to extract embeddable URL from YouTube, TikTok, IG, or direct audio
export function parseMediaLink(rawInput: string): { sourceType: MusicTrack['sourceType']; embedUrl: string; title: string } {
  const url = rawInput.trim();
  
  // 1. YouTube matching
  // Patterns: youtube.com/watch?v=ID, youtu.be/ID, youtube.com/embed/ID, youtube.com/shorts/ID
  const ytWatchMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/i);
  if (ytWatchMatch && ytWatchMatch[1]) {
    const videoId = ytWatchMatch[1];
    return {
      sourceType: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&enablejsapi=1&loop=1&playlist=${videoId}`,
      title: `YouTube Track [${videoId}]`
    };
  }

  // 2. TikTok matching
  if (url.includes('tiktok.com')) {
    const tiktokVideoMatch = url.match(/\/video\/(\d+)/);
    const videoId = tiktokVideoMatch ? tiktokVideoMatch[1] : '';
    return {
      sourceType: 'tiktok',
      embedUrl: videoId ? `https://www.tiktok.com/embed/v2/${videoId}` : url,
      title: 'TikTok Music Audio / Reel'
    };
  }

  // 3. Instagram matching
  if (url.includes('instagram.com')) {
    // Convert to embed URL: instagram.com/reel/CODE/ or instagram.com/p/CODE/
    const igMatch = url.match(/instagram\.com\/(?:reel|p)\/([^\/\?]+)/);
    const code = igMatch ? igMatch[1] : '';
    return {
      sourceType: 'instagram',
      embedUrl: code ? `https://www.instagram.com/reel/${code}/embed/captioned/` : url,
      title: 'Instagram Reel / Audio'
    };
  }

  // 4. Direct Audio file (.mp3, .ogg, .wav, .m4a)
  if (/\.(mp3|ogg|wav|m4a|aac)(\?.*)?$/i.test(url)) {
    return {
      sourceType: 'audio',
      embedUrl: url,
      title: 'Nhạc Nền Trực Tiếp (Audio File)'
    };
  }

  // 5. Generic embed or fallback
  return {
    sourceType: 'embed',
    embedUrl: url,
    title: 'Liên Kết Nhạc Tùy Chỉnh'
  };
}

interface RoyalMusicPlayerProps {
  soundEnabled: boolean;
}

export const RoyalMusicPlayer: React.FC<RoyalMusicPlayerProps> = ({ soundEnabled }) => {
  const [isOpenModal, setIsOpenModal] = useState<boolean>(false);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrack, setCurrentTrack] = useState<MusicTrack>(PRESET_ROYAL_TRACKS[0]);
  const [customLinkInput, setCustomLinkInput] = useState<string>('');
  const [customTitleInput, setCustomTitleInput] = useState<string>('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Toggle play/pause
  const handleTogglePlay = () => {
    royalAudio.playClick(soundEnabled);
    setIsPlaying(!isPlaying);
  };

  const handleSelectPreset = (track: MusicTrack) => {
    royalAudio.playClick(soundEnabled);
    setCurrentTrack(track);
    setIsPlaying(true);
    setIsOpenModal(false);
  };

  const handleApplyCustomLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLinkInput.trim()) {
      setInputError('Vui lòng nhập đường dẫn YouTube, TikTok, Instagram hoặc Audio');
      return;
    }

    try {
      const parsed = parseMediaLink(customLinkInput);
      const newTrack: MusicTrack = {
        id: 'custom-' + Date.now(),
        title: customTitleInput.trim() || parsed.title,
        artist: 'Nhạc Cá Nhân Tự Chọn',
        sourceType: parsed.sourceType,
        url: customLinkInput.trim(),
        embedUrl: parsed.embedUrl,
        tag: parsed.sourceType.toUpperCase()
      };

      royalAudio.playGoldEarned(soundEnabled);
      setCurrentTrack(newTrack);
      setIsPlaying(true);
      setCustomLinkInput('');
      setCustomTitleInput('');
      setInputError(null);
      setIsOpenModal(false);
    } catch {
      setInputError('Không thể nhận diện liên kết. Vui lòng kiểm tra lại URL.');
    }
  };

  return (
    <>
      {/* HIDDEN / EMBEDDED AUDIO IFRAME RUNNER (CHẠY NHẠC NỀN TRONG SUỐT HOẶC MINIMAL) */}
      {isPlaying && (
        <div className="fixed bottom-0 right-0 w-1 h-1 opacity-0 pointer-events-none overflow-hidden z-0">
          {currentTrack.sourceType === 'audio' ? (
            <audio 
              ref={audioRef}
              src={currentTrack.embedUrl} 
              autoPlay 
              loop 
              muted={isMuted} 
            />
          ) : (
            <iframe
              ref={iframeRef}
              title="Royal Background Music"
              src={currentTrack.embedUrl}
              allow="autoplay; encrypted-media"
              className="w-full h-full"
            />
          )}
        </div>
      )}

      {/* FLOATING MINI PLAYER DOCK (GÓC DƯỚI PHẢI MÀN HÌNH) */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
        
        {/* Expanded Mini Bar */}
        {!isMinimized && (
          <div className="mb-2 p-2.5 sm:p-3 rounded-2xl bg-[#1d0710]/95 border-2 border-[#d4af37] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-md flex items-center space-x-3 text-left transition-all max-w-[320px] sm:max-w-[380px]">
            
            {/* Spinning Disc with Visualizer */}
            <div 
              onClick={() => {
                royalAudio.playClick(soundEnabled);
                setIsOpenModal(true);
              }}
              className="relative cursor-pointer group"
              title="Mở bảng chọn nhạc"
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-tr from-amber-700 via-yellow-400 to-amber-900 border-2 border-white/80 p-1 flex items-center justify-center shadow-lg ${
                isPlaying ? 'animate-spin' : ''
              }`} style={{ animationDuration: '6s' }}>
                <Disc className="w-5 h-5 text-[#25070e]" />
              </div>

              {/* Equalizer overlay when playing */}
              {isPlaying && (
                <div className="absolute -top-1 -right-1 flex items-end space-x-0.5 px-1 py-0.5 rounded bg-black/80 border border-[#ffd700]">
                  <div className="w-0.5 bg-[#ffd700] eq-bar-1" />
                  <div className="w-0.5 bg-[#ffd700] eq-bar-2" />
                  <div className="w-0.5 bg-[#ffd700] eq-bar-3" />
                  <div className="w-0.5 bg-[#ffd700] eq-bar-4" />
                </div>
              )}
            </div>

            {/* Track Info */}
            <div 
              onClick={() => {
                royalAudio.playClick(soundEnabled);
                setIsOpenModal(true);
              }}
              className="flex-1 min-w-0 cursor-pointer"
            >
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#7f1d1d] text-[#fef08a] border border-[#d4af37]/40 font-royal font-bold uppercase">
                  {currentTrack.tag}
                </span>
                <span className="text-[10px] text-[#fcd34d] font-bold truncate">
                  {isPlaying ? 'ĐANG PHÁT' : 'TẠM DỪNG'}
                </span>
              </div>
              <p className="font-heading text-xs font-bold text-[#fffdf0] truncate leading-tight mt-0.5">
                {currentTrack.title}
              </p>
              <p className="text-[10px] text-[#d6c2a5] font-serif italic truncate">
                {currentTrack.artist}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-1.5">
              {/* Play / Pause */}
              <button
                id="music-toggle-play-btn"
                type="button"
                onClick={handleTogglePlay}
                className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#d97706] to-[#ffd700] text-[#1c060d] flex items-center justify-center shadow-md font-bold hover:scale-105 active:scale-95 transition-all cursor-pointer"
                title={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>

              {/* Open Modal / Custom Link */}
              <button
                id="music-open-modal-btn"
                type="button"
                onClick={() => {
                  royalAudio.playClick(soundEnabled);
                  setIsOpenModal(true);
                }}
                className="p-1.5 rounded-lg bg-[#300d18] hover:bg-[#4a1426] text-[#ffd700] border border-[#d4af37]/40 transition-all cursor-pointer"
                title="Gắn link YouTube / TikTok / IG hoặc đổi bài"
              >
                <LinkIcon className="w-3.5 h-3.5" />
              </button>

              {/* Minimize */}
              <button
                id="music-minimize-btn"
                type="button"
                onClick={() => setIsMinimized(true)}
                className="p-1 text-stone-400 hover:text-white transition-all cursor-pointer"
                title="Thu nhỏ thanh nhạc"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* Minimized Pill Button */}
        {isMinimized && (
          <button
            id="music-expand-btn"
            type="button"
            onClick={() => {
              royalAudio.playClick(soundEnabled);
              setIsMinimized(false);
            }}
            className="flex items-center space-x-2 px-3 py-2 rounded-full bg-[#1e0710]/95 border-2 border-[#d4af37] text-xs font-royal font-bold text-[#fef08a] shadow-2xl backdrop-blur-md hover:scale-105 transition-all cursor-pointer"
          >
            <div className={`w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center text-stone-950 ${isPlaying ? 'animate-spin' : ''}`}>
              <Music className="w-3 h-3" />
            </div>
            <span>THƯỞNG NHẠC</span>
            {isPlaying && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            )}
            <ChevronUp className="w-3.5 h-3.5 text-[#ffd700]" />
          </button>
        )}

      </div>

      {/* MUSIC SELECTION & CUSTOM LINK MODAL */}
      {isOpenModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#240a13] via-[#1a060d] to-[#120409] border-2 border-[#d4af37] shadow-[0_20px_70px_rgba(0,0,0,0.95)] text-left space-y-6 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button */}
            <button
              id="music-modal-close-btn"
              type="button"
              onClick={() => setIsOpenModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#300e18] hover:bg-[#481525] text-stone-300 hover:text-white border border-[#d4af37]/30 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center space-x-2">
                <ImperialLotus size={28} />
                <h3 className="font-royal text-xl sm:text-2xl font-black gold-text-shimmer uppercase tracking-wider">
                  THƯỞNG NHẠC CUNG ĐÌNH
                </h3>
                <ImperialLotus size={28} />
              </div>
              <p className="text-xs text-[#e8d5b5] font-serif italic">
                Vừa làm bài khảo thí vừa thưởng thức giai điệu du dương thư giãn tâm hồn
              </p>
            </div>

            {/* SECTION 1: PASTE CUSTOM LINK (YOUTUBE / TIKTOK / INSTAGRAM / AUDIO) */}
            <form onSubmit={handleApplyCustomLink} className="p-4 rounded-2xl bg-[#15040a] border border-[#d4af37]/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-royal text-xs font-bold text-[#fcd34d] uppercase flex items-center space-x-1.5">
                  <LinkIcon className="w-3.5 h-3.5 text-[#ffd700]" />
                  <span>GẮN LINK NHẠC TÙY CHỌN (YOUTUBE / TIKTOK / IG)</span>
                </span>
                <span className="text-[10px] text-amber-300 font-bold bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
                  Tự Do Thêm Nhạc
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="block text-[11px] text-[#cbb89b] font-medium mb-1">
                    Đường dẫn URL video / audio (YouTube, TikTok, Instagram Reel hoặc link mp3):
                  </label>
                  <input
                    id="custom-music-url-input"
                    type="text"
                    value={customLinkInput}
                    onChange={(e) => {
                      setCustomLinkInput(e.target.value);
                      if (inputError) setInputError(null);
                    }}
                    placeholder="VD: https://www.youtube.com/watch?v=... hoặc link tiktok/ig"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#260a14] border border-[#d4af37]/40 text-xs sm:text-sm text-[#fffdf0] placeholder-[#8c6b75] focus:outline-none focus:border-[#ffd700] focus:ring-1 focus:ring-[#ffd700]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] text-[#cbb89b] font-medium mb-1">
                    Tên bài hát / Tiêu đề (Tùy chọn):
                  </label>
                  <input
                    id="custom-music-title-input"
                    type="text"
                    value={customTitleInput}
                    onChange={(e) => setCustomTitleInput(e.target.value)}
                    placeholder="VD: Bài hát yêu thích của em"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#260a14] border border-[#d4af37]/40 text-xs text-[#fffdf0] placeholder-[#8c6b75] focus:outline-none focus:border-[#ffd700]"
                  />
                </div>

                {inputError && (
                  <p className="text-xs text-[#f87171] font-medium">{inputError}</p>
                )}

                <button
                  id="music-apply-link-btn"
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#d97706] via-[#f59e0b] to-[#ffd700] text-[#1c060d] font-royal font-black text-xs uppercase tracking-wider shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>PHÁT NHẠC TỪ LINK NÀY</span>
                </button>
              </div>
            </form>

            {/* SECTION 2: PRESET ROYAL AMBIENT TRACKS */}
            <div className="space-y-2.5">
              <span className="font-royal text-xs font-bold text-[#fcd34d] uppercase flex items-center space-x-1.5">
                <Radio className="w-3.5 h-3.5 text-[#ffd700]" />
                <span>DANH SÁCH NHẠC NỀN QUỐC GIA CHỌN LỌC</span>
              </span>

              <div className="space-y-2">
                {PRESET_ROYAL_TRACKS.map((track) => {
                  const isCurrent = currentTrack.id === track.id;
                  return (
                    <div
                      key={track.id}
                      onClick={() => handleSelectPreset(track)}
                      className={`p-3 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between space-x-3 ${
                        isCurrent
                          ? 'bg-[#3b0f1c] border-[#ffd700] ring-1 ring-[#ffd700] shadow-md'
                          : 'bg-[#18050c] hover:bg-[#280a15] border-[#d4af37]/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          isCurrent ? 'bg-[#ffd700] text-[#1c060d]' : 'bg-[#2f0e18] text-[#e8d5b5]'
                        }`}>
                          {isCurrent && isPlaying ? (
                            <Pause className="w-4 h-4 fill-current" />
                          ) : (
                            <Play className="w-4 h-4 fill-current" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center space-x-1.5">
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#7f1d1d] text-[#fef08a] font-bold uppercase">
                              {track.tag}
                            </span>
                            <span className="font-heading font-bold text-xs sm:text-sm text-[#fffdf0] truncate">
                              {track.title}
                            </span>
                          </div>
                          <p className="text-[10px] text-[#cbb89b] font-serif italic truncate mt-0.5">
                            {track.artist}
                          </p>
                        </div>
                      </div>

                      {isCurrent && (
                        <div className="flex items-center space-x-1 text-[#ffd700] text-xs font-bold shrink-0">
                          <Check className="w-4 h-4" />
                          <span className="hidden sm:inline">ĐANG CHỌN</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-[#d4af37]/30">
              <div className="flex items-center space-x-2 text-xs text-[#cbb89b]">
                <Sparkles className="w-3.5 h-3.5 text-[#ffd700]" />
                <span>Nhạc chạy ngầm êm dịu, không gián đoạn bài thi</span>
              </div>

              <button
                id="music-modal-done-btn"
                type="button"
                onClick={() => setIsOpenModal(false)}
                className="px-4 py-2 rounded-xl bg-[#2a0e16] hover:bg-[#3d1421] text-xs font-bold text-[#eedfc7] border border-[#d4af37]/40 cursor-pointer"
              >
                ĐÓNG LẠI
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
