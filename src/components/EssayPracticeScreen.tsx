import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Scroll,
  PenTool,
  Upload,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Award,
  Sparkles,
  RefreshCw,
  FileText,
  Image as ImageIcon,
  ChevronRight,
  ArrowLeft,
  Flame,
  ShieldAlert,
  Feather,
  Copy,
  Check,
  Printer,
  History,
  Trash2,
  MessageSquareQuote,
  HelpCircle,
  Shield,
  Quote
} from 'lucide-react';
import { StudentInfo, EssayPromptTemplate, EssayEvaluation, SavedEssay } from '../types';
import { SGK_ESSAY_PROMPTS, SCHOLAR_TITLES } from '../data/essayData';

interface EssayPracticeScreenProps {
  student: StudentInfo;
  onBack: () => void;
}

const STORAGE_SAVED_ESSAYS = 'hoc_van_nao_saved_essays';
const STORAGE_DRAFT_ESSAY = 'hoc_van_nao_essay_draft';

export const EssayPracticeScreen: React.FC<EssayPracticeScreenProps> = ({ student, onBack }) => {
  // Selected prompt or custom
  const [selectedPromptIndex, setSelectedPromptIndex] = useState<number>(0);
  const [isCustomPrompt, setIsCustomPrompt] = useState<boolean>(false);
  const [customPromptText, setCustomPromptText] = useState<string>('');
  const [customGenre, setCustomGenre] = useState<string>('Văn biểu cảm');

  // Input state
  const [inputMode, setInputMode] = useState<'text' | 'file'>('text');
  const [essayContent, setEssayContent] = useState<string>('');
  const [fileData, setFileData] = useState<{
    name: string;
    type: string;
    base64: string;
    previewUrl?: string;
  } | null>(null);

  // Evaluation & Processing states
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<EssayEvaluation | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [copiedUpgrade, setCopiedUpgrade] = useState<boolean>(false);

  // History & Saved Essays
  const [savedEssays, setSavedEssays] = useState<SavedEssay[]>([]);
  const [showHistoryModal, setShowHistoryModal] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Load saved essays and draft from localStorage
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(STORAGE_SAVED_ESSAYS);
      if (storedHistory) {
        setSavedEssays(JSON.parse(storedHistory));
      }
      const draft = localStorage.getItem(STORAGE_DRAFT_ESSAY);
      if (draft) {
        setEssayContent(draft);
      }
    } catch (e) {
      console.error('Error loading saved essays:', e);
    }
  }, []);

  // Save draft on content change
  useEffect(() => {
    if (essayContent) {
      localStorage.setItem(STORAGE_DRAFT_ESSAY, essayContent);
    }
  }, [essayContent]);

  const activeTemplate: EssayPromptTemplate = SGK_ESSAY_PROMPTS[selectedPromptIndex] || SGK_ESSAY_PROMPTS[0];

  const currentPromptString = isCustomPrompt
    ? customPromptText || 'Đề bài tự do do học sinh đề xuất'
    : activeTemplate.prompt;

  const currentGenreString = isCustomPrompt
    ? customGenre
    : activeTemplate.genre;

  // Handle File Upload (txt, pdf, docx, or photos of handwriting)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (max 15MB)
    if (file.size > 15 * 1024 * 1024) {
      alert('Tập tin quá lớn! Vui lòng chọn tệp nhỏ hơn 15MB.');
      return;
    }

    const reader = new FileReader();
    const isImage = file.type.startsWith('image/');
    const isText = file.type === 'text/plain';

    if (isText) {
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setEssayContent(text);
        setInputMode('text');
        setFileData(null);
      };
      reader.readAsText(file);
    } else {
      reader.onload = (event) => {
        const base64String = (event.target?.result as string).split(',')[1];
        setFileData({
          name: file.name,
          type: file.type,
          base64: base64String,
          previewUrl: isImage ? (event.target?.result as string) : undefined
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit to Server-Side Gemini Imperial Examiner
  const handleEvaluate = async () => {
    if (!essayContent.trim() && !fileData) {
      alert('Hạ quan xin hãy nhập nội dung bài văn hoặc tải lên tập tin/ảnh chụp bài làm trước khi đệ trình!');
      return;
    }

    setIsEvaluating(true);
    setEvalError(null);
    setEvaluation(null);

    try {
      const response = await fetch('/api/essay/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          essayText: essayContent.trim(),
          imageData: fileData?.base64,
          mimeType: fileData?.type,
          essayPrompt: currentPromptString,
          genre: currentGenreString,
          studentName: student.name || 'Học sinh'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Ban Giám khảo Quốc Gia tạm thời bận duyệt sớ, vui lòng thử lại sau.');
      }

      const evalResult: EssayEvaluation = data.evaluation;
      setEvaluation(evalResult);

      // Save to history
      const newSaved: SavedEssay = {
        id: `essay_${Date.now()}`,
        studentName: student.name || 'Học sinh',
        date: new Date().toLocaleDateString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }),
        prompt: currentPromptString,
        genre: currentGenreString,
        content: essayContent || `[Tệp đính kèm: ${fileData?.name}]`,
        evaluation: evalResult
      };

      const updatedHistory = [newSaved, ...savedEssays.slice(0, 19)];
      setSavedEssays(updatedHistory);
      localStorage.setItem(STORAGE_SAVED_ESSAYS, JSON.stringify(updatedHistory));

      // Smooth scroll to result
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    } catch (err: any) {
      console.error('Evaluation error:', err);
      setEvalError(err.message || 'Không thể thẩm định bài văn lúc này.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCopyUpgrade = () => {
    if (!evaluation?.exemplaryUpgrade) return;
    navigator.clipboard.writeText(evaluation.exemplaryUpgrade);
    setCopiedUpgrade(true);
    setTimeout(() => setCopiedUpgrade(false), 2000);
  };

  const wordCount = essayContent.trim() ? essayContent.trim().split(/\s+/).length : 0;

  return (
    <div className="w-full min-h-screen pb-20 pt-4 px-3 sm:px-6 max-w-6xl mx-auto text-[#f5ebd7] font-sans">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between gap-4 mb-6 border-b border-[#d4af37]/30 pb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2a131b] border border-[#d4af37]/40 text-[#eed8ae] hover:bg-[#3d1a27] hover:border-[#d4af37] text-sm font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
          Về Học Viện Thông Thái
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHistoryModal(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#2a131b]/90 border border-[#d4af37]/40 text-xs sm:text-sm text-[#eed8ae] hover:bg-[#3d1a27] transition-all"
          >
            <History className="w-4 h-4 text-[#d4af37]" />
            Lịch sử thẩm định ({savedEssays.length})
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <div className="text-center mb-8 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#3d1a27] border border-[#d4af37]/60 text-xs font-bold text-[#f5c768] uppercase tracking-widest mb-3 shadow-md">
          <Feather className="w-3.5 h-3.5 text-[#d4af37]" />
          Viện Hàn Lâm Văn Học Quốc Gia
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ffe082] via-[#f5c768] to-[#d4af37] drop-shadow-md">
          LUYỆN TẬP TẬP LÀM VĂN LỚP 7
        </h1>
        <p className="text-sm sm:text-base text-[#b89e7e] max-w-3xl mx-auto mt-2 font-serif italic">
          Đệ trình bài văn lên <span className="text-[#f5c768] font-bold">Bậc Tiến Sĩ - Nhà Văn Lỗi Lạc</span>. 
          Giám khảo quốc gia sẽ thẩm định trung thực, <span className="text-[#ff7b7b] font-bold">thẳng thắn, không nịnh hót</span>, 
          chỉ rõ từng lỗi chính tả, câu què, sáo rỗng và nâng cấp ngòi bút mẫu mực theo chuẩn SGK Kết nối tri thức.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Prompt Selection & SGK Standard Rubrics (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Prompt Selector */}
          <div className="bg-[#1b0a11]/90 border-2 border-[#d4af37]/40 rounded-2xl p-4 shadow-xl">
            <div className="flex items-center justify-between mb-3 border-b border-[#d4af37]/20 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#d4af37]" />
                Chọn Đề Bài SGK Ngữ Văn 7
              </span>
              <button
                onClick={() => setIsCustomPrompt(!isCustomPrompt)}
                className={`text-xs px-2.5 py-1 rounded border font-semibold transition-all ${
                  isCustomPrompt
                    ? 'bg-[#d4af37] text-[#1a050d] border-[#ffe082]'
                    : 'bg-[#2a131b] text-[#eed8ae] border-[#d4af37]/40 hover:border-[#d4af37]'
                }`}
              >
                {isCustomPrompt ? 'Đề tự do' : '+ Tự nhập đề'}
              </button>
            </div>

            {isCustomPrompt ? (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-[#eed8ae] block mb-1 font-semibold">Thể loại văn:</label>
                  <select
                    value={customGenre}
                    onChange={(e) => setCustomGenre(e.target.value)}
                    className="w-full bg-[#2a131b] border border-[#d4af37]/40 rounded-lg px-3 py-2 text-sm text-[#f5ebd7] focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="Kể lại sự việc có thật liên quan đến nhân vật/sự kiện lịch sử">Kể chuyện lịch sử (Bài 1)</option>
                    <option value="Đoạn văn ghi lại cảm nghĩ về bài thơ bốn chữ hoặc năm chữ">Cảm nghĩ về bài thơ 4/5 chữ (Bài 2)</option>
                    <option value="Phân tích đặc điểm nhân vật trong tác phẩm văn học">Phân tích nhân vật văn học (Bài 3)</option>
                    <option value="Đoạn văn biểu cảm về con người hoặc sự việc">Văn biểu cảm (Bài 4)</option>
                    <option value="Thuyết minh quy tắc hoặc luật lệ trong hoạt động hay trò chơi">Thuyết minh quy tắc trò chơi/hoạt động (Bài 5)</option>
                    <option value="Tập làm văn tự do">Thể loại khác</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-[#eed8ae] block mb-1 font-semibold">Nội dung đề bài:</label>
                  <textarea
                    value={customPromptText}
                    onChange={(e) => setCustomPromptText(e.target.value)}
                    placeholder="Nhập đề bài văn do thầy/cô giao hoặc tự luyện..."
                    rows={4}
                    className="w-full bg-[#2a131b] border border-[#d4af37]/40 rounded-lg p-2.5 text-sm text-[#f5ebd7] focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {SGK_ESSAY_PROMPTS.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedPromptIndex(idx);
                      setIsCustomPrompt(false);
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition-all text-xs flex items-start gap-2.5 ${
                      selectedPromptIndex === idx && !isCustomPrompt
                        ? 'bg-[#3d1a27] border-[#d4af37] shadow-md shadow-[#d4af37]/10'
                        : 'bg-[#220d16] border-[#d4af37]/20 hover:border-[#d4af37]/60 text-[#b89e7e]'
                    }`}
                  >
                    <div className={`p-1.5 rounded-md mt-0.5 ${selectedPromptIndex === idx && !isCustomPrompt ? 'bg-[#d4af37] text-[#1a050d]' : 'bg-[#2a131b] text-[#d4af37]'}`}>
                      <Scroll className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-[#f5ebd7] truncate">{item.title}</div>
                      <div className="text-[10px] text-[#f5c768] mt-0.5">{item.lessonOrigin}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* SGK Standard Checklist & Outline Guide */}
          {!isCustomPrompt && activeTemplate && (
            <div className="bg-[#1b0a11]/90 border border-[#d4af37]/30 rounded-2xl p-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#f5c768] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                Quy Chuẩn Cấu Trúc SGK Lớp 7
              </h3>
              <div className="space-y-1.5 text-xs text-[#dcd0b8]">
                {activeTemplate.sgkRequirements.map((req, i) => (
                  <div key={i} className="flex items-start gap-2 bg-[#2a131b]/60 p-2 rounded-lg border border-[#d4af37]/15">
                    <span className="text-[#d4af37] font-bold">✓</span>
                    <span>{req}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#d4af37]/20">
                <h4 className="text-xs font-bold text-[#eed8ae] mb-2">Dàn ý chuẩn mực:</h4>
                <div className="space-y-2 text-xs">
                  <div className="bg-[#2a131b] p-2 rounded border border-[#d4af37]/20">
                    <span className="font-bold text-[#f5c768]">Mở bài:</span> {activeTemplate.suggestedOutline.introduction}
                  </div>
                  <div className="bg-[#2a131b] p-2 rounded border border-[#d4af37]/20">
                    <span className="font-bold text-[#f5c768]">Thân bài:</span>
                    <ul className="list-disc list-inside mt-1 space-y-1 text-[#b89e7e]">
                      {activeTemplate.suggestedOutline.body.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#2a131b] p-2 rounded border border-[#d4af37]/20">
                    <span className="font-bold text-[#f5c768]">Kết bài:</span> {activeTemplate.suggestedOutline.conclusion}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Writing Canvas & File Upload & Submission (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#1b0a11]/95 border-2 border-[#d4af37]/50 rounded-2xl p-5 shadow-2xl relative">
            {/* Header: Prompt Details */}
            <div className="mb-4 bg-[#2a131b] border border-[#d4af37]/30 rounded-xl p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-[#f5c768] uppercase tracking-wide">
                  {currentGenreString}
                </span>
                <span className="text-xs text-[#b89e7e]">
                  Thí sinh: <strong className="text-[#f5ebd7]">{student.name || 'Học sinh Lớp 7'}</strong>
                </span>
              </div>
              <p className="text-sm font-serif font-semibold text-[#f5ebd7] leading-relaxed">
                {currentPromptString}
              </p>
            </div>

            {/* Input Mode Selector */}
            <div className="flex items-center justify-between mb-3 border-b border-[#d4af37]/20 pb-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setInputMode('text')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    inputMode === 'text'
                      ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                      : 'bg-[#2a131b] text-[#eed8ae] hover:bg-[#3d1a27]'
                  }`}
                >
                  <PenTool className="w-3.5 h-3.5" />
                  Đánh tay trực tiếp
                </button>
                <button
                  onClick={() => setInputMode('file')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    inputMode === 'file'
                      ? 'bg-[#d4af37] text-[#1a050d] shadow-md'
                      : 'bg-[#2a131b] text-[#eed8ae] hover:bg-[#3d1a27]'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Đưa file / Ảnh bài viết tay lên
                </button>
              </div>

              {inputMode === 'text' && (
                <div className="text-xs text-[#b89e7e] font-mono">
                  {wordCount} từ ({essayContent.length} ký tự)
                </div>
              )}
            </div>

            {/* Text Editor */}
            {inputMode === 'text' ? (
              <div className="relative">
                <textarea
                  value={essayContent}
                  onChange={(e) => setEssayContent(e.target.value)}
                  placeholder="Khởi bút bài văn tại đây... Hãy chú ý kết cấu 3 phần (Mở bài, Thân bài, Kết bài), dùng từ ngữ gợi cảm, tuân thủ ngữ pháp và trau chuốt cảm xúc chân thành."
                  rows={16}
                  className="w-full bg-[#12050b] border-2 border-[#d4af37]/30 rounded-xl p-4 text-[#f5ebd7] font-serif text-sm sm:text-base leading-relaxed focus:outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 shadow-inner resize-y"
                />
                <div className="flex items-center justify-between mt-2 text-xs text-[#b89e7e]">
                  <span>* Tự động lưu nháp vào bộ nhớ trình duyệt</span>
                  <button
                    onClick={() => {
                      if (confirm('Bạn có chắc muốn xóa toàn bộ nội dung bài văn đã viết?')) {
                        setEssayContent('');
                        localStorage.removeItem(STORAGE_DRAFT_ESSAY);
                      }
                    }}
                    className="text-[#ff9898] hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Xóa sạch
                  </button>
                </div>
              </div>
            ) : (
              /* File / Image Upload Box */
              <div className="space-y-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#d4af37]/60 hover:border-[#d4af37] bg-[#14050c] rounded-2xl p-8 text-center cursor-pointer transition-all hover:bg-[#1f0913] group"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt,.doc,.docx,.pdf,image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="w-16 h-16 rounded-full bg-[#2a131b] border border-[#d4af37] mx-auto flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform mb-3">
                    <Upload className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-[#f5ebd7] mb-1">
                    Nhấp để tải lên bài làm văn hoặc ảnh chụp bài viết tay
                  </h4>
                  <p className="text-xs text-[#b89e7e] max-w-md mx-auto">
                    Hỗ trợ file văn bản (<strong className="text-[#f5c768]">.txt, .docx, .pdf</strong>) và ảnh chụp bài viết tay trên giấy kẻ (<strong className="text-[#f5c768]">.png, .jpg, .jpeg</strong>).
                  </p>
                </div>

                {fileData && (
                  <div className="bg-[#2a131b] border border-[#d4af37]/50 rounded-xl p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {fileData.previewUrl ? (
                        <img
                          src={fileData.previewUrl}
                          alt="Bài làm văn"
                          className="w-14 h-14 object-cover rounded-lg border border-[#d4af37]/40"
                        />
                      ) : (
                        <div className="p-3 bg-[#1a050d] rounded-lg text-[#d4af37]">
                          <FileText className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#f5ebd7] truncate">{fileData.name}</div>
                        <div className="text-xs text-[#f5c768]">Sẵn sàng đệ trình Bậc Tiến Sĩ thẩm định</div>
                      </div>
                    </div>
                    <button
                      onClick={() => setFileData(null)}
                      className="px-3 py-1.5 rounded-lg bg-[#3d1a27] border border-[#ff7b7b]/40 text-[#ff9898] hover:bg-[#521c30] text-xs font-semibold"
                    >
                      Hủy bỏ
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Submit Action Button */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#d4af37]/30">
              <div className="text-xs text-[#b89e7e] italic flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#f5c768]" />
                Giám khảo Quốc Gia sẽ chấm thẳng thắn, không khoan nhượng với lỗi sáo rỗng & sai chính tả.
              </div>

              <button
                onClick={handleEvaluate}
                disabled={isEvaluating}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f5c768] to-[#d4af37] text-[#1a050d] font-black text-sm sm:text-base tracking-wide uppercase shadow-lg shadow-[#d4af37]/20 hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {isEvaluating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin text-[#1a050d]" />
                    Bậc Tiến Sĩ Đang Soi Chữ Chấm Bài...
                  </>
                ) : (
                  <>
                    <Award className="w-5 h-5" />
                    Đệ Trình Bậc Tiến Sĩ Thẩm Định
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error Notice */}
      {evalError && (
        <div className="mt-6 p-4 rounded-xl bg-[#3d141b] border-2 border-[#ff6b6b] text-[#ffd2d2] text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[#ff6b6b] shrink-0" />
          <div>
            <strong className="block font-bold">Ban Giám Khảo Hoàng Cung Báo Lỗi:</strong>
            {evalError}
          </div>
        </div>
      )}

      {/* Evaluation Results Report (Chiếu Thư Thẩm Định Hoàng Cung) */}
      <AnimatePresence>
        {evaluation && (
          <motion.div
            ref={resultRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-10 bg-[#16050c] border-2 border-[#d4af37] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Imperial Crest & Decorative Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

            {/* Decree Header */}
            <div className="text-center border-b-2 border-[#d4af37]/40 pb-6 mb-8 relative">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#2a131b] border border-[#d4af37] text-xs font-bold text-[#f5c768] uppercase tracking-widest mb-2">
                <Award className="w-4 h-4 text-[#d4af37]" />
                Chiếu Thư Phê Chuẩn Ban Giám Khảo Hoàng Cung
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#ffe082]">
                KẾT QUẢ THẨM ĐỊNH TẬP LÀM VĂN LỚP 7
              </h2>
              <div className="text-xs text-[#b89e7e] mt-1 font-serif">
                Quan Chủ Khảo: <strong className="text-[#f5c768]">{evaluation.examinerTitle || 'Tiến Sĩ Viện Hàn Lâm'}</strong> • 
                Thí sinh: <strong className="text-[#f5ebd7]">{student.name}</strong> • 
                Lớp: <strong className="text-[#f5ebd7]">{student.className || '7'}</strong>
              </div>
            </div>

            {/* Off-Topic Decree (Chiếu Chỉ Lạc Đề - Không Điểm) */}
            {evaluation.offTopicAssessment?.isOffTopic && (
              <div className="mb-8 bg-gradient-to-br from-[#450a0a] via-[#591010] to-[#2b0505] border-3 border-[#ef4444] rounded-2xl p-6 shadow-2xl relative overflow-hidden animate-pulse">
                <div className="flex items-center gap-3 mb-4 border-b border-[#ef4444]/50 pb-3">
                  <div className="p-3 bg-[#ef4444]/30 rounded-xl border-2 border-[#ef4444] text-[#fca5a5]">
                    <ShieldAlert className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#fca5a5] block">
                      Chiếu Thư Khẩn Cấp • Viện Hàn Lâm Hoàng Cung
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-black text-[#fee2e2]">
                      CHIẾU CHỈ: LẠC ĐỀ HOÀN TOÀN — KHÔNG ĐIỂM (0.0 ĐIỂM LIỆT)
                    </h3>
                  </div>
                </div>

                <div className="bg-[#1a0404] p-4 rounded-xl border border-[#ef4444]/40 mb-3">
                  <p className="text-sm font-serif text-[#fee2e2] leading-relaxed">
                    <strong className="text-[#fca5a5]">Lời Phán Quyết Của Quan Chủ Khảo: </strong>
                    {evaluation.offTopicAssessment.explanation}
                  </p>
                </div>

                {evaluation.offTopicAssessment.remedyGuide && (
                  <div className="text-xs text-[#fed7aa] bg-[#2a0e05] p-3.5 rounded-xl border border-[#f97316]/40">
                    <strong className="text-[#fdba74] block mb-1">
                      💡 Bí quyết chỉnh đốn để kéo bài viết về đúng ý đề bài:
                    </strong>
                    {evaluation.offTopicAssessment.remedyGuide}
                  </div>
                )}
              </div>
            )}

            {/* Prompt & Length Compliance Dashboard (Bảng Kiểm Soát Trọng Tâm & Dung Lượng) */}
            {evaluation.requirementCompliance && (
              <div className="mb-8 bg-[#1f0b15] border-2 border-[#d4af37]/60 rounded-2xl p-5 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-[#d4af37]/30 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-[#d4af37]/20 text-[#f5c768]">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#ffe082]">
                        Kiểm Soát Trọng Tâm & Dung Lượng Đề Bài
                      </h3>
                      <span className="text-[11px] text-[#b89e7e] font-serif">
                        Đối chiếu bài làm của thí sinh với yêu cầu quy chuẩn SGK
                      </span>
                    </div>
                  </div>

                  {/* Length Status Badge */}
                  <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 self-start sm:self-auto ${
                    evaluation.requirementCompliance.isLengthAdequate
                      ? 'bg-[#064e3b]/80 border-[#10b981] text-[#6ee7b7]'
                      : 'bg-[#451a03]/80 border-[#f59e0b] text-[#fcd34d]'
                  }`}>
                    {evaluation.requirementCompliance.isLengthAdequate ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đạt chuẩn dung lượng</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Chưa đạt dung lượng</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 text-xs">
                  <div className="bg-[#14050d] p-3 rounded-xl border border-[#d4af37]/20">
                    <span className="text-[#d4af37] font-bold block mb-1">Dung lượng thực tế vs Quy chuẩn:</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-serif font-black text-[#ffe082]">
                        {evaluation.requirementCompliance.wordCount} từ
                      </span>
                      <span className="text-[#b89e7e]">
                        (Yêu cầu: {evaluation.requirementCompliance.expectedLength})
                      </span>
                    </div>
                    <p className="text-[11px] text-[#eed8ae] mt-1 italic">
                      {evaluation.requirementCompliance.lengthFeedback}
                    </p>
                  </div>

                  <div className="bg-[#14050d] p-3 rounded-xl border border-[#d4af37]/20">
                    <span className="text-[#d4af37] font-bold block mb-1">Mức độ bám sát đề bài:</span>
                    <div className={`text-xs font-bold mb-1 ${
                      evaluation.requirementCompliance.isPromptFocusMaintained ? 'text-[#4ade80]' : 'text-[#f87171]'
                    }`}>
                      {evaluation.requirementCompliance.isPromptFocusMaintained ? '✓ Đúng trọng tâm đề bài' : '✗ Chưa bám sát trọng tâm'}
                    </div>
                    <p className="text-[11px] text-[#eed8ae] italic">
                      {evaluation.requirementCompliance.focusFeedback}
                    </p>
                  </div>
                </div>

                {/* Key Ideas Addressed vs Missing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {evaluation.requirementCompliance.keyIdeasAddressed && evaluation.requirementCompliance.keyIdeasAddressed.length > 0 && (
                    <div className="bg-[#112215] p-3 rounded-xl border border-[#10b981]/30 space-y-1.5">
                      <span className="font-bold text-[#6ee7b7] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Các ý trọng tâm đã triển khai:
                      </span>
                      <ul className="space-y-1 text-[#d1fae5] pl-4 list-disc text-[11px]">
                        {evaluation.requirementCompliance.keyIdeasAddressed.map((idea, ii) => (
                          <li key={ii}>{idea}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {evaluation.requirementCompliance.keyIdeasMissing && evaluation.requirementCompliance.keyIdeasMissing.length > 0 && (
                    <div className="bg-[#240e11] p-3 rounded-xl border border-[#ef4444]/30 space-y-1.5">
                      <span className="font-bold text-[#fca5a5] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Các ý trọng tâm còn thiếu cần bổ sung:
                      </span>
                      <ul className="space-y-1 text-[#fee2e2] pl-4 list-disc text-[11px]">
                        {evaluation.requirementCompliance.keyIdeasMissing.map((idea, ii) => (
                          <li key={ii}>{idea}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Moral Edification Decree (If vulgar language or rude slang is detected) */}
            {evaluation.moralTeaching?.hasVulgarLanguage && (
              <div className="mb-8 bg-gradient-to-br from-[#3b0810] via-[#4d0c18] to-[#26050b] border-2 border-[#ef4444] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-3 mb-4 border-b border-[#ef4444]/40 pb-3">
                  <div className="p-2.5 bg-[#ef4444]/20 rounded-xl border border-[#ef4444] text-[#fca5a5]">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#f87171] block">
                      Chiếu Thư Nghiêm Cẩn • Viện Hàn Lâm Hoàng Cung
                    </span>
                    <h3 className="text-base sm:text-lg font-serif font-black text-[#fee2e2]">
                      RĂN DẠY ĐẠO ĐỨC & VĂN HÓA LỜI ĂN TIẾNG NÓI
                    </h3>
                  </div>
                </div>

                {/* Detected Bad Words */}
                {evaluation.moralTeaching.detectedWords && evaluation.moralTeaching.detectedWords.length > 0 && (
                  <div className="mb-4 bg-[#1a0408] border border-[#ef4444]/30 rounded-xl p-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#fca5a5]">Từ ngữ bất nhã bị phát hiện:</span>
                    {evaluation.moralTeaching.detectedWords.map((w, wi) => (
                      <span key={wi} className="px-2 py-0.5 rounded bg-[#ef4444]/20 text-[#fca5a5] font-mono text-xs border border-[#ef4444]/40 line-through">
                        {w}
                      </span>
                    ))}
                  </div>
                )}

                {/* Quoted Proverbs & Classical Teachings */}
                {evaluation.moralTeaching.quotedProverbs && evaluation.moralTeaching.quotedProverbs.length > 0 && (
                  <div className="mb-4 bg-[#23060c] border border-[#f59e0b]/40 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#fbbf24] uppercase tracking-wider mb-2">
                      <Quote className="w-4 h-4 text-[#fbbf24]" />
                      Lời Cổ Nhân & Ca Dao Tục Ngữ Giảng Dạy Đạo Lý
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {evaluation.moralTeaching.quotedProverbs.map((prov, pi) => (
                        <div key={pi} className="bg-[#150307] p-2.5 rounded-lg border border-[#f59e0b]/20 text-xs sm:text-sm font-serif italic text-[#fef3c7] flex items-center gap-2">
                          <span className="text-[#fbbf24] font-bold">❝</span>
                          <span>{prov}</span>
                          <span className="text-[#fbbf24] font-bold">❞</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Scholar Moral Lesson */}
                <div className="text-sm font-serif text-[#fee2e2] leading-relaxed mb-3 bg-[#150307]/80 p-3.5 rounded-xl border border-[#ef4444]/20">
                  <strong className="text-[#fca5a5] block mb-1">Lời Quan Chủ Khảo Dạy Bảo:</strong>
                  "{evaluation.moralTeaching.moralLesson}"
                </div>

                {/* Correction Guidance */}
                {evaluation.moralTeaching.correctionGuidance && (
                  <div className="text-xs text-[#fed7aa] bg-[#2a0e05] p-3 rounded-lg border border-[#f97316]/30">
                    <strong className="text-[#fdba74] block mb-0.5">Hướng dẫn sửa đổi tư cách & ngôn từ:</strong>
                    {evaluation.moralTeaching.correctionGuidance}
                  </div>
                )}
              </div>
            )}

            {/* Score & Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
              {/* Overall Score Badge (4 Cols) */}
              <div className="md:col-span-4 bg-gradient-to-br from-[#2a131b] to-[#1a050d] border-2 border-[#d4af37] rounded-2xl p-6 text-center flex flex-col items-center justify-center shadow-xl">
                <span className="text-xs font-bold uppercase tracking-widest text-[#f5c768] mb-1">
                  Điểm Thẩm Định Tổng Thể
                </span>
                <div className="text-5xl sm:text-6xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#f5c768] to-[#d4af37] drop-shadow-lg my-2">
                  {evaluation.overallScore.toFixed(1)}
                  <span className="text-2xl text-[#b89e7e] font-normal">/10</span>
                </div>
                <div className="text-xs font-serif font-semibold text-[#eed8ae] px-3 py-1 bg-[#3d1a27] rounded-full border border-[#d4af37]/30 mt-2">
                  {evaluation.offTopicAssessment?.isOffTopic
                    ? '⛔ LẠC ĐỀ - KHÔNG ĐIỂM (ĐIỂM LIỆT)'
                    : evaluation.overallScore >= 8.5
                    ? '★ Thượng Thừa Thơ Văn'
                    : evaluation.overallScore >= 7.0
                    ? '★ Khá Giỏi - Văn Khí Sáng Rõ'
                    : evaluation.overallScore >= 5.0
                    ? '★ Trung Bình - Cần Đãi Cát Tìm Vàng'
                    : '★ Yếu - Cần Chỉnh Đốn Ngòi Bút'}
                </div>
              </div>

              {/* Rubric Breakdown (8 Cols) */}
              <div className="md:col-span-8 bg-[#200913] border border-[#d4af37]/40 rounded-2xl p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37]" />
                  Bảng Điểm Chi Tiết Theo Tiêu Chí SGK
                </h4>

                <div className="space-y-2.5 text-xs">
                  {/* Structure */}
                  <div>
                    <div className="flex justify-between text-[#eed8ae] mb-1">
                      <span>Bố cục 3 phần Mở - Thân - Kết (Chuẩn SGK):</span>
                      <strong className="text-[#f5c768]">{evaluation.scoreBreakdown.structure} / 2.0 đ</strong>
                    </div>
                    <div className="w-full h-2 bg-[#12050b] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#ffe082]"
                        style={{ width: `${(evaluation.scoreBreakdown.structure / 2.0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex justify-between text-[#eed8ae] mb-1">
                      <span>Nội dung, dẫn chứng xác thực & bám sát đề:</span>
                      <strong className="text-[#f5c768]">{evaluation.scoreBreakdown.content} / 3.0 đ</strong>
                    </div>
                    <div className="w-full h-2 bg-[#12050b] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#ffe082]"
                        style={{ width: `${(evaluation.scoreBreakdown.content / 3.0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Emotion & Depth */}
                  <div>
                    <div className="flex justify-between text-[#eed8ae] mb-1">
                      <span>Cảm xúc chân thật & Chiều sâu tư duy:</span>
                      <strong className="text-[#f5c768]">{evaluation.scoreBreakdown.emotionAndDepth} / 2.0 đ</strong>
                    </div>
                    <div className="w-full h-2 bg-[#12050b] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#ffe082]"
                        style={{ width: `${(evaluation.scoreBreakdown.emotionAndDepth / 2.0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Expression */}
                  <div>
                    <div className="flex justify-between text-[#eed8ae] mb-1">
                      <span>Diễn đạt, từ vựng phong phú & giọng điệu:</span>
                      <strong className="text-[#f5c768]">{evaluation.scoreBreakdown.expression} / 2.0 đ</strong>
                    </div>
                    <div className="w-full h-2 bg-[#12050b] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#ffe082]"
                        style={{ width: `${(evaluation.scoreBreakdown.expression / 2.0) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Grammar & Spelling */}
                  <div>
                    <div className="flex justify-between text-[#eed8ae] mb-1">
                      <span>Chính tả, ngữ pháp câu & dùng dấu câu:</span>
                      <strong className="text-[#f5c768]">{evaluation.scoreBreakdown.grammarSpelling} / 1.0 đ</strong>
                    </div>
                    <div className="w-full h-2 bg-[#12050b] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#d4af37] to-[#ffe082]"
                        style={{ width: `${(evaluation.scoreBreakdown.grammarSpelling / 1.0) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Straightforward Honest Verdict ("Thẳng thắn, không nịnh hót") */}
            <div className="mb-6 bg-[#230a15] border-l-4 border-[#ff6b6b] p-5 rounded-r-2xl">
              <h3 className="text-sm font-serif font-black text-[#ff8e8e] uppercase tracking-wider flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-[#ff6b6b]" />
                Lời Nhận Xét Thẳng Thắn Của Quan Chủ Khảo (Không Nịnh Hót)
              </h3>
              <p className="text-sm sm:text-base font-serif text-[#f5ebd7] leading-relaxed italic">
                "{evaluation.generalVerdict}"
              </p>
            </div>

            {/* Two Column: Strengths vs Flaws */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Strengths */}
              <div className="bg-[#1b2a1a]/60 border border-[#4ade80]/40 rounded-2xl p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#4ade80] flex items-center gap-1.5 mb-3">
                  <Check className="w-4 h-4" />
                  Điểm Sáng Đáng Khen Ngợi
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#d1fae5]">
                  {evaluation.strengths && evaluation.strengths.length > 0 ? (
                    evaluation.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#4ade80] font-bold">✓</span>
                        <span>{str}</span>
                      </li>
                    ))
                  ) : (
                    <li className="italic text-[#9ca3af]">Bài viết chưa có nét nổi bật thực sự.</li>
                  )}
                </ul>
              </div>

              {/* Critical Weaknesses & Sáo Rỗng */}
              <div className="bg-[#3a141b]/60 border border-[#f87171]/40 rounded-2xl p-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#f87171] flex items-center gap-1.5 mb-3">
                  <AlertTriangle className="w-4 h-4" />
                  Hạt Sạn & Lỗi Cần Chấn Chỉnh
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#fee2e2]">
                  {evaluation.criticalWeaknesses && evaluation.criticalWeaknesses.length > 0 ? (
                    evaluation.criticalWeaknesses.map((weak, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#f87171] font-bold">✗</span>
                        <span>{weak}</span>
                      </li>
                    ))
                  ) : (
                    <li className="italic text-[#9ca3af]">Không có lỗi chí mạng.</li>
                  )}
                </ul>
              </div>
            </div>

            {/* Detailed Structure, Content & Expression Analysis */}
            <div className="mb-8 bg-[#1f0913] border border-[#d4af37]/30 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#f5c768] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#d4af37]" />
                Phân Tích Chuyên Sâu Từng Bình Diện Tác Phẩm
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-[#2a131b] p-3.5 rounded-xl border border-[#d4af37]/20">
                  <strong className="block text-[#f5c768] mb-1 font-serif text-sm">Về Bố Cục & Kết Cấu:</strong>
                  <p className="text-[#dcd0b8] leading-relaxed">
                    {evaluation.detailedCritique?.structureAnalysis}
                  </p>
                </div>
                <div className="bg-[#2a131b] p-3.5 rounded-xl border border-[#d4af37]/20">
                  <strong className="block text-[#f5c768] mb-1 font-serif text-sm">Về Nội Dung & Dẫn Chứng:</strong>
                  <p className="text-[#dcd0b8] leading-relaxed">
                    {evaluation.detailedCritique?.contentAnalysis}
                  </p>
                </div>
                <div className="bg-[#2a131b] p-3.5 rounded-xl border border-[#d4af37]/20">
                  <strong className="block text-[#f5c768] mb-1 font-serif text-sm">Về Diễn Đạt & Nhạc Điệu:</strong>
                  <p className="text-[#dcd0b8] leading-relaxed">
                    {evaluation.detailedCritique?.expressionAnalysis}
                  </p>
                </div>
              </div>
            </div>

            {/* Spelling & Grammar Corrections Table */}
            {evaluation.spellingAndGrammarErrors && evaluation.spellingAndGrammarErrors.length > 0 && (
              <div className="mb-8 bg-[#220914] border border-[#f59e0b]/40 rounded-2xl p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#f59e0b] flex items-center gap-2 mb-3">
                  <PenTool className="w-4 h-4 text-[#f59e0b]" />
                  Bảng Soi Lỗi Chính Tả & Ngữ Pháp Câu
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#d4af37]/30 text-[#f5c768]">
                        <th className="py-2 px-3">Chỗ sai trong bài</th>
                        <th className="py-2 px-3">Cách sửa chuẩn mực</th>
                        <th className="py-2 px-3">Lý do vì sao sai</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#d4af37]/15 text-[#eed8ae]">
                      {evaluation.spellingAndGrammarErrors.map((err, idx) => (
                        <tr key={idx} className="hover:bg-[#2e1320]">
                          <td className="py-2.5 px-3 font-mono text-[#ff8e8e] line-through">{err.original}</td>
                          <td className="py-2.5 px-3 font-mono text-[#86efac] font-bold">{err.correction}</td>
                          <td className="py-2.5 px-3 text-[#b89e7e]">{err.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Clumsy Sentences Refinement (Khắc phục câu lủng củng) */}
            {evaluation.clumsyFixes && evaluation.clumsyFixes.length > 0 && (
              <div className="mb-8 bg-[#1e0a14] border-2 border-[#ec4899]/50 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-2 mb-4 border-b border-[#ec4899]/30 pb-2">
                  <div className="p-1.5 rounded-lg bg-[#ec4899]/20 text-[#f472b6]">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#f472b6]">
                      Bảng Gọt Giũa & Khắc Phục Câu Văn Lủng Củng
                    </h3>
                    <span className="text-[11px] text-[#d4af37] font-serif">
                      Quan Chủ Khảo chỉ rõ chỗ lủng củng và gọt lại mượt mà, bay bổng
                    </span>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {evaluation.clumsyFixes.map((fix, fidx) => (
                    <div key={fidx} className="bg-[#14050d] p-4 rounded-xl border border-[#d4af37]/20 space-y-2">
                      <div className="text-xs">
                        <span className="text-[#f87171] font-bold block mb-1">✗ Câu văn lủng củng / rời rạc:</span>
                        <div className="bg-[#240b17] p-2.5 rounded-lg text-[#fca5a5] font-serif italic border border-[#f87171]/30">
                          "{fix.originalClumsy}"
                        </div>
                      </div>

                      <div className="text-xs">
                        <span className="text-[#4ade80] font-bold block mb-1">✓ Đoạn văn sau khi được Tiến Sĩ gọt giũa mượt mà:</span>
                        <div className="bg-[#142316] p-2.5 rounded-lg text-[#d1fae5] font-serif italic border border-[#4ade80]/30 font-medium">
                          "{fix.refinedSmooth}"
                        </div>
                      </div>

                      {fix.technique && (
                        <div className="text-[11px] text-[#f5c768] bg-[#220d18] px-3 py-1.5 rounded-md border border-[#d4af37]/20 flex items-center gap-1.5">
                          <span className="font-bold text-[#d4af37]">💡 Bí quyết khắc phục:</span>
                          <span>{fix.technique}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reflective Prompt ("Bạn đã thực sự cảm thấy ổn chưa?") */}
            {evaluation.reflectivePrompt && (
              <div className="mb-8 bg-gradient-to-r from-[#2a1324] via-[#381530] to-[#2a1324] border-2 border-[#a855f7]/60 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-2 mb-3 border-b border-[#a855f7]/30 pb-2">
                  <div className="p-1.5 rounded-lg bg-[#a855f7]/20 text-[#c084fc]">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#d8b4fe]">
                    BẠN ĐÃ THỰC SỰ CẢM THẤY ỔN CHƯA? (GỢI MỞ NÂNG TẦM BÚT LỰC)
                  </h3>
                </div>

                <div className="bg-[#170514] p-4 rounded-xl border border-[#a855f7]/30 mb-3">
                  <p className="text-sm font-serif text-[#f3e8ff] leading-relaxed italic">
                    "{evaluation.reflectivePrompt.reflectiveQuestion}"
                  </p>
                </div>

                {evaluation.reflectivePrompt.suggestionsToElevate && evaluation.reflectivePrompt.suggestionsToElevate.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-[#e9d5ff] block mb-1">
                      Các gợi ý để nâng tầm bài viết từ mức Ổn lên mức Tuyệt Tác:
                    </span>
                    {evaluation.reflectivePrompt.suggestionsToElevate.map((sug, si) => (
                      <div key={si} className="flex items-start gap-2 text-xs text-[#d8b4fe] bg-[#21091e] p-2 rounded-lg border border-[#a855f7]/20">
                        <span className="text-[#c084fc] font-bold">✧</span>
                        <span>{sug}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Exemplary Upgrade by Literary Scholar (Bản Mẫu Tiến Sĩ Trau Chuốt) */}
            {evaluation.exemplaryUpgrade && (
              <div className="mb-8 bg-gradient-to-r from-[#2a131b] via-[#351824] to-[#2a131b] border-2 border-[#d4af37] rounded-2xl p-6 shadow-xl relative">
                <div className="flex items-center justify-between gap-2 mb-3 border-b border-[#d4af37]/30 pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#f5c768]" />
                    <span className="text-sm font-serif font-black text-[#ffe082] uppercase tracking-wider">
                      Đoạn Văn Mẫu Mực Bậc Tiến Sĩ Chấp Bút Nâng Cấp
                    </span>
                  </div>
                  <button
                    onClick={handleCopyUpgrade}
                    className="flex items-center gap-1 text-xs px-3 py-1 rounded-lg bg-[#1a050d] border border-[#d4af37]/40 text-[#eed8ae] hover:bg-[#3d1a27] transition-all"
                  >
                    {copiedUpgrade ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4ade80]" />
                        Đã sao chép
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#d4af37]" />
                        Sao chép đoạn mẫu
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm sm:text-base font-serif text-[#fff5e1] leading-relaxed italic bg-[#15040b]/80 p-4 rounded-xl border border-[#d4af37]/20">
                  "{evaluation.exemplaryUpgrade}"
                </p>
                <div className="text-[11px] text-[#f5c768] mt-2 font-serif text-right">
                  — Bút pháp mẫu mực dành cho học sinh Lớp 7 tham khảo và học hỏi —
                </div>
              </div>
            )}

            {/* Royal Advice (Lời Huấn Thị) */}
            {evaluation.royalAdvice && (
              <div className="bg-[#1c0710] border border-[#d4af37]/40 rounded-2xl p-5 text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-1">
                  Lời Dặn Dò Tâm Huyết Của Bậc Trưởng Bối
                </span>
                <p className="text-sm font-serif text-[#f5ebd7] italic max-w-2xl mx-auto">
                  "{evaluation.royalAdvice}"
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1b0a11] border-2 border-[#d4af37] rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl">
            <div className="p-5 border-b border-[#d4af37]/30 flex items-center justify-between">
              <h3 className="text-base font-serif font-black text-[#ffe082] flex items-center gap-2">
                <History className="w-5 h-5 text-[#d4af37]" />
                Lịch Sử Các Bài Văn Đã Được Bậc Tiến Sĩ Thẩm Định
              </h3>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-[#eed8ae] hover:text-[#fff] text-lg font-bold px-2 py-1"
              >
                ✕
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3 flex-1">
              {savedEssays.length === 0 ? (
                <div className="text-center py-10 text-xs text-[#b89e7e]">
                  Chưa có bài văn nào được lưu lại trong lịch sử.
                </div>
              ) : (
                savedEssays.map((saved) => (
                  <div
                    key={saved.id}
                    className="bg-[#2a131b] border border-[#d4af37]/30 rounded-xl p-4 hover:border-[#d4af37] transition-all cursor-pointer"
                    onClick={() => {
                      setEvaluation(saved.evaluation);
                      setShowHistoryModal(false);
                      setTimeout(() => {
                        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
                      }, 200);
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-[#f5c768] uppercase">{saved.genre}</span>
                      <span className="text-xs font-mono text-[#d4af37] bg-[#1a050d] px-2 py-0.5 rounded">
                        Điểm: {saved.evaluation.overallScore.toFixed(1)}/10
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#f5ebd7] line-clamp-1 mb-1">{saved.prompt}</div>
                    <div className="text-xs text-[#b89e7e] line-clamp-2 italic mb-2">"{saved.content}"</div>
                    <div className="text-[10px] text-[#b89e7e] flex justify-between border-t border-[#d4af37]/15 pt-2">
                      <span>Ngày: {saved.date}</span>
                      <span className="text-[#f5c768]">Nhấp để xem lại toàn văn nhận xét →</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
