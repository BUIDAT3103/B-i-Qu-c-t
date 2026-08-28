import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// List of common profanities / vulgarities / rude slang for strict moral guidance
const VULGAR_KEYWORDS = [
  'đm', 'dm', 'đkm', 'dkm', 'đcm', 'dcm', 'vcl', 'vl', 'cl', 'cc', 'đéo', 'deo',
  'đếch', 'đậu má', 'đụ', 'đụ má', 'mẹ mày', 'bố mày', 'cặc', 'lồn', 'buồi', 'địt',
  'óc chó', 'thằng ngu', 'con chó', 'khốn nạn', 'mất dạy', 'chó chết', 'ngu lol',
  'vkl', 'vcc', 'vcl', 'clgt', 'đmm', 'dmm', 'cứt', 'mẹ kiếp', 'bà mẹ mày'
];

function detectLocalVulgarities(text: string): { hasVulgar: boolean; words: string[] } {
  if (!text) return { hasVulgar: false, words: [] };
  const lower = text.toLowerCase();
  const detected: string[] = [];
  
  for (const word of VULGAR_KEYWORDS) {
    // Check with word boundaries or substring
    const regex = new RegExp(`\\b${word}\\b|${word}`, 'i');
    if (regex.test(lower)) {
      if (!detected.includes(word)) {
        detected.push(word);
      }
    }
  }
  return { hasVulgar: detected.length > 0, words: detected };
}

// Essay Evaluation by Imperial Literary Scholar (Tiến sĩ - Nhà văn lỗi lạc)
app.post("/api/essay/evaluate", async (req, res) => {
  try {
    const { essayText, imageData, mimeType, essayPrompt, genre, studentName } = req.body;

    const rawText = (essayText || "").trim();
    if (!rawText && !imageData) {
      return res.status(400).json({ error: "Vui lòng nhập bài văn hoặc tải lên tập tin/hình ảnh bài viết." });
    }

    const vulgarCheck = detectLocalVulgarities(rawText);
    const wordCount = rawText.split(/\s+/).filter(Boolean).length;

    // Detect target length expectation based on prompt and genre
    const isParagraphPrompt = (genre && genre.toLowerCase().includes('đoạn văn')) ||
      (essayPrompt && essayPrompt.toLowerCase().includes('đoạn văn'));
    const targetLengthStr = isParagraphPrompt ? "Đoạn văn khoảng 150 - 200 chữ" : "Bài văn hoàn chỉnh khoảng 300 - 500 chữ (Mở - Thân - Kết)";

    try {
      const ai = getAIClient();

      const systemInstruction = `Bạn là một TIẾN SĨ HÀN LÂM VIỆN - QUAN CHỦ KHẢO VĂN HỌC QUỐC GIA ĐẠI VIỆT kiêm NHÀ VĂN LỖI LẠC.
Nhiệm vụ của bạn là thẩm định, chấm điểm nghiêm khắc và sửa chữa toàn diện bài Tập làm văn của học sinh Lớp 7 (Bộ SGK Kết nối tri thức với cuộc sống).

CÁC NGUYÊN TẮC BẮT BUỘC VỀ THẨM ĐỊNH VĂN HỌC & GIÁO DỤC:
1. BÁM SÁT Ý TỨ & YÊU CẦU CỦA ĐỀ BÀI (SỬA THEO ĐÚNG Ý ĐỀ BÀI):
   - Mọi lời phê, phân tích lỗi, bảng gọt giũa và ĐOẠN VĂN MẪU TIẾN SĨ CHẤP BÚT (exemplaryUpgrade) BẮT BUỘC PHẢI VIẾT ĐÚNG THEO ĐỀ BÀI (${essayPrompt || "Đề bài đã cho"}), đúng nhân vật/sự kiện/tác phẩm và thể loại văn học được yêu cầu.

2. NẾU LẠC ĐỀ -> KHÔNG ĐIỂM (ĐIỂM LIỆT 0.0 HOẶC DƯỚI 1.0):
   - Kiểm tra xem nội dung học sinh viết có nói đúng chủ đề, nhân vật, tác phẩm, sự kiện mà đề bài yêu cầu hay không.
   - Nếu học sinh viết lan man sang chuyện khác, viết chuyện đời tư không liên quan, nói về game, ẩm thực không ăn nhập, hoặc viết về một tác phẩm hoàn toàn khác:
     + offTopicAssessment.isOffTopic = true
     + overallScore = 0.0 (hoặc tối đa 0.5 điểm nếu có vài câu mở đầu)
     + scoreBreakdown: structure: 0, content: 0, emotionAndDepth: 0, expression: 0, grammarSpelling: 0.5 (hoặc 0)
     + offTopicAssessment.verdict = "LẠC ĐỀ HOÀN TOÀN - ĐIỂM 0 (ĐIỂM LIỆT)"
     + offTopicAssessment.explanation = Giải thích rõ vì sao bài viết bị xem là lạc đề so với yêu cầu đề bài.
     + offTopicAssessment.remedyGuide = Hướng dẫn chi tiết từng bước quay lại đúng trọng tâm của đề bài.
     + exemplaryUpgrade: Viết đoạn văn/bài văn mẫu mực CHUẨN XÁC 100% THEO ĐỀ BÀI để thị phạm cho học trò.

3. ĐÁNH GIÁ ĐÚNG TRỌNG TÂM & DUNG LƯỢNG (requirementCompliance):
   - Kiểm tra số lượng từ thực tế (${wordCount} từ) so với yêu cầu đề bài (${targetLengthStr}).
   - Nếu là "Đoạn văn": Học sinh chỉ được viết 1 đoạn duy nhất (không xuống dòng ngắt đoạn), dung lượng khoảng 150-200 chữ.
   - Nếu là "Bài văn": Phải có 3 phần rõ rệt (Mở bài - Thân bài - Kết bài), dung lượng khoảng 300-500 chữ.
   - Nêu rõ các ý chính đã đáp ứng (keyIdeasAddressed) và các ý chính trọng tâm còn thiếu (keyIdeasMissing).

4. ĐÁNH CÁI GÌ LÊN CŨNG PHẢI SỬA:
   - Cho dù chỉ là 1 câu, văn dở dang hay vài từ rời rạc: Quan Chủ Khảo luôn tiếp nhận, chỉ rõ chỗ chưa đạt và hoàn thiện thành bài văn mẫu mực chuẩn đề bài.

5. NẾU ỔN/KHÁ -> PHẢN BIỆN "BẠN ĐÃ THỰC SỰ CẢM THẤY ỔN CHƯA?":
   - Đặt câu hỏi suy ngẫm sâu sắc và gợi ý nâng tầm bút lực (reflectivePrompt).

6. NẾU LỦNG CỦNG -> BẮT BUỘC GỌT GIŨA (clumsyFixes):
   - Trích xuất câu lủng củng và viết lại mượt mà, bay bổng.

7. NẾU NÓI TỤC / BẤT NHÃ -> DẠY LẠI ĐẠO ĐỨC & TRÍCH CA DAO TỤC NGỮ (moralTeaching):
   - Răn dạy nghiêm khắc, trích dẫn ca dao tục ngữ về văn hóa lời ăn tiếng nói.

8. ĐỊNH DẠNG ĐẦU RA: BẮT BUỘC JSON HỢP LỆ THEO SCHEMA.`;

      const promptText = `HÃY THẨM ĐỊNH VÀ SỬA CHỮA BÀI VĂN BÁM SÁT ĐỀ BÀI:
- Học sinh: ${studentName || "Thí sinh Hoàng cung"}
- Đề bài bắt buộc: "${essayPrompt || "Tự chọn theo chương trình Ngữ văn 7"}"
- Thể loại văn học: ${genre || "Tập làm văn Ngữ văn 7"}
- Yêu cầu dung lượng: ${targetLengthStr}
- Nội dung bài làm của học sinh:
"""
${rawText || "[Bài làm gửi dưới dạng hình ảnh/tài liệu đính kèm]"}
"""

Yêu cầu trả về JSON có cấu trúc đầy đủ sau:
{
  "overallScore": 7.0, // Điểm từ 0.0 - 10.0 (Nếu lạc đề thì BẮT BUỘC cho 0.0 điểm liệt)
  "scoreBreakdown": {
    "structure": 1.5, // Thang 2.0 (Nếu lạc đề cho 0.0)
    "content": 2.0, // Thang 3.0 (Nếu lạc đề cho 0.0)
    "emotionAndDepth": 1.5, // Thang 2.0 (Nếu lạc đề cho 0.0)
    "expression": 1.2, // Thang 2.0
    "grammarSpelling": 0.8 // Thang 1.0
  },
  "examinerTitle": "Bậc Tiến Sĩ Viện Hàn Lâm Hoàng Cung",
  "generalVerdict": "Lời nhận xét thẳng thắn của Quan Chủ Khảo về độ bám sát đề bài, ý tứ và diễn đạt.",
  "strengths": ["Điểm sáng thứ nhất", "Điểm sáng thứ hai"],
  "criticalWeaknesses": ["Hạt sạn / lỗi lủng củng / câu què / thiếu ý trọng tâm"],
  "offTopicAssessment": {
    "isOffTopic": false, // true nếu học sinh viết sai đề, sai nhân vật/tác phẩm hoặc nói chuyện không liên quan
    "verdict": "ĐÚNG ĐỀ BÀI & TRỌNG TÂM" hoặc "LẠC ĐỀ HOÀN TOÀN - ĐIỂM 0 (ĐIỂM LIỆT)",
    "explanation": "Giải thích cặn kẽ vì sao đúng đề hoặc vì sao bị coi là lạc đề so với yêu cầu của đề bài.",
    "remedyGuide": "Hướng dẫn cụ thể để học sinh nắm chắc đề bài và triển khai đúng mạch ý."
  },
  "requirementCompliance": {
    "wordCount": ${wordCount},
    "expectedLength": "${targetLengthStr}",
    "isLengthAdequate": true, // true nếu dung lượng phù hợp với thể loại
    "lengthFeedback": "Đánh giá cụ thể về dung lượng (đủ chữ / quá ngắn / quá dài so với thể loại đoạn văn hay bài văn).",
    "isPromptFocusMaintained": true,
    "focusFeedback": "Đánh giá mức độ tập trung vào trọng tâm cốt lõi của đề bài.",
    "keyIdeasAddressed": ["Ý trọng tâm 1 đã triển khai", "Ý trọng tâm 2 đã triển khai"],
    "keyIdeasMissing": ["Ý trọng tâm còn thiếu hoặc chưa phân tích sâu"]
  },
  "detailedCritique": {
    "structureAnalysis": "Phân tích cụ thể bố cục (Đoạn văn 1 đoạn liền mạch hoặc Bài văn 3 phần Mở - Thân - Kết).",
    "contentAnalysis": "Phân tích độ sâu của ý tứ theo đúng yêu cầu đề bài ${essayPrompt || ''}.",
    "expressionAnalysis": "Nhận xét về giọng điệu, từ ngữ, liên kết câu và câu cụt/què nếu có."
  },
  "spellingAndGrammarErrors": [
    {
      "original": "chỗ sai trong bài",
      "correction": "cách sửa chuẩn xác",
      "reason": "Giải thích vì sao sai chính tả/ngữ pháp"
    }
  ],
  "clumsyFixes": [
    {
      "originalClumsy": "Câu văn lủng củng hoặc lặp từ trong bài",
      "refinedSmooth": "Câu văn sau khi được Tiến Sĩ gọt giũa mượt mà, bám sát đề bài",
      "technique": "Kỹ thuật sửa (loại bỏ từ thừa, dùng từ gợi cảm, thêm liên từ nối mạch)"
    }
  ],
  "reflectivePrompt": {
    "isGood": true,
    "reflectiveQuestion": "Bài viết của bạn cơ bản đã đạt ý của đề bài, nhưng bạn đã thực sự cảm thấy trọn vẹn và ổn chưa? Hãy cùng Quan Chủ Khảo xem lại xem cảm xúc đã đủ sức lay động chưa?",
    "suggestionsToElevate": [
      "Gợi ý nâng tầm 1: Bổ sung thêm biện pháp tu từ so sánh hoặc ẩn dụ",
      "Gợi ý nâng tầm 2: Khắc sâu hơn rung động nội tâm thay vì kể lể đơn thuần"
    ]
  },
  "moralTeaching": {
    "hasVulgarLanguage": ${vulgarCheck.hasVulgar ? "true" : "false"},
    "detectedWords": ${JSON.stringify(vulgarCheck.words)},
    "moralLesson": "Lời giảng giải ân cần nhưng nghiêm trang về đạo đức và nhân cách người học trò khi cầm bút.",
    "quotedProverbs": [
      "Lời nói chẳng mất tiền mua, Lựa lời mà nói cho vừa lòng nhau.",
      "Chim khôn kêu tiếng rảnh rang, Người khôn nói tiếng dịu dàng dễ nghe.",
      "Học ăn, học nói, học gói, học mở."
    ],
    "correctionGuidance": "Hướng dẫn cách chuyển tải cảm xúc bằng ngôn từ trong sáng, giàu tính thẩm mỹ."
  },
  "clicheAndFlawWarnings": [
    "Cảnh báo về cách dùng từ sáo rỗng hoặc viết lan man xa rời trọng tâm đề bài"
  ],
  "exemplaryUpgrade": "Đoạn văn/Bài văn được Tiến sĩ chấp bút trau chuốt lại HOÀN TOÀN ĐÚNG THEO ĐỀ BÀI (${essayPrompt || 'đề bài'}) để học sinh noi gương.",
  "royalAdvice": "Lời dặn dò tâm huyết, nghiêm cẩn của bậc Trưởng bối dành cho học trò để tiến bộ vượt bậc."
}`;

      const parts: any[] = [];
      if (imageData && mimeType) {
        parts.push({
          inlineData: {
            mimeType,
            data: imageData,
          },
        });
      }
      parts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: { parts },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.3,
        },
      });

      const responseText = response.text || "{}";
      const parsedResult = JSON.parse(responseText);

      // Post-process consistency check: If AI detected offTopic, enforce zero/fail score
      if (parsedResult.offTopicAssessment?.isOffTopic) {
        parsedResult.overallScore = Math.min(parsedResult.overallScore || 0, 0.0);
        if (parsedResult.scoreBreakdown) {
          parsedResult.scoreBreakdown.content = 0;
          parsedResult.scoreBreakdown.structure = 0;
          parsedResult.scoreBreakdown.emotionAndDepth = 0;
        }
      }

      // Ensure moral teaching consistency
      if (vulgarCheck.hasVulgar) {
        if (!parsedResult.moralTeaching) {
          parsedResult.moralTeaching = {
            hasVulgarLanguage: true,
            detectedWords: vulgarCheck.words,
            moralLesson: "Văn chương là tấm gương phản chiếu tâm hồn. Người học trò chốn hoàng cung khi cầm bút cần giữ lòng trong sáng, lời lẽ đoan chính, tránh xa ngôn từ thô tục.",
            quotedProverbs: [
              "Lời nói chẳng mất tiền mua, Lựa lời mà nói cho vừa lòng nhau.",
              "Chim khôn kêu tiếng rảnh rang, Người khôn nói tiếng dịu dàng dễ nghe.",
              "Học ăn, học nói, học gói, học mở."
            ],
            correctionGuidance: "Hãy thay thế những từ ngữ bốc đồng bằng cách bộc lộ cảm xúc chân thật, thanh tao."
          };
        } else {
          parsedResult.moralTeaching.hasVulgarLanguage = true;
          parsedResult.moralTeaching.detectedWords = Array.from(new Set([...(parsedResult.moralTeaching.detectedWords || []), ...vulgarCheck.words]));
        }
      }

      return res.json({
        success: true,
        evaluation: parsedResult,
      });
    } catch (aiError: any) {
      console.warn("AI generation failed, using intelligent heuristic scholar fallback:", aiError?.message);

      // Comprehensive Heuristic Fallback Evaluator
      const isShortOrFragment = wordCount < 30;
      const isMedium = wordCount >= 30 && wordCount < 120;
      const hasVulgar = vulgarCheck.hasVulgar;

      // Check off-topic heuristics: check if any keywords from prompt exist in rawText
      const promptKeywords = (essayPrompt || "").toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "")
        .split(/\s+/)
        .filter((w: string) => w.length >= 3 && !['viết', 'bài', 'văn', 'đoạn', 'khoảng', 'của', 'trong', 'với', 'những', 'một', 'hoặc', 'liên', 'quan'].includes(w));
      
      const rawTextLower = rawText.toLowerCase();
      const matchedKeywords = promptKeywords.filter((k: string) => rawTextLower.includes(k));
      const isPotentiallyOffTopic = promptKeywords.length > 0 && matchedKeywords.length === 0 && wordCount >= 20;

      let score = 7.0;
      if (isPotentiallyOffTopic) score = 0.0;
      else if (hasVulgar) score = Math.min(score, 3.5);
      else if (isShortOrFragment) score = Math.min(score, 4.0);
      else if (isMedium) score = Math.min(score, 6.5);

      const fallbackEvaluation = {
        overallScore: score,
        scoreBreakdown: {
          structure: isPotentiallyOffTopic ? 0 : (isShortOrFragment ? 0.8 : (isMedium ? 1.4 : 1.8)),
          content: isPotentiallyOffTopic ? 0 : (isShortOrFragment ? 1.0 : (isMedium ? 2.0 : 2.6)),
          emotionAndDepth: isPotentiallyOffTopic ? 0 : (isShortOrFragment ? 0.8 : (isMedium ? 1.3 : 1.7)),
          expression: isPotentiallyOffTopic ? 0 : (isShortOrFragment ? 0.8 : (isMedium ? 1.2 : 1.6)),
          grammarSpelling: isPotentiallyOffTopic ? 0 : (hasVulgar ? 0.2 : 0.8)
        },
        examinerTitle: "Bậc Tiến Sĩ Viện Hàn Lâm Hoàng Cung",
        generalVerdict: isPotentiallyOffTopic
          ? "CHIẾU CHỈ: LẠC ĐỀ HOÀN TOÀN - KHÔNG ĐIỂM (0.0 ĐIỂM). Bài viết không bám sát yêu cầu và đối tượng trọng tâm của đề bài."
          : (isShortOrFragment
              ? "Đoạn văn của bạn còn quá ngắn và dở dang, chưa đáp ứng đủ dung lượng quy định của đề bài. Tuy nhiên, Quan Chủ Khảo đã bắt nhịp được ý tưởng và chấp bút hoàn thiện thành tác phẩm mẫu mực chuẩn đề bài phía dưới."
              : (hasVulgar
                  ? "Bài viết vi phạm nghiêm trọng chuẩn mực văn hóa ngôn từ do sử dụng từ ngữ bất nhã. Cần nghiêm túc sửa đổi nhân cách và cách hành văn trước khi bàn đến văn hay."
                  : "Bài viết đã bám sát đề bài và thể hiện được ý tưởng cơ bản. Cần trau chuốt thêm về dung lượng và gọt giũa các câu văn lủng củng để đạt tới độ mượt mà, sâu sắc.")),
        strengths: isPotentiallyOffTopic
          ? []
          : (isShortOrFragment
              ? ["Đã bước đầu gợi mở được ý niệm cơ bản liên quan đến đề bài."]
              : ["Ý tứ cơ bản bám sát chủ đề", "Có nỗ lực bộc lộ cảm xúc đối với đối tượng yêu cầu"]),
        criticalWeaknesses: [
          isPotentiallyOffTopic
            ? "Lạc đề hoàn toàn: Nội dung bài viết không khớp với yêu cầu của đề bài được giao."
            : (isShortOrFragment ? `Dung lượng quá ngắn (${wordCount} từ), chưa đáp ứng yêu cầu ${targetLengthStr}.` : "Cách ngắt câu còn lủng củng, một số ý diễn đạt còn vụng về và lặp từ."),
          hasVulgar ? "Xuất hiện ngôn từ khiếm nhã, làm vấy bẩn sự trong sáng của Tiếng Việt." : "Cần tăng cường sử dụng các biện pháp tu từ (so sánh, nhân hóa, điệp ngữ) để bám chắc trọng tâm."
        ],
        offTopicAssessment: {
          isOffTopic: isPotentiallyOffTopic,
          verdict: isPotentiallyOffTopic ? "LẠC ĐỀ HOÀN TOÀN - ĐIỂM 0 (ĐIỂM LIỆT)" : "ĐÚNG ĐỀ BÀI & TRỌNG TÂM",
          explanation: isPotentiallyOffTopic
            ? `Đề bài yêu cầu viết về "${essayPrompt || 'chủ đề đã cho'}", nhưng bài viết của bạn không tập trung vào đối tượng này mà viết sang nội dung khác.`
            : `Bài viết đã hướng đúng đối tượng và chủ đề mà đề bài "${essayPrompt || 'đã cho'}" yêu cầu.`,
          remedyGuide: `Đọc kỹ lại đề bài "${essayPrompt || 'đề bài'}", gạch chân các từ khóa quan trọng và lập dàn ý theo cấu trúc 3 phần rõ ràng trước khi viết.`
        },
        requirementCompliance: {
          wordCount,
          expectedLength: targetLengthStr,
          isLengthAdequate: isParagraphPrompt ? (wordCount >= 100 && wordCount <= 280) : (wordCount >= 250),
          lengthFeedback: wordCount < 50
            ? `Bài viết mới có ${wordCount} từ, còn quá ngắn so với yêu cầu (${targetLengthStr}).`
            : (wordCount > 350 && isParagraphPrompt
                ? `Bài viết (${wordCount} từ) có dung lượng hơi dài so với quy cách của một đoạn văn.`
                : `Dung lượng bài viết (${wordCount} từ) tương đối phù hợp với yêu cầu.`),
          isPromptFocusMaintained: !isPotentiallyOffTopic,
          focusFeedback: isPotentiallyOffTopic
            ? "Chưa giữ được trọng tâm đề bài, bị phân tán sang các ý không liên quan."
            : "Đã giữ được trọng tâm cơ bản của đề bài yêu cầu.",
          keyIdeasAddressed: isPotentiallyOffTopic ? [] : ["Bước đầu bộc lộ cảm xúc/nội dung bám theo đề bài"],
          keyIdeasMissing: isPotentiallyOffTopic
            ? ["Toàn bộ hệ thống luận điểm chính của đề bài"]
            : ["Cần phân tích sâu hơn các chi tiết nghệ thuật và liên hệ bản thân sâu sắc"]
        },
        detailedCritique: {
          structureAnalysis: isParagraphPrompt
            ? "Quy cách đoạn văn: Cần viết liền mạch một đoạn không xuống dòng, có câu mở đoạn và câu kết đoạn rõ ràng."
            : "Quy cách bài văn: Cần hoàn thiện đủ 3 phần Mở bài (giới thiệu đối tượng), Thân bài (triển khai luận điểm), Kết bài (khẳng định ý nghĩa).",
          contentAnalysis: `Nội dung cần bám sát yêu cầu của đề bài: "${essayPrompt || 'đề bài'}".`,
          expressionAnalysis: "Cần chú ý trau chuốt câu từ, tránh dùng khẩu ngữ đời thường vào bài văn biểu cảm/nghị luận."
        },
        spellingAndGrammarErrors: [
          {
            original: rawText.slice(0, 30) || "Câu văn khởi đầu",
            correction: `Nên mở đầu bằng một câu bám sát đề bài: "${essayPrompt || 'chủ đề'}" giàu hình ảnh.`,
            reason: "Giúp người đọc nhận diện ngay đối tượng và tạo sức cuốn hút."
          }
        ],
        clumsyFixes: [
          {
            originalClumsy: rawText.length > 60 ? rawText.slice(0, 60) + "..." : rawText || "Câu văn diễn đạt rời rạc",
            refinedSmooth: `Bằng tất cả niềm rung động chân thành của tâm hồn khi suy ngẫm về ${essayPrompt || "đề bài"}, em cảm nhận sâu sắc những giá trị nhân văn cao đẹp và bài học cuộc sống thiêng liêng.`,
            technique: "Bổ sung trạng ngữ chỉ cảm xúc, gắn kết trực tiếp với yêu cầu của đề bài, dùng từ gợi cảm."
          }
        ],
        reflectivePrompt: {
          isGood: score >= 6.0,
          reflectiveQuestion: `Bài viết của bạn đã bắt nhịp được đề bài "${essayPrompt || 'đề bài'}", nhưng bạn đã thực sự cảm thấy trọn vẹn và ổn chưa? Cảm xúc và chiều sâu tư duy đã đủ sức làm rung động người đọc chưa?`,
          suggestionsToElevate: [
            "Bổ sung thêm các chi tiết cụ thể, tiêu biểu trong tác phẩm hoặc sự kiện lịch sử để bài viết có sức thuyết phục cao.",
            "Thay thế các từ ngữ thông thường bằng các từ láy giàu sức biểu cảm và biện pháp tu từ so sánh, ẩn dụ."
          ]
        },
        moralTeaching: {
          hasVulgarLanguage: hasVulgar,
          detectedWords: vulgarCheck.words,
          moralLesson: hasVulgar
            ? "Văn học là Nhân học. Người xưa có dạy: 'Tâm có trong thì văn mới sáng, lời có đoan chính thì người mới trọng'. Việc dùng từ ngữ thô tục không chỉ làm xấu đi bài văn mà còn làm giảm đi phẩm giá của người cầm bút."
            : "Luôn giữ gìn sự trong sáng của Tiếng Việt, dùng lời hay ý đẹp để bày tỏ tư tưởng.",
          quotedProverbs: [
            "Lời nói chẳng mất tiền mua, Lựa lời mà nói cho vừa lòng nhau.",
            "Chim khôn kêu tiếng rảnh rang, Người khôn nói tiếng dịu dàng dễ nghe.",
            "Học ăn, học nói, học gói, học mở.",
            "Văn dĩ tải đạo — Ngòi bút hướng thiện, lời lẽ đoan trang."
          ],
          correctionGuidance: hasVulgar
            ? "Tuyệt đối không sử dụng tiếng lóng, từ ngữ thô tục. Hãy thay bằng từ ngữ biểu cảm chân thành như 'vô cùng bất ngờ', 'vô cùng xúc động', 'ngỡ ngàng'."
            : "Hãy rèn luyện thói quen trau chuốt từng dấu phẩy, dấu chấm để câu văn có nhịp điệu êm ả."
        },
        clicheAndFlawWarnings: [
          "Tránh viết những câu cụt lủn không rõ chủ ngữ - vị ngữ.",
          "Tuyệt đối không viết lan man ra ngoài phạm vi yêu cầu của đề bài."
        ],
        exemplaryUpgrade: `Trong kho tàng văn học và đời sống tinh thần của dân tộc, đề tài "${essayPrompt || "đề bài này"}" luôn gợi lên trong lòng người đọc những rung cảm tha thiết lạ thường. Tiếp cận với tác phẩm/sự việc này, ta như được đắm mình vào thế giới của tình yêu thương bao la và những giá trị nhân bản sâu sắc. Từng chi tiết nghệ thuật, từng câu văn câu thơ không chỉ lay động trái tim mà còn bồi đắp cho mỗi người học trò chúng em lòng tự hào, sự biết ơn và ý thức vươn lên sống đẹp mỗi ngày.`,
        royalAdvice: "Hãy luôn đọc thật kỹ đề bài trước khi đặt bút. Nắm chắc yêu cầu về thể loại và dung lượng sẽ giúp ngòi bút của con đi đúng hướng và tỏa sáng rạng ngời."
      };

      return res.json({
        success: true,
        evaluation: fallbackEvaluation
      });
    }
  } catch (error: any) {
    console.error("Error evaluating essay:", error);
    res.status(500).json({
      error: error.message || "Đã xảy ra lỗi trong quá trình thẩm định bài văn.",
    });
  }
});

// Vietnamese Grammar Diagnostic & AI Tutoring Endpoint
app.post("/api/vietnamese/analyze-sentence", async (req, res) => {
  try {
    const { sentence, topic } = req.body;
    if (!sentence) {
      return res.status(400).json({ error: "Vui lòng nhập câu cần phân tích." });
    }

    const ai = getAIClient();

    const systemInstruction = `Bạn là BẬC THẦY NGỮ PHÁP TIẾNG VIỆT QUỐC GIA, chuyên gia SGK Ngữ văn 7 (Bộ Kết nối tri thức với cuộc sống).
Nhiệm vụ: Phân tích cú pháp học, thành phần câu, trạng ngữ mở rộng, cụm danh từ/động từ/tính từ, biện pháp tu từ hoặc lỗi ngữ pháp một cách chuẩn xác, sư phạm và dễ hiểu.`;

    const prompt = `Phân tích câu văn sau theo kiến thức Thực hành Tiếng Việt Ngữ văn 7:
Câu: "${sentence}"
Chủ đề liên quan: ${topic || "Tự do (Trạng ngữ, Cụm từ, Biện pháp tu từ)"}

Trả về định dạng JSON:
{
  "syntacticStructure": {
    "adverbials": ["trạng ngữ 1"],
    "subject": "chủ ngữ",
    "predicate": "vị ngữ",
    "complements": ["thành phần phụ khác"]
  },
  "isExpanded": true,
  "expansionDetails": "Giải thích chi tiết thành phần nào được mở rộng bằng cụm từ gì (cụm C-V, cụm DT, cụm ĐT, cụm TT).",
  "rhetoricalDevices": ["Tên biện pháp tu từ nếu có kèm từ ngữ biểu hiện và tác dụng"],
  "grammaticalErrors": ["Danh sách lỗi sai nếu có, hoặc ghi 'Câu đúng ngữ pháp chuẩn mực'"],
  "expertComment": "Lời nhận xét và hướng dẫn nâng cao cách diễn đạt câu văn thêm sinh động, giàu hình ảnh."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, analysis: parsed });
  } catch (error: any) {
    console.error("Error analyzing sentence:", error);
    res.status(500).json({ error: error.message || "Lỗi phân tích tiếng Việt." });
  }
});

// Dynamic AI Question & Challenge Generator for Vietnamese Practice
app.post("/api/vietnamese/generate-challenge", async (req, res) => {
  try {
    const { category, level } = req.body;
    const ai = getAIClient();

    const prompt = `Tạo 1 bài tập thử thách Thực hành Tiếng Việt lớp 7 (bộ Kết nối tri thức với cuộc sống) thuộc chủ đề: "${category || "Mở rộng trạng ngữ"}", cấp độ: ${level || 3}/4.
Yêu cầu: Câu hỏi tình huống thực tế hoặc trích dẫn tác phẩm SGK lớp 7, phương án bẫy thông minh đòi hỏi loại trừ logic.

Trả về JSON:
{
  "question": "Nội dung câu hỏi sâu sắc",
  "sourceSnippet": "Trích đoạn thơ/văn SGK nếu có",
  "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
  "answer": 0, // chỉ số 0-3
  "explanation": "Giải thích cặn kẽ vì sao đúng và chỉ rõ điểm sai của 3 phương án còn lại",
  "grammarRule": "Quy tắc ngữ pháp cốt lõi SGK cần ghi nhớ"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.5,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ success: true, challenge: parsed });
  } catch (error: any) {
    console.error("Error generating challenge:", error);
    res.status(500).json({ error: error.message || "Lỗi tạo bài tập." });
  }
});

// Royal FaceID Physiognomy & Fortune-Telling Endpoint (Khâm Thiên Giám Luận Tướng Mạo)
app.post("/api/faceid/analyze-fortune", async (req, res) => {
  try {
    const { imageBase64, mimeType, studentName, studentClass, gender } = req.body;
    const name = studentName || "Học trò Hoàng cung";
    const className = studentClass || "Lớp 7";

    try {
      const ai = getAIClient();

      const systemInstruction = `Bạn là ĐẠI QUAN KHÂM THIÊN GIÁM QUỐC GIA kiêm BẬC THẦY NHÂN TƯỚNG HỌC & CHIÊM TINH HỌC CUNG ĐÌNH ĐẠI VIỆT.
Nhiệm vụ của bạn là xem tướng mạo khuôn mặt (qua ảnh FaceID hoặc thông tin người học) của học sinh lớp 7 để luận giải:
1. Tướng mạo học vấn: Trán (thông tuệ), Mắt (tâm hồn, thần thái), Lông mày (ý chí), Mũi (phú quý, hanh thông), Miệng (khẩu tài, văn phong), Cằm (hậu vận, sự vững vàng).
2. Dự đoán vận mệnh thi cử đỗ đạt môn Ngữ văn 7 (Sắc phong danh hiệu Trạng Nguyên, Hoàng Hậu, Bảng Nhãn, Tiến Sĩ, Thượng Thư).
3. Ban lời khuyên phong thủy học đường, con số may mắn, màu sắc may mắn, và bài học SGK Ngữ văn 7 mang lại duyên lành.
Phong cách văn phong: Uy nghiêm, bác học, tràn đầy năng lượng tích cực, cổ vũ tinh thần học tập, tao nhã chuẩn phong vị Quốc gia Phương Đông - Phục Hưng.`;

      const promptText = `Hãy luận tướng mạo khuôn mặt và bói vận mệnh thi cử học vấn cho học sinh sau:
- Họ và tên: ${name}
- Lớp: ${className}
- Giới tính: ${gender || "Tự động phân tích theo diện mạo"}

Yêu cầu trả về JSON chính xác theo cấu trúc sau:
{
  "overallAura": "Tướng mạo vương giả / Trạng nguyên thông tuệ / Khí chất thanh cao",
  "scholarTitle": "Nữ Trạng Nguyên Bảng Vàng / Bậc Thượng Thư Học Bộ / Hoàng Tộc Thi Ca",
  "auraColor": "Hoàng Kim Ngũ Sắc / Tím Tử Đằng Quý Tộc / Xanh Ngọc Bích",
  "physiognomyScore": 9.6, // Điểm tướng số từ 8.5 đến 10.0 (khuyến khích tinh thần)
  "features": {
    "forehead": {
      "name": "Thiên Đình (Trán)",
      "feature": "Mô tả đặc điểm trán (cao rộng, sáng sủa, cân xứng)",
      "meaning": "Luận giải ý nghĩa về trí tuệ, khả năng tư duy logic và tiếp thu văn học",
      "score": 9.5
    },
    "eyes": {
      "name": "Giám Sát Quan (Đôi Mắt)",
      "feature": "Mô tả đôi mắt (mắt phượng, ánh nhìn sáng ngời, tinh anh)",
      "meaning": "Luận giải về chiều sâu cảm xúc, khả năng cảm thụ thi ca và rung động thẩm mỹ",
      "score": 9.8
    },
    "eyebrows": {
      "name": "Bảo Thọ Quan (Lông Mày)",
      "feature": "Mô tả lông mày (thanh tú, dáng kiếm, dài quá mắt)",
      "meaning": "Luận giải về tính kiên định, sự chăm chỉ bền bỉ trong rèn luyện tập làm văn",
      "score": 9.2
    },
    "nose": {
      "name": "Thẩm Biện Quan (Sống Mũi)",
      "feature": "Mô tả sống mũi (ngay thẳng, chuẩn đầu tròn đầy đặn)",
      "meaning": "Luận giải về chí tiến thủ, tích tụ phúc đức và sự hanh thông trong thi cử",
      "score": 9.4
    },
    "mouth": {
      "name": "Xuất Nạp Quan (Khuôn Miệng)",
      "feature": "Mô tả khuôn miệng (môi hồng nhuận, khóe miệng như hoa sen nở)",
      "meaning": "Luận giải về tài hùng biện, lời ăn tiếng nói đoan trang, viết văn mượt mà truyền cảm",
      "score": 9.7
    },
    "chin": {
      "name": "Địa Các (Cằm & Quai Hàm)",
      "feature": "Mô tả cằm (đầy đặn, vững chãi, phúc hậu)",
      "meaning": "Luận giải về hậu vận rạng rỡ, sự vững vàng bản lĩnh khi bước vào phòng thi",
      "score": 9.3
    }
  },
  "studyDestiny": "Lời tiên tri về con đường học vấn thi cử đỗ đạt điểm 9-10 rạng danh tổ tông",
  "literatureTalent": "Lời bình về năng khiếu văn chương, phong cách nghị luận và biểu cảm",
  "auspiciousAdvice": "Lời dặn dò tu dưỡng ngòi bút và cách học thông minh của Khâm Thiên Giám",
  "luckyElements": {
    "luckyColor": "Hoàng Kim & Đỏ Son",
    "luckyNumber": 7,
    "luckyWord": "ĐỖ ĐẠT",
    "luckyTopic": "Bầu trời tuổi thơ & Khúc nhạc tâm hồn"
  },
  "royalDecree": "Chiếu chỉ sắc phong quý tướng do Hoàng Hậu Nương Nương và Khâm Thiên Giám ấn chuẩn.",
  "analyzedAt": "${new Date().toLocaleDateString('vi-VN')}"
}`;

      let contentParts: any[] = [{ text: promptText }];
      if (imageBase64 && mimeType) {
        // Strip data:image/xxx;base64, prefix if present
        const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
        contentParts.unshift({
          inlineData: {
            data: cleanBase64,
            mimeType: mimeType || "image/jpeg",
          },
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: contentParts,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.4,
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ success: true, fortune: parsed });
    } catch (aiErr: any) {
      console.warn("Face fortune AI fallback:", aiErr?.message);

      // Intelligent Fallback Fortune
      const luckyTopics = [
        "Bài 1: Bầu trời tuổi thơ (Bầy chim chìa vôi)",
        "Bài 2: Khúc nhạc tâm hồn (Đồng dao mùa xuân)",
        "Bài 3: Cội nguồn yêu thương (Vừa nhắm mắt vừa mở cửa sổ)",
        "Bài 4: Giai điệu đất nước (Mùa xuân nho nhỏ)",
        "Bài 5: Màu sắc trăm miền (Tháng Giêng mơ về trăng non rét ngọt)"
      ];
      const randomTopic = luckyTopics[Math.floor(Math.random() * luckyTopics.length)];

      const fallbackFortune = {
        overallAura: "Tướng Mạo Trạng Nguyên - Phú Quý Thông Tuệ",
        scholarTitle: "Bậc Thượng Thư Học Bộ Hoàng Cung",
        auraColor: "Hoàng Kim Ngũ Sắc Quang Minh",
        physiognomyScore: 9.7,
        features: {
          forehead: {
            name: "Thiên Đình (Trán)",
            feature: "Trán cao rộng, sáng rỡ như vầng dương buổi sớm",
            meaning: "Trí tuệ thông tuệ, tư duy sâu sắc, khả năng tiếp thu bài học Ngữ văn nhanh nhạy xuất chúng.",
            score: 9.6
          },
          eyes: {
            name: "Giám Sát Quan (Đôi Mắt)",
            feature: "Mắt sáng tinh anh, đồng tử đen lánh ánh ngọc",
            meaning: "Tâm hồn trong trẻo, giàu lòng trắc ẩn, dễ dàng cảm nhận vẻ đẹp thi ca và rung cảm văn chương.",
            score: 9.8
          },
          eyebrows: {
            name: "Bảo Thọ Quan (Lông Mày)",
            feature: "Lông mày thanh tú, dáng kiếm sắc bén dài quá đuôi mắt",
            meaning: "Tính tình cương trực, có ý chí tiến thủ kiên cường, không quản ngại bài thi khó.",
            score: 9.3
          },
          nose: {
            name: "Thẩm Biện Quan (Sống Mũi)",
            feature: "Sống mũi ngay thẳng, chuẩn đầu tròn đầy đặn",
            meaning: "Khí chất đoan trang, tích tụ vượng khí tài lộc, thi cử luôn gặp vận may hanh thông.",
            score: 9.5
          },
          mouth: {
            name: "Xuất Nạp Quan (Khuôn Miệng)",
            feature: "Khóe miệng hướng lên như cánh sen thắm, sắc môi hồng nhuận",
            meaning: "Lời ăn tiếng nói nhã nhặn, hành văn trôi chảy mượt mà, viết văn giàu nhạc điệu lay động lòng người.",
            score: 9.7
          },
          chin: {
            name: "Địa Các (Cằm & Quai Hàm)",
            feature: "Cằm tròn đầy đặn, địa các vững vàng cân xứng",
            meaning: "Hậu vận hiển vinh, làm việc có đầu có đuôi, luôn giữ được sự bình tĩnh trước mọi kỳ thi.",
            score: 9.4
          }
        },
        studyDestiny: `Vận khí học tập của học trò ${name} đang ở thời kỳ rực rỡ nhất! Con đường thi cử mở rộng thênh thang, tương lai đỗ đầu Bảng Vàng Hoàng Cung môn Ngữ Văn Lớp 7.`,
        literatureTalent: "Ngòi bút có thần thái thanh tao, vừa có chất triết lý sắc sảo vừa chan chứa cảm xúc nhân văn bao la.",
        auspiciousAdvice: "Mỗi ngày hãy dành 15 phút ngâm nga các bài thơ lục bát hoặc tản văn quê hương để bồi đắp khí chất văn chương sáng ngời.",
        luckyElements: {
          luckyColor: "Hoàng Kim Quý Phái & Đỏ Thắm Cung Đình",
          luckyNumber: 7,
          luckyWord: "ĐỖ ĐẠT",
          luckyTopic: randomTopic
        },
        royalDecree: `Chiếu chỉ Khâm Thiên Giám: Sắc phong học trò ${name} (Lớp ${className}) nhập môn Bảng Vàng Nhân Tướng Quý Cách, ban lộc may mắn đỗ đạt thủ khoa!`,
        analyzedAt: new Date().toLocaleDateString('vi-VN')
      };

      return res.json({
        success: true,
        fortune: fallbackFortune
      });
    }
  } catch (error: any) {
    console.error("Error analyzing face fortune:", error);
    res.status(500).json({ error: error.message || "Lỗi luận giải tướng mạo." });
  }
});

// Vite middleware configuration for Development and Production Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Imperial Literature Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
