import { VietnameseTopicLesson } from '../types';

export const VIETNAMESE_TOPICS_DATA: VietnameseTopicLesson[] = [
  {
    id: 'vn-01-trang-ngu',
    title: 'MỞ RỘNG TRẠNG NGỮ BẰNG CỤM TỪ',
    badge: 'Bài 1: Bầu trời tuổi thơ',
    lessonName: 'Mở rộng thành phần trạng ngữ của câu',
    coreRule: 'Trạng ngữ là thành phần phụ của câu xác định thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện, cách thức của sự việc. Việc mở rộng trạng ngữ từ một từ đơn thành một CỤM TỪ (cụm danh từ, cụm động từ, cụm tính từ, cụm C-V) giúp câu văn cung cấp thông tin cụ thể, chi tiết hơn, đồng thời tăng tính gợi cảm, tạo nhịp điệu sinh động cho văn bản.',
    structureDiagram: '[ Trạng ngữ mở rộng (Cụm DT / ĐT / TT / C-V) ] , [ Chủ ngữ ] + [ Vị ngữ ]',
    sgkExamples: [
      {
        sentence: 'Buổi sáng, sương tan.',
        analysis: 'Câu gốc dùng từ đơn "Buổi sáng" làm trạng ngữ, thông tin chỉ mang tính thời gian chung chung, khô khan.',
        highlight: 'Trạng ngữ đơn'
      },
      {
        sentence: 'Vào một buổi sáng mùa thu trong vắt và se se lạnh, những làn sương mỏng manh trên mặt sông Đáy dần dần tan biến.',
        analysis: 'Mở rộng trạng ngữ thành cụm từ "Vào một buổi sáng mùa thu trong vắt và se se lạnh" bổ sung đặc điểm thời tiết, cảm giác và không gian mùa thu xứ Bắc.',
        highlight: 'Trạng ngữ mở rộng bằng cụm từ giàu hình ảnh'
      },
      {
        sentence: 'Khi bầy chim non đập cánh bay lên giữa dòng lũ cuộn xoáy, hai đứa trẻ nghẹn ngào rơi nước mắt.',
        analysis: 'Trạng ngữ mở rộng bằng một cụm C-V phụ có từ "Khi" đứng đầu, làm nổi bật thời khắc kịch tính của sự việc.',
        highlight: 'Trạng ngữ cụm C-V'
      }
    ],
    commonPitfalls: [
      'Nhầm lẫn giữa trạng ngữ mở rộng với vị ngữ hoặc chủ ngữ.',
      'Quên dấu phẩy (,) ngăn cách trạng ngữ đứng đầu câu với nòng cốt chủ - vị.',
      'Mở rộng trạng ngữ quá rườm rà, lặp từ hoặc làm lu mờ ý chính của câu.'
    ],
    drills: [
      {
        id: 'drill-tn-1',
        prompt: 'Mở rộng trạng ngữ cho câu văn sau để tăng sức gợi hình về bối cảnh thiên nhiên:',
        originalSentence: 'Chiều tối, chim bay về tổ.',
        task: 'Hãy biến trạng ngữ "Chiều tối" thành một cụm từ giàu tính liên tưởng nghệ thuật.',
        hint: 'Gợi ý: Thêm từ chỉ sắc thái hoàng hôn, ánh nắng tàn, hoặc khung cảnh rừng tràm phương Nam.',
        solution: 'Khi ánh hoàng hôn đỏ rực dần buông xuống cánh rừng tràm bạt ngàn, bầy chim ríu rít sải cánh bay về tổ ấm.'
      },
      {
        id: 'drill-tn-2',
        prompt: 'Phân tích cấu tạo và tác dụng của trạng ngữ trong câu trích từ SGK:',
        originalSentence: 'Suốt đêm qua, khi mưa rào như trút nước ngoài bãi sông, hai anh em Mên và Mon thao thức không ngủ.',
        task: 'Chỉ ra cấu tạo trạng ngữ và phân tích tác dụng liên kết văn bản.',
        hint: 'Có hai vế trạng ngữ thời gian và hoàn cảnh phối hợp.',
        solution: 'Trạng ngữ kép gồm "Suốt đêm qua" (chỉ khoảng thời gian kéo dài) + "khi mưa rào như trút nước ngoài bãi sông" (cụm C-V chỉ hoàn cảnh bão lũ), nhấn mạnh tâm trạng âu lo thắt lòng của hai đứa trẻ.'
      }
    ]
  },
  {
    id: 'vn-02-bien-phap-tu-tu',
    title: 'CÁC BIỆN PHÁP TU TỪ (ẨN DỤ, ĐIỆP NGỮ, SO SÁNH, ĐẢO NGỮ)',
    badge: 'Bài 2 & 4: Khúc nhạc tâm hồn & Giai điệu đất nước',
    lessonName: 'Thực hành biện pháp tu từ trong thơ',
    coreRule: 'Biện pháp tu từ là cách sử dụng ngôn từ đặc biệt để tạo ra hiệu quả nghệ thuật cao: \n- ẨN DỤ: Gọi tên sự vật hiện tượng này bằng tên sự vật hiện tượng khác có nét tương đồng ngầm (tương đồng về hình thức, phẩm chất, cảm giác).\n- ĐIỆP TỪ / ĐIỆP NGỮ: Lặp lại từ ngữ để nhấn mạnh cảm xúc, nhịp điệu bài thơ.\n- ĐẢO NGỮ: Thay đổi trật tự từ ngữ thông thường để làm nổi bật hình ảnh, tâm trạng.',
    structureDiagram: 'BPTT Ẩn dụ: A ngầm hiểu là B dựa trên mối liên hệ tương đồng\nBPTT Đảo ngữ: Đảo Vị ngữ/Từ láy gợi cảm lên trước Chủ ngữ',
    sgkExamples: [
      {
        sentence: 'Anh thành ngọn lửa / Bạn bè mang theo (Đồng dao mùa xuân)',
        analysis: 'Ẩn dụ: "ngọn lửa" tượng trưng cho tinh thần chiến đấu bất diệt, nhiệt huyết cách mạng và ngọn đuốc lý tưởng của người lính soi sáng cho đồng đội.',
        highlight: 'Ẩn dụ phẩm chất & lý tưởng'
      },
      {
        sentence: 'Giọt long lanh rơi / Tôi đưa tay tôi hứng (Mùa xuân nho nhỏ)',
        analysis: 'Ẩn dụ chuyển đổi cảm giác: Âm thanh tiếng chim chiền chiện (thính giác) hóa thành từng "giọt" long lanh ánh sáng (thị giác) và có thể đón lấy bằng tay (xúc giác).',
        highlight: 'Ẩn dụ chuyển đổi cảm giác'
      },
      {
        sentence: 'Lom khom dưới núi tiều vài chú / Lác đác bên sông chợ mấy nhà (Bà Huyện Thanh Quan)',
        analysis: 'Đảo ngữ: Đưa từ láy "Lom khom", "Lác đác" lên đầu câu nhấn mạnh dáng vẻ nhỏ nhoi, thưa thớt, tô đậm nỗi cô đơn rợn ngợp.',
        highlight: 'Đảo ngữ từ láy gợi hình'
      }
    ],
    commonPitfalls: [
      'Nhầm lẫn giữa Ẩn dụ (so sánh ngầm, không có từ "như") và So sánh trực tiếp (có từ "như", "là", "tựa").',
      'Nhầm lẫn giữa Ẩn dụ (dựa trên nét tương đồng) và Hoán dụ (dựa trên mối quan hệ tương cận đi liền nhau).',
      'Chỉ gọi tên biện pháp tu từ mà quên phân tích tác dụng biểu cảm, ý nghĩa thẩm mỹ của nó.'
    ],
    drills: [
      {
        id: 'drill-tu-tu-1',
        prompt: 'Xác định biện pháp tu từ trong hai câu thơ của Thanh Thảo và phân tích tác dụng:',
        originalSentence: 'Mẹ già như hạt gạo thơm / Quê hương ấm áp trên từng bước chân.',
        task: 'Chỉ ra hình ảnh tu từ và nêu cảm nhận về tình mẫu tử.',
        hint: 'Có biện pháp so sánh "Mẹ già" với "hạt gạo thơm".',
        solution: 'Biện pháp so sánh ví người mẹ với "hạt gạo thơm" - biểu tượng của sự chắt chiu, nuôi dưỡng, nguồn cội sự sống bình dị mà vô cùng thiêng liêng, thể hiện lòng biết ơn vô hạn của người lính.'
      }
    ]
  },
  {
    id: 'vn-03-mo-rong-chu-vi',
    title: 'MỞ RỘNG THÀNH PHẦN CHỦ NGỮ, VỊ NGỮ BẰNG CỤM TỪ',
    badge: 'Bài 3: Cội nguồn yêu thương',
    lessonName: 'Mở rộng cụm danh từ, cụm động từ, cụm tính từ',
    coreRule: 'Cụm từ (Cụm DT, Cụm ĐT, Cụm TT) có cấu trúc 3 phần: [Phụ trước] + [Trung tâm] + [Phụ sau]. Việc mở rộng Chủ ngữ và Vị ngữ bằng cụm từ giúp câu văn trở nên giàu chi tiết, diễn đạt chính xác tính chất, trạng thái và thái độ của người nói.',
    structureDiagram: 'Cụm DT: [Tất cả những] + [cây phong] + [trên ngọn đồi ấy]\nCụm ĐT: [đang miệt mài] + [chăm sóc] + [từng mầm non tương lai]',
    sgkExamples: [
      {
        sentence: 'Thầy Đuy-sen là người thầy đầu tiên của làng Ku-ru-ku-rây.',
        analysis: 'Vị ngữ mở rộng bằng cụm danh từ cung cấp thông tin định danh trang trọng về vai trò lịch sử của nhân vật.',
        highlight: 'Vị ngữ cụm danh từ'
      },
      {
        sentence: 'Người thầy giáo trẻ tuổi giàu lòng vị tha và tình thương học trò ấy đã vượt qua bao định kiến hà khắc để dựng xây lớp học.',
        analysis: 'Chủ ngữ được mở rộng từ từ đơn "Thầy" thành cụm danh từ hoàn chỉnh với định ngữ phẩm chất "giàu lòng vị tha và tình thương học trò".',
        highlight: 'Chủ ngữ mở rộng đa tầng'
      }
    ],
    commonPitfalls: [
      'Thiếu vị ngữ do biến toàn bộ câu thành một cụm danh từ mở rộng dài dằng dặc (lỗi câu què).',
      'Xác định sai từ trung tâm trong cụm từ phức.',
      'Sắp xếp phụ trước và phụ sau lộn xộn làm sai lệch ngữ nghĩa.'
    ],
    drills: [
      {
        id: 'drill-chu-vi-1',
        prompt: 'Biến đổi câu đơn giản sau thành câu có CHỦ NGỮ ĐƯỢC MỞ RỘNG BẰNG CỤM DANH TỪ:',
        originalSentence: 'Hoa nở rộ.',
        task: 'Mở rộng chủ ngữ để câu văn trở nên thơ mộng, mang sắc thái mùa xuân.',
        hint: 'Thêm các từ phụ trước (những đóa, ngàn vạn) và phụ sau (hoa đào phai e ấp bên hàng hiên cũ).',
        solution: 'Những đóa hoa đào phai dịu dàng e ấp bên hàng hiên cũ đã bung nở rộ đón chào làn gió xuân mơn man.'
      }
    ]
  },
  {
    id: 'vn-04-dau-cau',
    title: 'DẤU CÂU (DẤU CHẤM LỬNG, DẤU HAI CHẤM, DẤU NGOẶC KÉP)',
    badge: 'Bài 5: Màu sắc trăm miền',
    lessonName: 'Công dụng của các loại dấu câu đặc biệt',
    coreRule: '- Dấu chấm lửng (...): Tỏ ý còn nhiều sự vật chưa liệt kê hết; thể hiện lời nói ngập ngừng, đứt quãng, nghẹn ngào; làm giãn nhịp điệu câu văn hài hước hoặc lắng đọng.\n- Dấu hai chấm (:): Báo hiệu phần giải thích, thuyết minh bổ sung; báo hiệu phần liệt kê; báo hiệu lời dẫn trực tiếp.\n- Dấu ngoặc kép (" "): Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt hoặc dẫn nguyên văn lời nói/nhan đề tác phẩm.',
    structureDiagram: 'Liệt kê chưa hết: A, B, C...\nLời dẫn trực tiếp: Người cha nói: "Mỗi món quà..."',
    sgkExamples: [
      {
        sentence: 'Món cơm hến gồm có: rau sống, hoa chuối, ớt cay, khế chua, tóp mỡ, mắm ruốc...',
        analysis: 'Dấu hai chấm (:) mở đầu phần liệt kê các nguyên liệu; dấu chấm lửng (...) biểu thị các gia vị phong phú của xứ Huế còn tiếp tục.',
        highlight: 'Dấu hai chấm & Dấu chấm lửng'
      },
      {
        sentence: 'Người U Minh biết cách "gác kèo" để dụ ong rừng về làm tổ.',
        analysis: 'Dấu ngoặc kép ("") nhấn mạnh thuật ngữ nghề nghiệp mang tính sáng tạo độc đáo của người dân Nam Bộ.',
        highlight: 'Dấu ngoặc kép dùng theo nghĩa đặc biệt'
      }
    ],
    commonPitfalls: [
      'Dùng dấu chấm lửng tùy tiện khi câu văn đã đủ ý.',
      'Quên dấu ngoặc kép khi trích dẫn nguyên văn câu thơ, dẫn chứng văn học.',
      'Đặt sai vị trí dấu hai chấm trước thành phần không phải là phần giải thích hoặc liệt kê.'
    ],
    drills: [
      {
        id: 'drill-dau-cau-1',
        prompt: 'Giải thích tác dụng của dấu chấm lửng trong câu thơ sau:',
        originalSentence: 'Anh không về nữa / Anh vẫn một mình / Trường Sơn núi cũ / Ba lô con cóc / Tấm áo màu xanh...',
        task: 'Phân tích hiệu quả biểu cảm của dấu chấm lửng ở cuối khổ thơ.',
        hint: 'Dấu chấm lửng gợi ra sự ngưng đọng, khoảng lặng nghẹn ngào và sự bất tử.',
        solution: 'Dấu chấm lửng tạo khoảng lặng nghẹn ngào cho dòng thơ, gợi cảm giác hình ảnh người lính trẻ vẫn mãi hiện diện đâu đây giữa ngàn xanh Trường Sơn bất tử với thời gian.'
      }
    ]
  }
];
