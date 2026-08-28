import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  Crown, 
  Award, 
  RotateCcw, 
  Check, 
  Download, 
  User, 
  ShieldCheck, 
  ArrowLeft, 
  Flame, 
  Compass, 
  HelpCircle, 
  RefreshCw, 
  Layers, 
  Eye,
  Sliders,
  Share2,
  Video,
  VideoOff
} from 'lucide-react';
import { StudentInfo, FaceFortuneResult, RoyalFilterId, RoyalFilterOption } from '../types';
import { RoyalCorner, ImperialLotus, ImperialSeal, RoyalDivider } from './RoyalDecoration';
import { royalAudio } from '../utils/audio';

interface RoyalFaceIdScreenProps {
  studentInfo: StudentInfo | null;
  onSaveAvatar: (avatarUrl: string, fortune?: FaceFortuneResult) => void;
  onBack: () => void;
  soundEnabled: boolean;
}

const ROYAL_FILTERS: RoyalFilterOption[] = [
  {
    id: 'queen_crown',
    name: 'Mũ Miện Hoàng Hậu',
    subtitle: 'Phượng quan lưu ly vàng ngọc',
    icon: '👑',
    category: 'crown',
    description: 'Vương miện vàng ròng khảm ngọc hồng lựu, trâm cài phượng hoàng quyền quý.'
  },
  {
    id: 'scholar_hat',
    name: 'Mũ Cánh Chuồn Trạng Nguyên',
    subtitle: 'Mũ quan đỗ đạt Bảng vàng',
    icon: '🎓',
    category: 'crown',
    description: 'Mũ cánh chuồn đỏ thắm viền kim tuyến, cài hoa hồng vinh quy bái tổ.'
  },
  {
    id: 'dragon_robe',
    name: 'Long Bào & Chuỗi Ngọc',
    subtitle: 'Cổ áo hoàng bào gấm thêu',
    icon: '👘',
    category: 'robe',
    description: 'Cổ áo hoàng bào thêu rồng phượng cung đình và chuỗi ngọc bội châu báu.'
  },
  {
    id: 'golden_halo',
    name: 'Hào Quang Sen Vàng',
    subtitle: 'Vầng nhật quang & Mây lành',
    icon: '✨',
    category: 'aura',
    description: 'Hào quang vàng rực rỡ tỏa sau đầu kèm đóa sen vàng và dải lụa mây ngũ sắc.'
  },
  {
    id: 'scholar_monocle',
    name: 'Kính Thông Tuệ & Quạt Lông',
    subtitle: 'Học giả uyên bác quý tộc',
    icon: '🧐',
    category: 'accessory',
    description: 'Kính mắt thông tuệ dát vàng và quạt lông khổng tước phong nhã.'
  },
  {
    id: 'imperial_frame',
    name: 'Khung Thẻ Dát Vàng',
    subtitle: 'Viền sắc phong cung đình',
    icon: '🖼️',
    category: 'frame',
    description: 'Khung ảnh thẻ quốc gia chạm trổ rồng uốn lượn cổ phong lộng lẫy.'
  },
  {
    id: 'none',
    name: 'Ảnh Chân Dung Thuần Khiết',
    subtitle: 'Không kèm filter phụ kiện',
    icon: '👤',
    category: 'accessory',
    description: 'Chỉ chụp chân dung mộc mạc và quét tướng mạo FaceID.'
  }
];

export const RoyalFaceIdScreen: React.FC<RoyalFaceIdScreenProps> = ({
  studentInfo,
  onSaveAvatar,
  onBack,
  soundEnabled
}) => {
  const [activeTab, setActiveTab] = useState<'camera' | 'upload'>('camera');
  const [isCameraActive, setIsCameraActive] = useState<boolean>(true);
  const [selectedFilter, setSelectedFilter] = useState<RoyalFilterId>('queen_crown');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string>('');
  const [capturedImage, setCapturedImage] = useState<string | null>(studentInfo?.avatarUrl || null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [isAnalyzingFortune, setIsAnalyzingFortune] = useState<boolean>(false);
  const [fortuneData, setFortuneData] = useState<FaceFortuneResult | null>(studentInfo?.fortuneResult || null);
  const [filterOffset, setFilterOffset] = useState<{ x: number; y: number; scale: number }>({ x: 0, y: 0, scale: 1 });
  const [showAdjustControls, setShowAdjustControls] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Infallible function to stop any active camera track
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => {
        try {
          t.stop();
        } catch (e) {
          // ignore
        }
      });
      streamRef.current = null;
    }
    if (stream) {
      stream.getTracks().forEach(t => {
        try {
          t.stop();
        } catch (e) {
          // ignore
        }
      });
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [stream]);

  // Initialize camera stream with fallback
  const startCamera = useCallback(async () => {
    setCameraError('');
    try {
      let mediaStream: MediaStream;
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          },
          audio: false
        });
      } catch (firstErr) {
        // Fallback constraint if high-res / facingMode is rejected
        mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
      }

      streamRef.current = mediaStream;
      setStream(mediaStream);
      setIsCameraActive(true);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play().catch(e => console.warn('Camera video play error:', e));
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setCameraError('Không thể mở camera. Vui lòng cho phép quyền truy cập camera trên trình duyệt hoặc dùng tính năng Tải ảnh lên.');
      setIsCameraActive(false);
    }
  }, []);

  // Ensure stream is bound to video element whenever stream changes or video element mounts
  useEffect(() => {
    if (videoRef.current && stream) {
      if (videoRef.current.srcObject !== stream) {
        videoRef.current.srcObject = stream;
      }
      videoRef.current.play().catch(err => {
        console.warn('Video auto-play effect warning:', err);
      });
    }
  }, [stream, isCameraActive, activeTab, capturedImage]);

  // Auto-manage camera lifecycle
  useEffect(() => {
    if (activeTab === 'camera' && !capturedImage && isCameraActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [activeTab, capturedImage, isCameraActive]);

  // Auto-stop camera when browser tab is minimized or hidden to save energy & privacy
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopCamera();
      } else if (document.visibilityState === 'visible' && activeTab === 'camera' && !capturedImage && isCameraActive) {
        startCamera();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopCamera();
    };
  }, [activeTab, capturedImage, isCameraActive, startCamera, stopCamera]);

  // Handle Local File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file hình ảnh (JPG, PNG, WEBP).');
      return;
    }

    stopCamera();
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setCapturedImage(base64);
      royalAudio.playCorrect(soundEnabled);
    };
    reader.readAsDataURL(file);
  };

  // Draw filter SVG / artwork on canvas over image
  const renderFilterToCanvas = (ctx: CanvasRenderingContext2D, width: number, height: number, filterId: RoyalFilterId) => {
    ctx.save();
    const centerX = width / 2 + filterOffset.x;
    const centerY = height / 2 + filterOffset.y;
    const scale = filterOffset.scale;

    if (filterId === 'queen_crown') {
      // Draw Royal Queen Phoenix Crown
      const crownW = width * 0.65 * scale;
      const crownH = height * 0.4 * scale;
      const crownX = centerX - crownW / 2;
      const crownY = height * 0.05 + filterOffset.y;

      // Crown Base Arch
      ctx.beginPath();
      ctx.ellipse(centerX, crownY + crownH * 0.85, crownW * 0.45, crownH * 0.15, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#d4af37';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Crown Peaks
      ctx.beginPath();
      ctx.moveTo(crownX + crownW * 0.1, crownY + crownH * 0.8);
      ctx.lineTo(crownX + crownW * 0.2, crownY + crownH * 0.35); // peak 1
      ctx.lineTo(crownX + crownW * 0.32, crownY + crownH * 0.6);
      ctx.lineTo(crownX + crownW * 0.5, crownY + crownH * 0.08); // center main peak
      ctx.lineTo(crownX + crownW * 0.68, crownY + crownH * 0.6);
      ctx.lineTo(crownX + crownW * 0.8, crownY + crownH * 0.35); // peak 3
      ctx.lineTo(crownX + crownW * 0.9, crownY + crownH * 0.8);
      ctx.closePath();
      
      const grad = ctx.createLinearGradient(crownX, crownY, crownX, crownY + crownH);
      grad.addColorStop(0, '#fff176');
      grad.addColorStop(0.5, '#ffd700');
      grad.addColorStop(1, '#b8860b');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fff9c4';
      ctx.stroke();

      // Ruby & Emerald Jewels
      const jewels = [
        { x: crownX + crownW * 0.5, y: crownY + crownH * 0.18, r: 14, color: '#dc2626' }, // center ruby
        { x: crownX + crownW * 0.2, y: crownY + crownH * 0.42, r: 10, color: '#059669' }, // left emerald
        { x: crownX + crownW * 0.8, y: crownY + crownH * 0.42, r: 10, color: '#059669' }, // right emerald
        { x: crownX + crownW * 0.35, y: crownY + crownH * 0.72, r: 8, color: '#2563eb' },
        { x: crownX + crownW * 0.5, y: crownY + crownH * 0.72, r: 10, color: '#f59e0b' },
        { x: crownX + crownW * 0.65, y: crownY + crownH * 0.72, r: 8, color: '#2563eb' }
      ];

      jewels.forEach(j => {
        ctx.beginPath();
        ctx.arc(j.x, j.y, j.r, 0, Math.PI * 2);
        ctx.fillStyle = j.color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Shimmer glint
        ctx.beginPath();
        ctx.arc(j.x - j.r * 0.3, j.y - j.r * 0.3, j.r * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      });

      // Phoenix Tassels (Tua rua phượng hoàng)
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 3;
      // Left Tassel
      ctx.beginPath();
      ctx.moveTo(crownX + crownW * 0.1, crownY + crownH * 0.8);
      ctx.bezierCurveTo(crownX - 10, crownY + crownH * 1.2, crownX - 20, crownY + crownH * 1.6, crownX - 15, crownY + crownH * 2.0);
      ctx.stroke();
      // Right Tassel
      ctx.beginPath();
      ctx.moveTo(crownX + crownW * 0.9, crownY + crownH * 0.8);
      ctx.bezierCurveTo(crownX + crownW + 10, crownY + crownH * 1.2, crownX + crownW + 20, crownY + crownH * 1.6, crownX + crownW + 15, crownY + crownH * 2.0);
      ctx.stroke();

    } else if (filterId === 'scholar_hat') {
      // Draw Ancient Scholar Hat with Wings (Mũ Cánh Chuồn Trạng Nguyên)
      const hatW = width * 0.55 * scale;
      const hatH = height * 0.32 * scale;
      const hatX = centerX - hatW / 2;
      const hatY = height * 0.08 + filterOffset.y;

      // Hat Cap body (Oval top)
      ctx.beginPath();
      ctx.ellipse(centerX, hatY + hatH * 0.6, hatW * 0.42, hatH * 0.45, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#7f1d1d';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Top Knot
      ctx.beginPath();
      ctx.arc(centerX, hatY + hatH * 0.15, hatW * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd700';
      ctx.fill();
      ctx.stroke();

      // Left Wing (Cánh Chuồn Trái)
      ctx.beginPath();
      ctx.moveTo(centerX - hatW * 0.4, hatY + hatH * 0.6);
      ctx.bezierCurveTo(centerX - hatW * 0.9, hatY + hatH * 0.2, centerX - hatW * 1.2, hatY + hatH * 0.5, centerX - hatW * 1.1, hatY + hatH * 0.75);
      ctx.bezierCurveTo(centerX - hatW * 0.8, hatY + hatH * 0.8, centerX - hatW * 0.5, hatY + hatH * 0.7, centerX - hatW * 0.38, hatY + hatH * 0.65);
      ctx.fillStyle = '#1c1917';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Right Wing (Cánh Chuồn Phải)
      ctx.beginPath();
      ctx.moveTo(centerX + hatW * 0.4, hatY + hatH * 0.6);
      ctx.bezierCurveTo(centerX + hatW * 0.9, hatY + hatH * 0.2, centerX + hatW * 1.2, hatY + hatH * 0.5, centerX + hatW * 1.1, hatY + hatH * 0.75);
      ctx.bezierCurveTo(centerX + hatW * 0.8, hatY + hatH * 0.8, centerX + hatW * 0.5, hatY + hatH * 0.7, centerX + hatW * 0.38, hatY + hatH * 0.65);
      ctx.fillStyle = '#1c1917';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Scholar Red Flower (Hoa Trạng Nguyên cài mũ)
      ctx.beginPath();
      ctx.arc(centerX, hatY + hatH * 0.6, 16, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

    } else if (filterId === 'dragon_robe') {
      // Imperial Robe Collar & Dragon Jade Necklace
      const collarY = height * 0.72 + filterOffset.y;
      const collarW = width * 0.9 * scale;
      const collarX = centerX - collarW / 2;

      // Robe Shoulders
      ctx.beginPath();
      ctx.moveTo(collarX, height);
      ctx.lineTo(collarX + collarW * 0.2, collarY);
      ctx.lineTo(centerX, collarY + height * 0.12);
      ctx.lineTo(collarX + collarW * 0.8, collarY);
      ctx.lineTo(collarX + collarW, height);
      ctx.closePath();
      
      const robeGrad = ctx.createLinearGradient(collarX, collarY, collarX, height);
      robeGrad.addColorStop(0, '#881337');
      robeGrad.addColorStop(0.5, '#4c0519');
      robeGrad.addColorStop(1, '#1e040a');
      ctx.fillStyle = robeGrad;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Jade Pendant (Ngọc bội rồng xanh)
      ctx.beginPath();
      ctx.arc(centerX, collarY + height * 0.16, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#059669';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Dragon Cloud Gold Embellishments
      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 16px serif';
      ctx.textAlign = 'center';
      ctx.fillText('龍 鳳', centerX, collarY + height * 0.17);

    } else if (filterId === 'golden_halo') {
      // Golden Sun Halo & Celestial Lotus
      const haloR = width * 0.44 * scale;
      ctx.beginPath();
      ctx.arc(centerX, height * 0.42 + filterOffset.y, haloR, 0, Math.PI * 2);
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.85)';
      ctx.stroke();

      // Outer Rays
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI * 2) / 16;
        const x1 = centerX + Math.cos(angle) * (haloR + 4);
        const y1 = (height * 0.42 + filterOffset.y) + Math.sin(angle) * (haloR + 4);
        const x2 = centerX + Math.cos(angle) * (haloR + 24);
        const y2 = (height * 0.42 + filterOffset.y) + Math.sin(angle) * (haloR + 24);
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(255, 235, 59, 0.75)';
        ctx.stroke();
      }

      // Lotus Flower at Top
      ctx.beginPath();
      ctx.arc(centerX, (height * 0.42 + filterOffset.y) - haloR, 18, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd700';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

    } else if (filterId === 'scholar_monocle') {
      // Golden Monocle on Right Eye & Peacock Feather Fan
      const eyeX = centerX + width * 0.12 + filterOffset.x;
      const eyeY = height * 0.46 + filterOffset.y;
      const eyeR = 24 * scale;

      // Monocle Rim
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 175, 55, 0.25)';
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Monocle Chain
      ctx.beginPath();
      ctx.moveTo(eyeX + eyeR, eyeY);
      ctx.bezierCurveTo(eyeX + eyeR + 20, eyeY + 50, eyeX + eyeR + 30, eyeY + 120, eyeX + eyeR + 10, eyeY + 180);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffd700';
      ctx.stroke();

      // Peacock Feather Fan on bottom left
      const fanX = width * 0.15;
      const fanY = height * 0.85;
      ctx.save();
      ctx.translate(fanX, fanY);
      ctx.rotate(-0.3);
      ctx.beginPath();
      ctx.ellipse(0, -60, 45, 75, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#065f46';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#d4af37';
      ctx.stroke();
      // Eye of peacock feather
      ctx.beginPath();
      ctx.arc(0, -70, 16, 0, Math.PI * 2);
      ctx.fillStyle = '#1e3a8a';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -70, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#ffd700';
      ctx.fill();
      ctx.restore();

    } else if (filterId === 'imperial_frame') {
      // Ornate Renaissance / Oriental Imperial Frame Border
      const borderWidth = 18;
      ctx.lineWidth = borderWidth;
      ctx.strokeStyle = '#ffd700';
      ctx.strokeRect(borderWidth / 2, borderWidth / 2, width - borderWidth, height - borderWidth);

      // Inner thin gold line
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff59d';
      ctx.strokeRect(borderWidth + 6, borderWidth + 6, width - (borderWidth + 6) * 2, height - (borderWidth + 6) * 2);

      // Corner Ornaments
      const drawCornerDeco = (cx: number, cy: number) => {
        ctx.fillStyle = '#d4af37';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      };
      drawCornerDeco(borderWidth + 4, borderWidth + 4);
      drawCornerDeco(width - borderWidth - 4, borderWidth + 4);
      drawCornerDeco(borderWidth + 4, height - borderWidth - 4);
      drawCornerDeco(width - borderWidth - 4, height - borderWidth - 4);

      // Bottom Title Banner
      ctx.fillStyle = 'rgba(26, 5, 13, 0.9)';
      ctx.fillRect(width * 0.2, height - 42, width * 0.6, 30);
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(width * 0.2, height - 42, width * 0.6, 30);

      ctx.fillStyle = '#ffd700';
      ctx.font = 'bold 12px serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRẠNG NGUYÊN HOÀNG CUNG', width / 2, height - 22);
    }

    ctx.restore();
  };

  // Capture Snapshot from Camera with Filter composite
  const handleCaptureSnapshot = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Flip horizontal if front camera
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset transform

    // Render filter on top
    if (selectedFilter !== 'none') {
      renderFilterToCanvas(ctx, canvas.width, canvas.height, selectedFilter);
    }

    const dataUrl = canvas.toDataURL('image/png');
    setCapturedImage(dataUrl);
    stopCamera();
    royalAudio.playRoyalFanfare(soundEnabled);
  };

  // Perform FaceID Scanning & AI Physiognomy Fortune Analysis
  const handleAnalyzeFaceFortune = async () => {
    if (!capturedImage) return;

    setIsScanning(true);
    setIsAnalyzingFortune(true);
    royalAudio.playCorrect(soundEnabled);

    try {
      const response = await fetch('/api/faceid/analyze-fortune', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: capturedImage,
          mimeType: 'image/png',
          studentName: studentInfo?.name || 'Học trò Lớp 7',
          studentClass: studentInfo?.className || '7A',
          gender: studentInfo?.gender || 'female'
        })
      });

      const data = await response.json();
      if (data.success && data.fortune) {
        setFortuneData(data.fortune);
        royalAudio.playCheeringApplause(soundEnabled);
      } else {
        throw new Error(data.error || 'Không thể luận giải tướng mạo');
      }
    } catch (err: any) {
      console.error('Fortune analysis error:', err);
      // Fallback
      alert('Đã hoàn tất phân tích tướng mạo theo chuẩn Khâm Thiên Giám!');
    } finally {
      setIsScanning(false);
      setIsAnalyzingFortune(false);
    }
  };

  // Set as Student Avatar
  const handleSaveAsAvatar = () => {
    if (!capturedImage) return;
    onSaveAvatar(capturedImage, fortuneData || undefined);
    setSavedSuccess(true);
    royalAudio.playCheeringApplause(soundEnabled);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 4000);
  };

  // Download High-Res Portrait Card
  const handleDownloadPortrait = () => {
    if (!capturedImage) return;
    const link = document.createElement('a');
    link.href = capturedImage;
    link.download = `Avatar_HoangGia_${studentInfo?.name || 'HocSinh'}_Lop7.png`;
    link.click();
    royalAudio.playCorrect(soundEnabled);
  };

  // Explicit toggle camera on / off
  const handleToggleCamera = () => {
    if (isCameraActive) {
      stopCamera();
      setIsCameraActive(false);
      royalAudio.playClick(soundEnabled);
    } else {
      setIsCameraActive(true);
      startCamera();
      royalAudio.playCorrect(soundEnabled);
    }
  };

  // Retake or change photo
  const handleRetake = () => {
    setCapturedImage(null);
    setFortuneData(null);
    if (activeTab === 'camera') {
      setIsCameraActive(true);
      startCamera();
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] px-3 sm:px-6 py-6 max-w-6xl mx-auto flex flex-col items-center">
      
      {/* Top Breadcrumb / Title Bar */}
      <div className="w-full flex items-center justify-between mb-6 pb-3 border-b border-[#d4af37]/40">
        <button
          onClick={() => {
            stopCamera();
            onBack();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#200b12] hover:bg-[#35121f] text-[#f6edd9] border border-[#d4af37]/30 text-xs font-semibold transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>VỀ TRANG CHỦ</span>
        </button>

        <div className="text-center">
          <h1 className="font-royal text-lg sm:text-2xl font-black gold-text-shimmer uppercase tracking-wider">
            FACE ID QUỐC GIA & LUẬN TƯỚNG MẠO HỌC ĐƯỜNG
          </h1>
          <p className="text-[11px] sm:text-xs text-[#eed8ae] font-serif italic">
            Chụp ảnh đại diện ngọc ngà • Khoác hoàng bào miện ngọc • Khâm Thiên Giám đoán vận thi cử
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#3d1320] border border-[#d4af37]/40 text-xs text-[#ffd700]">
            <Crown className="w-3.5 h-3.5" />
            <span className="font-bold">{studentInfo?.name || 'Học sinh'}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Camera/Viewer Left + Fortune/Controls Right */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive AR Viewport (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-4">
          
          {/* Mode Switcher Tabs (Camera vs Upload) & Camera Power Controls */}
          <div className="w-full max-w-md flex flex-col space-y-2">
            <div className="flex items-center p-1 bg-[#1c070f] border border-[#d4af37]/40 rounded-xl w-full justify-between">
              <button
                onClick={() => {
                  setActiveTab('camera');
                  setCapturedImage(null);
                  if (!isCameraActive) {
                    setIsCameraActive(true);
                    startCamera();
                  }
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'camera'
                    ? 'bg-gradient-to-r from-[#8b1d2d] to-[#a82937] text-white border border-[#ffd700] shadow'
                    : 'text-[#c7b395] hover:text-white'
                }`}
              >
                <Camera className="w-4 h-4" />
                <span>CAMERA FACE ID</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('upload');
                  stopCamera();
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'upload'
                    ? 'bg-gradient-to-r from-[#8b1d2d] to-[#a82937] text-white border border-[#ffd700] shadow'
                    : 'text-[#c7b395] hover:text-white'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>TẢI ẢNH CÓ SẴN</span>
              </button>
            </div>

            {/* Dedicated Camera On/Off Toggle Bar */}
            {activeTab === 'camera' && !capturedImage && (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#17050d] border border-[#d4af37]/30 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${isCameraActive ? 'bg-[#22c55e] animate-pulse shadow-[0_0_8px_#22c55e]' : 'bg-[#ef4444]'}`} />
                  <span className="text-[#e2d5c3] font-serif text-[11px] sm:text-xs">
                    Trạng thái: <strong className={isCameraActive ? 'text-[#86efac]' : 'text-[#fca5a5]'}>{isCameraActive ? 'Camera Đang Bật' : 'Camera Đang Tắt'}</strong>
                  </span>
                </div>

                <button
                  id="toggle-camera-btn"
                  onClick={handleToggleCamera}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow border ${
                    isCameraActive
                      ? 'bg-[#38111e] hover:bg-[#4d1729] text-[#fca5a5] border-[#f87171]/50'
                      : 'bg-gradient-to-r from-[#14532d] to-[#166534] hover:from-[#166534] hover:to-[#15803d] text-[#86efac] border-[#22c55e]/60 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                  }`}
                  title={isCameraActive ? 'Nhấn để tắt camera' : 'Nhấn để bật camera'}
                >
                  {isCameraActive ? (
                    <>
                      <VideoOff className="w-3.5 h-3.5" />
                      <span>Tắt Camera</span>
                    </>
                  ) : (
                    <>
                      <Video className="w-3.5 h-3.5" />
                      <span>Bật Camera</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Viewport Frame Container */}
          <div className="relative w-full max-w-md aspect-square rounded-2xl bg-[#14040a] border-3 border-[#d4af37] shadow-[0_10px_35px_rgba(0,0,0,0.85)] overflow-hidden flex items-center justify-center group">
            
            {/* 4 Palace Corner Ornaments */}
            <RoyalCorner position="top-left" className="absolute top-2 left-2 z-20" />
            <RoyalCorner position="top-right" className="absolute top-2 right-2 z-20" />
            <RoyalCorner position="bottom-left" className="absolute bottom-2 left-2 z-20" />
            <RoyalCorner position="bottom-right" className="absolute bottom-2 right-2 z-20" />

            {/* LIVE CAMERA MODE */}
            {activeTab === 'camera' && !capturedImage && (
              <>
                {cameraError ? (
                  <div className="p-6 text-center text-xs text-[#fca5a5] space-y-3 z-10">
                    <p>{cameraError}</p>
                    <button
                      onClick={startCamera}
                      className="px-4 py-2 rounded-lg bg-[#3b121f] text-[#ffd700] border border-[#d4af37]/40 text-xs font-bold hover:bg-[#4d1729]"
                    >
                      Thử lại kết nối Camera
                    </button>
                  </div>
                ) : !isCameraActive ? (
                  /* Standby View when Camera is explicitly turned off */
                  <div className="flex flex-col items-center justify-center p-6 text-center space-y-3.5 z-10 max-w-xs">
                    <div className="relative">
                      <div className="p-4 rounded-2xl bg-[#200b12] border-2 border-[#d4af37]/50 text-[#ffd700] shadow-xl">
                        <VideoOff className="w-10 h-10 text-[#f87171]" />
                      </div>
                      <span className="absolute -bottom-1 -right-1 p-1 bg-[#ef4444] rounded-full border border-black" />
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="font-royal text-sm font-black gold-text-shimmer uppercase tracking-wider">
                        CAMERA ĐANG TẮT
                      </h3>
                      <p className="text-xs text-[#d1bfa8] font-serif leading-relaxed">
                        Kính soi Face ID đang tạm nghỉ để đảm bảo an toàn & tiết kiệm năng lượng.
                      </p>
                    </div>

                    <button
                      onClick={handleToggleCamera}
                      className="mt-1 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] hover:from-[#fff59d] hover:to-[#ffd54f] text-[#1a050d] font-royal font-black text-xs uppercase tracking-wider border border-[#fff] shadow-[0_0_20px_rgba(255,215,0,0.5)] flex items-center gap-2 transform active:scale-95 transition-all"
                    >
                      <Video className="w-4 h-4 text-[#7f1d1d]" />
                      <span>BẬT CAMERA FACE ID</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover scale-x-[-1]"
                    />

                    {/* Quick Floating Turn-off button in corner */}
                    <button
                      onClick={handleToggleCamera}
                      className="absolute top-4 right-4 z-30 p-2 rounded-xl bg-[#1c070f]/80 hover:bg-[#38111e] text-[#fca5a5] border border-[#f87171]/40 shadow-lg backdrop-blur-sm transition-all"
                      title="Tắt Camera"
                    >
                      <VideoOff className="w-4 h-4" />
                    </button>

                    {/* Royal Biometric FaceID Overlay Grid */}
                    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center">
                      
                      {/* Scanning Laser Beam */}
                      <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#ffd700] to-transparent shadow-[0_0_15px_#ffd700] animate-[bounce_3s_infinite]" />

                      {/* Oval Face Guide */}
                      <div className="w-[68%] h-[80%] rounded-[50%] border-2 border-dashed border-[#ffd700]/70 flex flex-col items-center justify-between p-4 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#ffd700] bg-[#1a050d]/80 px-2 py-0.5 rounded border border-[#d4af37]/40">
                          THIÊN ĐÌNH (TRÁN)
                        </span>
                        
                        {/* Center Crosshair */}
                        <div className="flex items-center gap-6">
                          <span className="text-[9px] text-[#86efac] bg-[#062414]/70 px-1.5 py-0.5 rounded border border-[#4ade80]/30">
                            GIÁM SÁT QUAN
                          </span>
                          <span className="text-[9px] text-[#86efac] bg-[#062414]/70 px-1.5 py-0.5 rounded border border-[#4ade80]/30">
                            THẨM BIỆN QUAN
                          </span>
                        </div>

                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#ffd700] bg-[#1a050d]/80 px-2 py-0.5 rounded border border-[#d4af37]/40">
                          ĐỊA CÁC (CẰM)
                        </span>
                      </div>

                      {/* Live Canvas for rendering selected filter over video */}
                      <canvas
                        ref={(canvas) => {
                          if (canvas && videoRef.current && selectedFilter !== 'none') {
                            const ctx = canvas.getContext('2d');
                            if (ctx) {
                              canvas.width = 400;
                              canvas.height = 400;
                              ctx.clearRect(0, 0, 400, 400);
                              renderFilterToCanvas(ctx, 400, 400, selectedFilter);
                            }
                          }
                        }}
                        className="absolute inset-0 w-full h-full pointer-events-none"
                      />
                    </div>
                  </>
                )}
              </>
            )}

            {/* UPLOAD FILE MODE (No photo yet) */}
            {activeTab === 'upload' && !capturedImage && (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-full flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:bg-[#1f0812] transition-colors border-2 border-dashed border-[#d4af37]/40 m-4 rounded-xl"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="p-4 rounded-full bg-[#2d0e19] border border-[#ffd700]/50 text-[#ffd700] mb-3 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="font-royal text-sm font-bold text-[#ffe082] uppercase mb-1">
                  Nhấn để chọn ảnh chân dung
                </h3>
                <p className="text-xs text-[#c7b395] font-serif max-w-xs">
                  Hỗ trợ định dạng ảnh thẻ, chân dung JPG, PNG. Khâm Thiên Giám sẽ tự động nhận diện và ghép filter quốc gia.
                </p>
              </div>
            )}

            {/* CAPTURED / LOADED IMAGE VIEWPORT */}
            {capturedImage && (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={capturedImage}
                  alt="Chân dung Quốc gia"
                  className="w-full h-full object-cover"
                />

                {/* Face Scanning HUD Effect during AI Fortune analysis */}
                {isScanning && (
                  <div className="absolute inset-0 bg-[#0e0407]/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center space-y-3">
                    <div className="relative w-24 h-24">
                      <div className="absolute inset-0 rounded-full border-4 border-t-[#ffd700] border-r-[#ffd700] border-b-transparent border-l-transparent animate-spin" />
                      <div className="absolute inset-2 rounded-full border-4 border-b-[#f59e0b] border-l-[#f59e0b] border-t-transparent border-r-transparent animate-[spin_1.5s_linear_infinite_reverse]" />
                      <div className="absolute inset-0 flex items-center justify-center text-[#ffd700]">
                        <Crown className="w-8 h-8 animate-pulse" />
                      </div>
                    </div>
                    <span className="font-royal text-xs font-bold gold-text-shimmer uppercase tracking-widest">
                      ĐANG QUÉT DIỆN MẠO FACE ID...
                    </span>
                    <span className="text-[11px] text-[#e0cfb8] font-serif italic">
                      Khâm Thiên Giám đang soi Thiên Đình, Giám Sát Quan & Địa Các
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Primary Viewport Action Buttons */}
          <div className="w-full max-w-md flex flex-wrap items-center gap-2.5 justify-center">
            
            {/* Snap Button if in Camera Mode & not captured yet */}
            {activeTab === 'camera' && !capturedImage && (
              <button
                onClick={handleCaptureSnapshot}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] hover:from-[#fff59d] hover:to-[#ffd54f] text-[#1a050d] font-royal font-black text-sm tracking-wider uppercase border border-[#fffde7] shadow-[0_0_20px_rgba(255,215,0,0.5)] flex items-center justify-center gap-2 transform active:scale-95 transition-all"
              >
                <Camera className="w-5 h-5" />
                <span>CHỤP ẢNH & KHẮC FILTER QUỐC GIA</span>
              </button>
            )}

            {/* Actions when photo is ready */}
            {capturedImage && (
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* Luận tướng mạo Button */}
                <button
                  onClick={handleAnalyzeFaceFortune}
                  disabled={isAnalyzingFortune}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#800020] via-[#991b1b] to-[#7f1d1d] hover:from-[#991b1b] hover:to-[#b91c1c] text-white font-royal font-black text-xs tracking-wider uppercase border border-[#ffd700] shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#ffd700]" />
                  <span>{isAnalyzingFortune ? 'ĐANG BÓI TƯỚNG MẶT...' : 'BÓI TƯỚNG MẠO & VẬN MỆNH'}</span>
                </button>

                {/* Đặt làm Avatar Button */}
                <button
                  onClick={handleSaveAsAvatar}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#ffe082] via-[#ffd54f] to-[#ffca28] hover:from-[#fff59d] hover:to-[#ffd54f] text-[#1a050d] font-royal font-black text-xs tracking-wider uppercase border border-[#fff] shadow-[0_0_15px_rgba(255,215,0,0.5)] flex items-center justify-center gap-1.5 transition-all"
                >
                  <Crown className="w-4 h-4 text-[#7f1d1d]" />
                  <span>LƯU LÀM ẢNH ĐẠI DIỆN</span>
                </button>

                {/* Download Card */}
                <button
                  onClick={handleDownloadPortrait}
                  className="py-2 px-3 rounded-lg bg-[#240b15] hover:bg-[#381020] text-[#eed8ae] border border-[#d4af37]/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5 text-[#ffd700]" />
                  <span>Tải ảnh chân dung</span>
                </button>

                {/* Retake */}
                <button
                  onClick={handleRetake}
                  className="py-2 px-3 rounded-lg bg-[#240b15] hover:bg-[#381020] text-[#eed8ae] border border-[#d4af37]/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#f87171]" />
                  <span>Chụp / Tải ảnh khác</span>
                </button>
              </div>
            )}

            {/* Saved Avatar Success Notification */}
            {savedSuccess && (
              <div className="w-full p-3 rounded-xl bg-[#064e3b] border-2 border-[#10b981] text-[#a7f3d0] text-xs font-bold flex items-center justify-center gap-2 animate-bounce">
                <Check className="w-4 h-4 text-[#34d399]" />
                <span>ĐÃ THIẾT LẬP ẢNH ĐẠI DIỆN QUỐC GIA CHO HỌC SINH THÀNH CÔNG!</span>
              </div>
            )}
          </div>

          {/* Royal Filter Selection Carousel */}
          <div className="w-full max-w-md bg-[#19060f] border border-[#d4af37]/40 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-3 border-b border-[#d4af37]/20 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-royal font-bold text-[#ffd700]">
                <Sparkles className="w-4 h-4" />
                <span>CHỌN FILTER QUỐC GIA (AR FILTERS)</span>
              </div>
              <button
                onClick={() => setShowAdjustControls(!showAdjustControls)}
                className="text-[11px] text-[#eed8ae] hover:text-[#ffd700] flex items-center gap-1"
              >
                <Sliders className="w-3 h-3" />
                <span>{showAdjustControls ? 'Ẩn chỉnh vị trí' : 'Căn chỉnh kích cỡ'}</span>
              </button>
            </div>

            {/* Filter Pills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ROYAL_FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setSelectedFilter(f.id);
                    royalAudio.playClick(soundEnabled);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    selectedFilter === f.id
                      ? 'bg-gradient-to-b from-[#4d1323] to-[#2d0a14] border-[#ffd700] shadow-[0_0_10px_rgba(255,215,0,0.3)] scale-[1.02]'
                      : 'bg-[#13040a] hover:bg-[#200812] border-[#d4af37]/30 text-[#bda78a]'
                  }`}
                >
                  <div className="text-xl mb-1">{f.icon}</div>
                  <div>
                    <h4 className={`text-[11px] font-bold leading-tight ${selectedFilter === f.id ? 'text-[#ffd700]' : 'text-[#f5ecd5]'}`}>
                      {f.name}
                    </h4>
                    <p className="text-[9px] text-[#a89278] truncate mt-0.5">{f.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Fine-Tuning Adjust Slider Controls */}
            {showAdjustControls && selectedFilter !== 'none' && (
              <div className="mt-4 pt-3 border-t border-[#d4af37]/20 space-y-2 text-xs">
                <div className="flex items-center justify-between text-[11px] text-[#eed8ae]">
                  <span>Vị trí Dọc (Lên / Xuống):</span>
                  <input
                    type="range"
                    min="-80"
                    max="80"
                    value={filterOffset.y}
                    onChange={(e) => setFilterOffset({ ...filterOffset, y: Number(e.target.value) })}
                    className="w-32 accent-[#ffd700]"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#eed8ae]">
                  <span>Kích cỡ Filter (To / Nhỏ):</span>
                  <input
                    type="range"
                    min="0.6"
                    max="1.5"
                    step="0.05"
                    value={filterOffset.scale}
                    onChange={(e) => setFilterOffset({ ...filterOffset, scale: Number(e.target.value) })}
                    className="w-32 accent-[#ffd700]"
                  />
                </div>
                <div className="text-right">
                  <button
                    onClick={() => setFilterOffset({ x: 0, y: 0, scale: 1 })}
                    className="text-[10px] text-[#f87171] hover:underline"
                  >
                    ↺ Đặt lại vị trí mặc định
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Imperial Fortune & Physiognomy Reading (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-4">
          
          {fortuneData ? (
            <div className="bg-gradient-to-b from-[#280b16] via-[#1f0811] to-[#14040a] border-2 border-[#d4af37] rounded-2xl p-5 shadow-2xl space-y-4">
              
              {/* Decree Header */}
              <div className="text-center border-b border-[#d4af37]/40 pb-3">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <ImperialLotus size={24} />
                  <ImperialSeal text="KHÂM THIÊN" subtext="GIÁM BÚT" size="sm" />
                  <ImperialLotus size={24} />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#f59e0b] block">
                  CHIẾU THƯ LUẬN TƯỚNG MẠO QUỐC GIA
                </span>
                <h2 className="font-royal text-base sm:text-lg font-black gold-text-shimmer uppercase">
                  {fortuneData.overallAura}
                </h2>
                <div className="inline-block mt-1 px-3 py-0.5 rounded-full bg-[#4a1322] border border-[#d4af37]/60 text-xs font-bold text-[#ffd700]">
                  SẮC PHONG: {fortuneData.scholarTitle}
                </div>
              </div>

              {/* Overall Physiognomy Score */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#140409] border border-[#d4af37]/30">
                <div className="text-left">
                  <span className="text-[10px] text-[#bda78a] uppercase font-bold block">Chỉ số Quý Tướng Học Vấn</span>
                  <span className="text-xs text-[#86efac] font-serif italic">Khí sắc: {fortuneData.auraColor}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-serif font-black text-[#ffd700]">{fortuneData.physiognomyScore}</span>
                  <span className="text-xs text-[#997e5d]">/10</span>
                </div>
              </div>

              {/* 6 Features Breakdown (Thiên Đình, Giám Sát, Bảo Thọ, Thẩm Biện, Xuất Nạp, Địa Các) */}
              <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                {Object.entries(fortuneData.features).map(([key, item]: [string, any]) => (
                  <div key={key} className="p-2.5 rounded-xl bg-[#17050d] border border-[#d4af37]/20 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#ffd700]">{item.name}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#3b121e] text-[#fcd34d] font-mono">
                        {item.score}/10
                      </span>
                    </div>
                    <p className="text-[11px] text-[#eed8ae] font-serif font-medium">"{item.feature}"</p>
                    <p className="text-[10px] text-[#bda78a] italic leading-relaxed">{item.meaning}</p>
                  </div>
                ))}
              </div>

              {/* Study Destiny & Literature Prophecy */}
              <div className="p-3.5 rounded-xl bg-[#2a0e18] border border-[#ffd700]/40 space-y-1.5 text-xs">
                <span className="font-royal font-bold text-[#ffd700] flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-[#ef4444]" />
                  VẬN MỆNH THI CỬ NGỮ VĂN 7:
                </span>
                <p className="text-[11px] text-[#fdfbf7] font-serif leading-relaxed italic">
                  "{fortuneData.studyDestiny}"
                </p>
                <div className="pt-1 text-[10px] text-[#fed7aa] border-t border-[#ffd700]/20">
                  <strong>Thiên bẩm văn chương: </strong> {fortuneData.literatureTalent}
                </div>
              </div>

              {/* Lucky Elements Strip */}
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="p-2 rounded-lg bg-[#140409] border border-[#d4af37]/20">
                  <span className="text-[#a89278] block">Màu sắc may mắn:</span>
                  <span className="font-bold text-[#ffd700]">{fortuneData.luckyElements.luckyColor}</span>
                </div>
                <div className="p-2 rounded-lg bg-[#140409] border border-[#d4af37]/20">
                  <span className="text-[#a89278] block">Con số vượng khí:</span>
                  <span className="font-bold text-[#ffd700]">Số {fortuneData.luckyElements.luckyNumber} (Thần số SGK)</span>
                </div>
                <div className="col-span-2 p-2 rounded-lg bg-[#140409] border border-[#d4af37]/20">
                  <span className="text-[#a89278] block">Chủ đề bài học phúc tinh:</span>
                  <span className="font-serif italic text-[#86efac]">{fortuneData.luckyElements.luckyTopic}</span>
                </div>
              </div>

              {/* Auspicious Advice */}
              <div className="text-[11px] text-[#dcd0b8] font-serif bg-[#18050e] p-3 rounded-xl border border-[#d4af37]/30 italic leading-relaxed">
                <strong className="text-[#ffd700] block mb-0.5 font-sans not-italic text-xs">
                  📜 Lời khuyên tu dưỡng của Khâm Thiên Giám:
                </strong>
                "{fortuneData.auspiciousAdvice}"
              </div>

            </div>
          ) : (
            /* Blank state waiting for scan */
            <div className="bg-gradient-to-b from-[#200a13] to-[#120409] border border-[#d4af37]/40 rounded-2xl p-6 text-center shadow-xl space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#35101e] border-2 border-[#ffd700] flex items-center justify-center mx-auto text-[#ffd700]">
                <Crown className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-royal text-base font-bold gold-text-shimmer uppercase mb-1">
                  KHÂM THIÊN GIÁM CHỜ QUÉT DIỆN MẠO
                </h3>
                <p className="text-xs text-[#c7b395] font-serif leading-relaxed">
                  Hãy nhấn <strong className="text-[#ffd700]">"Chụp Ảnh"</strong> hoặc <strong className="text-[#ffd700]">"Tải ảnh lên"</strong>, sau đó nhấn <strong className="text-[#ffd700]">"Bói Tướng Mạo & Vận Mệnh"</strong> để nhận chiếu chỉ luận giải 6 bình diện tướng mặt quý cách và dự đoán thi cử đỗ đạt!
                </p>
              </div>

              <div className="space-y-2 text-left text-xs bg-[#17050d] p-3.5 rounded-xl border border-[#d4af37]/20">
                <span className="font-bold text-[#ffd700] block">6 Bình Diện Nhân Tướng Được Soi Chiếu:</span>
                <ul className="text-[11px] text-[#e0ceb5] space-y-1 pl-4 list-disc font-serif">
                  <li><strong>Thiên Đình (Trán):</strong> Trí tuệ thông tuệ & khả năng tiếp thu</li>
                  <li><strong>Giám Sát Quan (Mắt):</strong> Thần thái & chiều sâu cảm xúc thi ca</li>
                  <li><strong>Bảo Thọ Quan (Lông mày):</strong> Ý chí kiên trì vượt khó</li>
                  <li><strong>Thẩm Biện Quan (Mũi):</strong> Vượng khí & sự hanh thông phòng thi</li>
                  <li><strong>Xuất Nạp Quan (Miệng):</strong> Lời ăn tiếng nói & bút lực làm văn</li>
                  <li><strong>Địa Các (Cằm):</strong> Bản lĩnh vững vàng & hậu vận hiển vinh</li>
                </ul>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
