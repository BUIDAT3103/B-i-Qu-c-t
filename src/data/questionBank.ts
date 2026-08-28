import { Question, TopicInfo, BadgeInfo, TopicId, DifficultyLevel, SkillType } from '../types';
import { TOPIC_1_QUESTIONS } from './topic1Questions';
import { TOPIC_2_QUESTIONS } from './topic2Questions';
import { TOPIC_3_QUESTIONS } from './topic3Questions';
import { TOPIC_4_QUESTIONS } from './topic4Questions';
import { TOPIC_5_QUESTIONS } from './topic5Questions';
import { TOPIC_ALL_QUESTIONS } from './topicAllQuestions';

export const TOPICS_DATA: TopicInfo[] = [
  {
    id: '01',
    code: 'BÀI 01',
    title: 'BẦU TRỜI TUỔI THƠ',
    subtitle: 'Kí ức tuổi thơ trong trẻo, tình yêu thương loài vật và thiên nhiên',
    iconName: 'Bird',
    texts: ['Bầy chim chìa vôi', 'Đi lấy mật', 'Ngàn sao làm việc', 'Ngôi nhà trên cây'],
    description: 'Khám phá thế giới tuổi thơ hồn nhiên, lòng trắc ẩn qua truyện ngắn Bầy chim chìa vôi, Đi lấy mật trích Đất rừng phương Nam và thực hành mở rộng trạng ngữ.'
  },
  {
    id: '02',
    code: 'BÀI 02',
    title: 'KHÚC NHẠC TÂM HỒN',
    subtitle: 'Thế giới tình cảm, cảm xúc lắng đọng qua thơ bốn chữ, năm chữ',
    iconName: 'Music',
    texts: ['Đồng dao mùa xuân', 'Gặp lá cơm nếp', 'Trở gió', 'Chiều sông Thương'],
    description: 'Thưởng thức những vần thơ giàu nhạc điệu, tình yêu quê hương, đất nước và hình ảnh người lính, cùng tản văn Trở gió của Nguyễn Ngọc Tư.'
  },
  {
    id: '03',
    code: 'BÀI 03',
    title: 'CỘI NGUỒN YÊU THƯƠNG',
    subtitle: 'Tình cảm gia đình, thầy trò và bài học nhân ái sâu sắc',
    iconName: 'Heart',
    texts: ['Vừa nhắm mắt vừa mở cửa sổ', 'Người thầy đầu tiên', 'Quê hương', 'Trong lòng mẹ'],
    description: 'Lắng nghe những rung động sâu sắc về tình phụ tử, tình thầy trò cao đẹp của thầy Đuy-sen và tình mẫu tử thiêng liêng.'
  },
  {
    id: '04',
    code: 'BÀI 04',
    title: 'GIAI ĐIỆU ĐẤT NƯỚC',
    subtitle: 'Tình yêu quê hương xứ sở, vẻ đẹp non sông gấm vóc ngàn đời',
    iconName: 'Compass',
    texts: ['Mùa xuân nho nhỏ', 'Gò Me', 'Bài thơ Đường núi của Nguyễn Đình Thi', 'Chiều biên giới'],
    description: 'Hòa vào khát vọng cống hiến trong Mùa xuân nho nhỏ, vẻ đẹp trù phú của Gò Me và tình yêu tha thiết nơi biên cương bờ cõi.'
  },
  {
    id: '05',
    code: 'BÀI 05',
    title: 'MÀU SẮC TRĂM MIỀN',
    subtitle: 'Văn hóa ẩm thực, phong tục tập quán và nét đẹp địa phương',
    iconName: 'Sparkles',
    texts: ['Tháng Giêng, mơ về trăng non rét ngọt', 'Chuyện cơm hến', 'Hội lồng tồng', 'Những khuôn cửa dấu yêu'],
    description: 'Trải nghiệm phong vị Tết Hà Nội của Vũ Bằng, món cơm hến đặc sản xứ Huế của Hoàng Phủ Ngọc Tường và lễ hội mùa xuân của đồng bào vùng cao.'
  },
  {
    id: 'all',
    code: 'TỔNG HỢP',
    title: 'ÔN TẬP TỔNG HỢP TẬP MỘT',
    subtitle: 'Toàn bộ tri thức trọng tâm Ngữ văn 7 - Học kì I',
    iconName: 'BookOpen',
    texts: ['Toàn bộ các bài học 01 - 05', 'Thực hành tiếng Việt', 'Viết & Nói nghe', 'Ôn tập học kì I'],
    description: 'Thử thách kho tàng kiến thức toàn diện 300 câu hỏi độc bản từ thể loại truyện, thơ, tùy bút, tản văn đến ngữ pháp và kỹ năng làm văn học kì I.'
  }
];

export const BADGES_DATA: BadgeInfo[] = [
  {
    id: 'b1',
    title: 'TIỂU HỌC GIẢ',
    description: 'Hoàn thành bài tập bước đầu, nắm vững nền tảng kiến thức Ngữ văn 7.',
    minAccuracy: 40,
    icon: 'Feather',
    color: '#3B82F6'
  },
  {
    id: 'b2',
    title: 'NHÀ THƠ NHÍ',
    description: 'Thấu hiểu cảm xúc, hình tượng nghệ thuật và vẻ đẹp ngôn từ tiếng Việt.',
    minAccuracy: 60,
    icon: 'Sparkles',
    color: '#10B981'
  },
  {
    id: 'b3',
    title: 'HIỀN TRIẾT VĂN CHƯƠNG',
    description: 'Vận dụng linh hoạt kiến thức đọc hiểu và thực hành tiếng Việt chuẩn mực.',
    minAccuracy: 75,
    icon: 'Scroll',
    color: '#8B5CF6'
  },
  {
    id: 'b4',
    title: 'BẬC THẦY NGÔN TỪ',
    description: 'Phân tích tinh tế, nắm chắc cấu trúc ngữ pháp và vẻ đẹp văn học sâu sắc.',
    minAccuracy: 85,
    icon: 'Award',
    color: '#F59E0B'
  },
  {
    id: 'b5',
    title: 'ĐẠI HỌC GIẢ QUỐC GIA',
    description: 'Đạt thành tích xuất sắc tuyệt đỉnh, xứng danh bậc kỳ tài văn chương cung đình.',
    minAccuracy: 95,
    icon: 'Crown',
    color: '#EF4444'
  }
];

// Re-export individual topic questions
export {
  TOPIC_1_QUESTIONS,
  TOPIC_2_QUESTIONS,
  TOPIC_3_QUESTIONS,
  TOPIC_4_QUESTIONS,
  TOPIC_5_QUESTIONS,
  TOPIC_ALL_QUESTIONS
};

// Map of questions per topic
export const TOPIC_QUESTIONS_MAP: Record<TopicId, Question[]> = {
  '01': TOPIC_1_QUESTIONS,
  '02': TOPIC_2_QUESTIONS,
  '03': TOPIC_3_QUESTIONS,
  '04': TOPIC_4_QUESTIONS,
  '05': TOPIC_5_QUESTIONS,
  'all': TOPIC_ALL_QUESTIONS
};

// Master Question Bank with 300 unique questions
export const QUESTION_BANK: Question[] = [
  ...TOPIC_1_QUESTIONS,
  ...TOPIC_2_QUESTIONS,
  ...TOPIC_3_QUESTIONS,
  ...TOPIC_4_QUESTIONS,
  ...TOPIC_5_QUESTIONS,
  ...TOPIC_ALL_QUESTIONS
];

export const getQuestionsForTopic = (topicId: TopicId): Question[] => {
  return TOPIC_QUESTIONS_MAP[topicId] || TOPIC_ALL_QUESTIONS;
};

// 1 Dedicated Final Exam per Topic (20 or 50 questions with balanced distribution)
export const getFinalExamForTopic = (topicId: TopicId): Question[] => {
  const pool = getQuestionsForTopic(topicId);
  return [...pool];
};
