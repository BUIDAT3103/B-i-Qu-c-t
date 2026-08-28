import { EssayPromptTemplate } from '../types';

export const SGK_ESSAY_PROMPTS: EssayPromptTemplate[] = [
  {
    id: 'sgk-b1-history',
    genre: 'Kể lại sự việc có thật liên quan đến nhân vật/sự kiện lịch sử',
    lessonOrigin: 'Bài 1: Bầu trời tuổi thơ (Kỹ năng Viết SGK tr. 28)',
    title: 'Kể lại một sự việc có thật liên quan đến nhân vật lịch sử',
    prompt: 'Viết bài văn kể lại một sự việc có thật liên quan đến một nhân vật lịch sử hoặc sự kiện lịch sử của dân tộc (Ví dụ: Thầy giáo Chu Văn An, Bác Hồ tìm đường cứu nước, Hai Bà Trưng, Trần Hưng Đạo, Đại tướng Võ Nguyên Giáp,...).',
    sgkRequirements: [
      'Xác định rõ nhân vật/sự kiện lịch sử và sự việc cụ thể được kể.',
      'Đảm bảo tính chân thực của cốt lõi lịch sử, không xuyên tạc hay bịa đặt sai lệch niên đại, nhân vật.',
      'Sắp xếp các sự việc theo trình tự hợp lý (thời gian, nhân - quả, không gian).',
      'Kết hợp linh hoạt yếu tố miêu tả (bối cảnh, ngoại hình, hành động) và biểu cảm (cảm xúc, lòng biết ơn, tự hào).'
    ],
    suggestedOutline: {
      introduction: 'Giới thiệu nhân vật lịch sử/sự kiện và nêu khái quát sự việc có thật muốn kể, bộc lộ ấn tượng ban đầu.',
      body: [
        'Trình bày bối cảnh lịch sử, hoàn cảnh xảy ra sự việc (thời gian, không gian).',
        'Kể lại diễn biến sự việc theo trình tự rõ ràng (khởi đầu, phát triển, đỉnh điểm, kết thúc).',
        'Khắc họa lời nói, cử chỉ, hành động cao đẹp của nhân vật lịch sử.',
        'Ý nghĩa lịch sử và tác động của sự việc đối với dân tộc hoặc hậu thế.'
      ],
      conclusion: 'Khẳng định ý nghĩa của sự việc, bày tỏ niềm kính trọng, lòng biết ơn và bài học hành động của bản thân.'
    },
    sampleExcerpt: 'Mùa xuân năm 1285, trước họa xâm lăng của hàng chục vạn quân Nguyên Mông, tại bến Bình Than lịch sử...'
  },
  {
    id: 'sgk-b2-poem-feelings',
    genre: 'Đoạn văn ghi lại cảm nghĩ về bài thơ bốn chữ hoặc năm chữ',
    lessonOrigin: 'Bài 2: Khúc nhạc tâm hồn (Kỹ năng Viết SGK tr. 52)',
    title: 'Ghi lại cảm nghĩ về bài thơ bốn chữ/năm chữ giàu nhạc điệu',
    prompt: 'Viết đoạn văn (khoảng 150 - 200 chữ) ghi lại cảm nghĩ của em về một bài thơ bốn chữ hoặc năm chữ đã học (như "Đồng dao mùa xuân" - Nguyễn Khoa Điềm, "Gặp lá cơm nếp" - Thanh Thảo, "Sang thu" - Hữu Thỉnh, "Chuyện cổ nước mình" - Lâm Thị Mỹ Dạ).',
    sgkRequirements: [
      'Hình thức: Đúng quy cách một đoạn văn (khoảng 15-20 dòng), có liên kết câu chặt chẽ.',
      'Nội dung: Bộc lộ cảm xúc chân thật về nội dung tư tưởng (tình mẫu tử, tình đồng đội, tình yêu quê hương đất nước).',
      'Nghệ thuật: Phân tích được nét đặc sắc về thể thơ, vần, nhịp, hình ảnh thơ độc đáo và biện pháp tu từ tiêu biểu (ẩn dụ, điệp từ, so sánh).',
      'Không diễn xuôi bài thơ một cách thô cứng mà phải đào sâu cảm xúc.'
    ],
    suggestedOutline: {
      introduction: 'Giới thiệu tên tác giả, tên bài thơ và ấn tượng sâu đậm, bao trùm nhất về bài thơ.',
      body: [
        'Chỉ ra và phân tích cảm xúc trước những hình ảnh thơ giàu sức gợi.',
        'Đánh giá nét độc đáo về nghệ thuật (thể thơ 4 chữ/5 chữ ngắn gọn, cách gieo vần, ngắt nhịp và biện pháp tu từ).',
        'Liên hệ cảm xúc cá nhân với bức thông điệp nhân văn mà tác giả gửi gắm.'
      ],
      conclusion: 'Khái quát lại giá trị cảm xúc của bài thơ và bài học bồi dưỡng tâm hồn đối với người đọc.'
    },
    sampleExcerpt: 'Đọc "Đồng dao mùa xuân" của Nguyễn Khoa Điềm, người đọc không khỏi rưng rưng trước bức tượng đài bất tử...'
  },
  {
    id: 'sgk-b3-character-analysis',
    genre: 'Phân tích đặc điểm nhân vật trong tác phẩm văn học',
    lessonOrigin: 'Bài 3: Cội nguồn yêu thương (Kỹ năng Viết SGK tr. 77)',
    title: 'Phân tích đặc điểm nhân vật trong truyện ngắn đã học',
    prompt: 'Viết bài văn phân tích đặc điểm của một nhân vật văn học mà em yêu thích trong các tác phẩm: Thầy Đuy-sen hoặc cô bé An-tư-nai ("Người thầy đầu tiên" - T. Ai-tơ-ma-tốp), người cha ("Vừa nhắm mắt vừa mở cửa sổ" - Nguyễn Ngọc Thuần), An hoặc Tía nuôi ("Đi lấy mật" - Đoàn Giỏi), Mên hoặc Mon ("Bầy chim chìa vôi" - Nguyễn Quang Thiều).',
    sgkRequirements: [
      'Giới thiệu được nhân vật và đặc điểm nổi bật nhất cần phân tích.',
      'Hệ thống luận điểm rõ ràng: Mỗi luận điểm làm sáng tỏ một phẩm chất/đặc điểm của nhân vật.',
      'Dẫn chứng xác thực từ tác phẩm (lời nói, hành động, cử chỉ, suy nghĩ, ngoại hình, quan hệ với các nhân vật khác).',
      'Phân tích nghệ thuật xây dựng nhân vật (ngôi kể, miêu tả tâm lý, đối thoại, tình huống truyện).',
      'Đánh giá ý nghĩa của nhân vật đối với chủ đề tác phẩm và tư tưởng của nhà văn.'
    ],
    suggestedOutline: {
      introduction: 'Giới thiệu tác giả, tác phẩm, nhân vật được chọn và nêu nhận xét khái quát về vẻ đẹp tính cách của nhân vật.',
      body: [
        'Luận điểm 1: Hoàn cảnh xuất thân và ngoại hình gắn liền với phẩm chất.',
        'Luận điểm 2: Phẩm chất nổi bật thứ nhất (kèm dẫn chứng lời nói, việc làm và phân tích).',
        'Luận điểm 3: Phẩm chất nổi bật thứ hai (tình yêu thương, đức hy sinh, nghị lực vượt khó).',
        'Đánh giá nghệ thuật khắc họa nhân vật độc đáo của tác giả.'
      ],
      conclusion: 'Khẳng định lại vẻ đẹp, sức sống của nhân vật và bài học nhân sinh sâu sắc mà nhân vật mang lại cho bản thân.'
    },
    sampleExcerpt: 'Trong thiên truyện "Người thầy đầu tiên", hình tượng thầy Đuy-sen hiện lên sừng sững như một ngọn đuốc soi sáng...'
  },
  {
    id: 'sgk-b4-expressive',
    genre: 'Viết đoạn văn biểu cảm về con người hoặc sự việc',
    lessonOrigin: 'Bài 4: Giai điệu đất nước (Kỹ năng Viết SGK tr. 99)',
    title: 'Biểu cảm về một người thân yêu hoặc một kỷ niệm xúc động',
    prompt: 'Viết bài văn hoặc đoạn văn bộc lộ tình cảm, cảm xúc chân thành của em về một người thân yêu (ông, bà, cha, mẹ, thầy cô) hoặc một sự việc, kỷ niệm thiêng liêng gắn liền với quê hương đất nước.',
    sgkRequirements: [
      'Bộc lộ tình cảm, cảm xúc chân thực, trong sáng, tha thiết.',
      'Sử dụng các từ ngữ gợi cảm xúc, kết hợp linh hoạt yếu tố tự sự và miêu tả để làm nổi bật đối tượng biểu cảm.',
      'Tránh lối kể lể sự việc khô khan hoặc ca ngợi chung chung thiếu cảm xúc thật.'
    ],
    suggestedOutline: {
      introduction: 'Giới thiệu đối tượng biểu cảm (người thân, thầy cô, sự việc) và cảm xúc bao trùm.',
      body: [
        'Hồi tưởng những nét ấn tượng về ngoại hình, cử chỉ, nụ cười, ánh mắt chan chứa yêu thương.',
        'Kể lại một kỷ niệm khó phai bộc lộ tấm lòng yêu thương, đức hy sinh của đối tượng.',
        'Bộc lộ những rung động, sự thấu hiểu và lòng biết ơn sâu sắc đối với người đó.'
      ],
      conclusion: 'Khẳng định vị trí không thể thay thế của người ấy trong trái tim và lời hứa sống xứng đáng.'
    }
  },
  {
    id: 'sgk-b5-expository-rules',
    genre: 'Thuyết minh quy tắc hoặc luật lệ trong hoạt động hay trò chơi',
    lessonOrigin: 'Bài 5: Màu sắc trăm miền (Kỹ năng Viết SGK tr. 120)',
    title: 'Thuyết minh quy tắc của một trò chơi dân gian hoặc hoạt động văn hóa',
    prompt: 'Viết bài văn thuyết minh về quy tắc, luật lệ của một trò chơi dân gian (như Kéo co, Ô ăn quan, Thả diều, Cờ người, Bịt mắt bắt dê, Đẩy gậy) hoặc một lễ hội truyền thống đậm đà bản sắc dân tộc.',
    sgkRequirements: [
      'Giới thiệu tên trò chơi/hoạt động, mục đích, ý nghĩa văn hóa.',
      'Nêu rõ các điều kiện cần thiết: số lượng người tham gia, không gian, dụng cụ chuẩn bị.',
      'Trình bày chi tiết, mạch lạc từng bước tiến hành và quy tắc, luật lệ cụ thể (cách chơi, cách tính điểm, điều cấm kỵ, cách phân thắng bại).',
      'Đánh giá giá trị tinh thần, tính gắn kết cộng đồng và rèn luyện thể chất của trò chơi/hoạt động.'
    ],
    suggestedOutline: {
      introduction: 'Nêu tên trò chơi/hoạt động và lý do thuyết minh (nét đẹp văn hóa dân gian).',
      body: [
        'Mục 1: Điều kiện chuẩn bị (địa điểm, đạo cụ, số người tham gia).',
        'Mục 2: Trình tự tiến hành và quy tắc phân xử (bắt đầu, diễn biến, quy định phạm quy, xác định thắng cuộc).',
        'Mục 3: Ý nghĩa và giá trị rèn luyện (tinh thần đồng đội, khéo léo, lưu giữ nét đẹp truyền thống).'
      ],
      conclusion: 'Khái quát ý nghĩa và bày tỏ trách nhiệm giữ gìn, phát huy trò chơi dân gian trong thời đại mới.'
    }
  }
];

export const SCHOLAR_TITLES = [
  'Quan Chủ Khảo Hàn Lâm Viện Hoàng Cung',
  'Tiến Sĩ Văn Nho Lỗi Lạc Triều Đình',
  'Đại Học Sĩ Giám Khảo Khâm Định Văn Các',
  'Bậc Trưởng Bối Văn Chương Cổ Học',
  'Quan Ngự Sử Khảo Thí Ngôn Từ'
];
