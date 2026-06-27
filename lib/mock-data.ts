// Large mock vocabulary database organized by topics
export const MOCK_VOCABULARY = {
  N5: [
    // Colors (Màu sắc)
    { id: 1, japanese: '赤', vietnamese: 'đỏ', english: 'red', level: 'N5', source: 'MOCK', topic: 'Màu sắc' },
    { id: 2, japanese: '青', vietnamese: 'xanh', english: 'blue', level: 'N5', source: 'MOCK', topic: 'Màu sắc' },
    { id: 3, japanese: '白', vietnamese: 'trắng', english: 'white', level: 'N5', source: 'MOCK', topic: 'Màu sắc' },
    { id: 4, japanese: '黒', vietnamese: 'đen', english: 'black', level: 'N5', source: 'MOCK', topic: 'Màu sắc' },
    // Actions (Hành động)
    { id: 5, japanese: '食べる', vietnamese: 'ăn', english: 'eat', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    { id: 6, japanese: '飲む', vietnamese: 'uống', english: 'drink', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    { id: 7, japanese: '読む', vietnamese: 'đọc', english: 'read', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    { id: 8, japanese: '書く', vietnamese: 'viết', english: 'write', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    { id: 9, japanese: '走る', vietnamese: 'chạy', english: 'run', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    { id: 10, japanese: '歩く', vietnamese: 'đi bộ', english: 'walk', level: 'N5', source: 'MOCK', topic: 'Hành động' },
    // Education (Giáo dục)
    { id: 11, japanese: '学生', vietnamese: 'học sinh', english: 'student', level: 'N5', source: 'MOCK', topic: 'Giáo dục' },
    { id: 12, japanese: '先生', vietnamese: 'thầy giáo', english: 'teacher', level: 'N5', source: 'MOCK', topic: 'Giáo dục' },
    { id: 13, japanese: '学校', vietnamese: 'trường học', english: 'school', level: 'N5', source: 'MOCK', topic: 'Giáo dục' },
    { id: 14, japanese: '本', vietnamese: 'sách', english: 'book', level: 'N5', source: 'MOCK', topic: 'Giáo dục' },
    { id: 15, japanese: 'ペン', vietnamese: 'bút', english: 'pen', level: 'N5', source: 'MOCK', topic: 'Giáo dục' },
    // Nature (Thiên nhiên)
    { id: 16, japanese: '木', vietnamese: 'cây', english: 'tree', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 17, japanese: '花', vietnamese: 'hoa', english: 'flower', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 18, japanese: '太陽', vietnamese: 'mặt trời', english: 'sun', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 19, japanese: '月', vietnamese: 'mặt trăng', english: 'moon', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 20, japanese: '星', vietnamese: 'sao', english: 'star', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 21, japanese: '山', vietnamese: 'núi', english: 'mountain', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 22, japanese: '川', vietnamese: 'sông', english: 'river', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 23, japanese: '海', vietnamese: 'biển', english: 'sea', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 24, japanese: '水', vietnamese: 'nước', english: 'water', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    { id: 25, japanese: '雨', vietnamese: 'mưa', english: 'rain', level: 'N5', source: 'MOCK', topic: 'Thiên nhiên' },
    // Animals (Động vật)
    { id: 26, japanese: '犬', vietnamese: 'chó', english: 'dog', level: 'N5', source: 'MOCK', topic: 'Động vật' },
    { id: 27, japanese: '猫', vietnamese: 'mèo', english: 'cat', level: 'N5', source: 'MOCK', topic: 'Động vật' },
    { id: 28, japanese: '鳥', vietnamese: 'chim', english: 'bird', level: 'N5', source: 'MOCK', topic: 'Động vật' },
    { id: 29, japanese: '魚', vietnamese: 'cá', english: 'fish', level: 'N5', source: 'MOCK', topic: 'Động vật' },
    { id: 30, japanese: '蛇', vietnamese: 'rắn', english: 'snake', level: 'N5', source: 'MOCK', topic: 'Động vật' },
    // People (Con người)
    { id: 31, japanese: '人', vietnamese: 'người', english: 'person', level: 'N5', source: 'MOCK', topic: 'Con người' },
    { id: 32, japanese: '男', vietnamese: 'đàn ông', english: 'man', level: 'N5', source: 'MOCK', topic: 'Con người' },
    { id: 33, japanese: '女', vietnamese: 'phụ nữ', english: 'woman', level: 'N5', source: 'MOCK', topic: 'Con người' },
    { id: 34, japanese: '子供', vietnamese: 'trẻ em', english: 'child', level: 'N5', source: 'MOCK', topic: 'Con người' },
    { id: 35, japanese: '赤ちゃん', vietnamese: 'em bé', english: 'baby', level: 'N5', source: 'MOCK', topic: 'Con người' },
    // Body (Cơ thể)
    { id: 36, japanese: '目', vietnamese: 'mắt', english: 'eye', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 37, japanese: '耳', vietnamese: 'tai', english: 'ear', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 38, japanese: '鼻', vietnamese: 'mũi', english: 'nose', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 39, japanese: '口', vietnamese: 'miệng', english: 'mouth', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 40, japanese: '手', vietnamese: 'tay', english: 'hand', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 41, japanese: '足', vietnamese: 'chân', english: 'foot', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 42, japanese: '体', vietnamese: 'cơ thể', english: 'body', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 43, japanese: '頭', vietnamese: 'đầu', english: 'head', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 44, japanese: '心', vietnamese: 'trái tim', english: 'heart', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    { id: 45, japanese: '血', vietnamese: 'máu', english: 'blood', level: 'N5', source: 'MOCK', topic: 'Cơ thể' },
    // Daily Life (Đời sống hàng ngày)
    { id: 46, japanese: '家', vietnamese: 'nhà', english: 'house', level: 'N5', source: 'MOCK', topic: 'Đời sống hàng ngày' },
    { id: 47, japanese: '日本', vietnamese: 'Nhật Bản', english: 'Japan', level: 'N5', source: 'MOCK', topic: 'Đời sống hàng ngày' },
    { id: 48, japanese: '朝', vietnamese: 'sáng', english: 'morning', level: 'N5', source: 'MOCK', topic: 'Đời sống hàng ngày' },
    { id: 49, japanese: '昼', vietnamese: 'trưa', english: 'noon', level: 'N5', source: 'MOCK', topic: 'Đời sống hàng ngày' },
    { id: 50, japanese: '夜', vietnamese: 'tối', english: 'night', level: 'N5', source: 'MOCK', topic: 'Đời sống hàng ngày' },
  ],
  N4: [
    // Study (Học tập)
    { id: 51, japanese: '勉強', vietnamese: 'học tập', english: 'study', level: 'N4', source: 'MOCK', topic: 'Học tập' },
    { id: 52, japanese: '試験', vietnamese: 'kỳ thi', english: 'exam', level: 'N4', source: 'MOCK', topic: 'Học tập' },
    { id: 53, japanese: '成績', vietnamese: 'điểm số', english: 'grades', level: 'N4', source: 'MOCK', topic: 'Học tập' },
    { id: 54, japanese: '教科書', vietnamese: 'sách giáo khoa', english: 'textbook', level: 'N4', source: 'MOCK', topic: 'Học tập' },
    { id: 55, japanese: '宿題', vietnamese: 'bài tập về nhà', english: 'homework', level: 'N4', source: 'MOCK', topic: 'Học tập' },
    // Relationships (Mối quan hệ)
    { id: 56, japanese: '友達', vietnamese: 'bạn bè', english: 'friend', level: 'N4', source: 'MOCK', topic: 'Mối quan hệ' },
    { id: 57, japanese: '家族', vietnamese: 'gia đình', english: 'family', level: 'N4', source: 'MOCK', topic: 'Mối quan hệ' },
    { id: 58, japanese: '両親', vietnamese: 'bố mẹ', english: 'parents', level: 'N4', source: 'MOCK', topic: 'Mối quan hệ' },
    { id: 59, japanese: '兄', vietnamese: 'anh trai', english: 'older brother', level: 'N4', source: 'MOCK', topic: 'Mối quan hệ' },
    { id: 60, japanese: '妹', vietnamese: 'em gái', english: 'younger sister', level: 'N4', source: 'MOCK', topic: 'Mối quan hệ' },
    // Work (Công việc)
    { id: 61, japanese: '仕事', vietnamese: 'công việc', english: 'work', level: 'N4', source: 'MOCK', topic: 'Công việc' },
    { id: 62, japanese: '会社', vietnamese: 'công ty', english: 'company', level: 'N4', source: 'MOCK', topic: 'Công việc' },
    { id: 63, japanese: '職員', vietnamese: 'nhân viên', english: 'staff', level: 'N4', source: 'MOCK', topic: 'Công việc' },
    { id: 64, japanese: '給料', vietnamese: 'lương', english: 'salary', level: 'N4', source: 'MOCK', topic: 'Công việc' },
    { id: 65, japanese: '報告', vietnamese: 'báo cáo', english: 'report', level: 'N4', source: 'MOCK', topic: 'Công việc' },
    // Time & Weather (Thời gian & Thời tiết)
    { id: 66, japanese: '時間', vietnamese: 'thời gian', english: 'time', level: 'N4', source: 'MOCK', topic: 'Thời gian & Thời tiết' },
    { id: 67, japanese: '天気', vietnamese: 'thời tiết', english: 'weather', level: 'N4', source: 'MOCK', topic: 'Thời gian & Thời tiết' },
    { id: 68, japanese: '季節', vietnamese: 'mùa', english: 'season', level: 'N4', source: 'MOCK', topic: 'Thời gian & Thời tiết' },
    { id: 69, japanese: '温度', vietnamese: 'nhiệt độ', english: 'temperature', level: 'N4', source: 'MOCK', topic: 'Thời gian & Thời tiết' },
    { id: 70, japanese: '晴れ', vietnamese: 'nắng', english: 'sunny', level: 'N4', source: 'MOCK', topic: 'Thời gian & Thời tiết' },
    // Places (Địa điểm)
    { id: 71, japanese: '病院', vietnamese: 'bệnh viện', english: 'hospital', level: 'N4', source: 'MOCK', topic: 'Địa điểm' },
    { id: 72, japanese: '銀行', vietnamese: 'ngân hàng', english: 'bank', level: 'N4', source: 'MOCK', topic: 'Địa điểm' },
    { id: 73, japanese: '店', vietnamese: 'cửa hàng', english: 'shop', level: 'N4', source: 'MOCK', topic: 'Địa điểm' },
    { id: 74, japanese: '駅', vietnamese: 'ga', english: 'station', level: 'N4', source: 'MOCK', topic: 'Địa điểm' },
    { id: 75, japanese: '図書館', vietnamese: 'thư viện', english: 'library', level: 'N4', source: 'MOCK', topic: 'Địa điểm' },
    // Food & Drink (Ăn & Uống)
    { id: 76, japanese: '食べ物', vietnamese: 'thức ăn', english: 'food', level: 'N4', source: 'MOCK', topic: 'Ăn & Uống' },
    { id: 77, japanese: '米', vietnamese: 'gạo', english: 'rice', level: 'N4', source: 'MOCK', topic: 'Ăn & Uống' },
    { id: 78, japanese: '肉', vietnamese: 'thịt', english: 'meat', level: 'N4', source: 'MOCK', topic: 'Ăn & Uống' },
    { id: 79, japanese: '野菜', vietnamese: 'rau', english: 'vegetable', level: 'N4', source: 'MOCK', topic: 'Ăn & Uống' },
    { id: 80, japanese: '果物', vietnamese: 'hoa quả', english: 'fruit', level: 'N4', source: 'MOCK', topic: 'Ăn & Uống' },
    // Home (Nhà cửa)
    { id: 81, japanese: '部屋', vietnamese: 'phòng', english: 'room', level: 'N4', source: 'MOCK', topic: 'Nhà cửa' },
    { id: 82, japanese: 'トイレ', vietnamese: 'nhà vệ sinh', english: 'toilet', level: 'N4', source: 'MOCK', topic: 'Nhà cửa' },
    { id: 83, japanese: '浴室', vietnamese: 'phòng tắm', english: 'bathroom', level: 'N4', source: 'MOCK', topic: 'Nhà cửa' },
    { id: 84, japanese: '台所', vietnamese: 'bếp', english: 'kitchen', level: 'N4', source: 'MOCK', topic: 'Nhà cửa' },
    { id: 85, japanese: 'ドア', vietnamese: 'cửa', english: 'door', level: 'N4', source: 'MOCK', topic: 'Nhà cửa' },
    // Clothes & Accessories (Quần áo & Phụ kiện)
    { id: 86, japanese: '服', vietnamese: 'áo quần', english: 'clothes', level: 'N4', source: 'MOCK', topic: 'Quần áo' },
    { id: 87, japanese: 'シャツ', vietnamese: 'áo sơ mi', english: 'shirt', level: 'N4', source: 'MOCK', topic: 'Quần áo' },
    { id: 88, japanese: 'ズボン', vietnamese: 'quần', english: 'pants', level: 'N4', source: 'MOCK', topic: 'Quần áo' },
    { id: 89, japanese: '靴', vietnamese: 'giày', english: 'shoes', level: 'N4', source: 'MOCK', topic: 'Quần áo' },
    { id: 90, japanese: '帽子', vietnamese: 'mũ', english: 'hat', level: 'N4', source: 'MOCK', topic: 'Quần áo' },
    // Transportation (Giao thông)
    { id: 91, japanese: '車', vietnamese: 'xe hơi', english: 'car', level: 'N4', source: 'MOCK', topic: 'Giao thông' },
    { id: 92, japanese: '電車', vietnamese: 'tàu điện', english: 'train', level: 'N4', source: 'MOCK', topic: 'Giao thông' },
    { id: 93, japanese: 'バス', vietnamese: 'xe buýt', english: 'bus', level: 'N4', source: 'MOCK', topic: 'Giao thông' },
    { id: 94, japanese: '飛行機', vietnamese: 'máy bay', english: 'airplane', level: 'N4', source: 'MOCK', topic: 'Giao thông' },
    { id: 95, japanese: '自転車', vietnamese: 'xe đạp', english: 'bicycle', level: 'N4', source: 'MOCK', topic: 'Giao thông' },
    // Health & Medicine (Sức khỏe)
    { id: 96, japanese: '病気', vietnamese: 'bệnh tật', english: 'illness', level: 'N4', source: 'MOCK', topic: 'Sức khỏe' },
    { id: 97, japanese: '薬', vietnamese: 'thuốc', english: 'medicine', level: 'N4', source: 'MOCK', topic: 'Sức khỏe' },
    { id: 98, japanese: '医者', vietnamese: 'bác sĩ', english: 'doctor', level: 'N4', source: 'MOCK', topic: 'Sức khỏe' },
    { id: 99, japanese: '注射', vietnamese: 'tiêm', english: 'injection', level: 'N4', source: 'MOCK', topic: 'Sức khỏe' },
    { id: 100, japanese: '健康', vietnamese: 'sức khỏe', english: 'health', level: 'N4', source: 'MOCK', topic: 'Sức khỏe' },
  ],
  N3: Array.from({ length: 50 }, (_, i) => ({
    id: 101 + i,
    japanese: 'サンプル',
    vietnamese: 'mẫu',
    english: 'sample',
    level: 'N3',
    source: 'MOCK',
    topic: 'Kinh doanh & Công nghệ',
  })),
  N2: Array.from({ length: 50 }, (_, i) => ({
    id: 151 + i,
    japanese: 'サンプル',
    vietnamese: 'mẫu',
    english: 'sample',
    level: 'N2',
    source: 'MOCK',
    topic: 'Học thuật & Chuyên ngành',
  })),
  N1: Array.from({ length: 50 }, (_, i) => ({
    id: 201 + i,
    japanese: 'サンプル',
    vietnamese: 'mẫu',
    english: 'sample',
    level: 'N1',
    source: 'MOCK',
    topic: 'Văn học & Triết học',
  })),
}

// Get all topics for a level
export function getTopicsForLevel(level: string): string[] {
  const words = MOCK_VOCABULARY[level as keyof typeof MOCK_VOCABULARY] || []
  const topics = [...new Set(words.map(w => (w as any).topic))]
  return topics.sort()
}

// Get word count by topic for a level
export function getTopicStats(level: string): Record<string, number> {
  const words = MOCK_VOCABULARY[level as keyof typeof MOCK_VOCABULARY] || []
  const stats: Record<string, number> = {}

  words.forEach(w => {
    const topic = (w as any).topic
    stats[topic] = (stats[topic] || 0) + 1
  })

  return stats
}

// Get words for a specific topic and level
export function getWordsForTopic(level: string, topic: string) {
  const words = MOCK_VOCABULARY[level as keyof typeof MOCK_VOCABULARY] || []
  return words.filter(w => (w as any).topic === topic)
}
