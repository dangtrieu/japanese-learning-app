// Generate large mock vocabulary dataset matching real DB (3505 words)
// 701 words per level (N5-N1)

const TOPICS_N5 = ['Màu sắc', 'Giáo dục', 'Hành động', 'Thiên nhiên', 'Động vật', 'Con người', 'Cơ thể', 'Đời sống hàng ngày']
const TOPICS_N4 = ['Học tập', 'Mối quan hệ', 'Công việc', 'Thời gian & Thời tiết', 'Địa điểm', 'Ăn & Uống', 'Nhà cửa', 'Quần áo', 'Giao thông', 'Sức khỏe']
const TOPICS_N3 = ['Kinh doanh', 'Công nghệ', 'Văn hóa', 'Giáo dục', 'Tài chính', 'Pháp luật', 'Môi trường', 'Sức khỏe', 'Thể thao', 'Nghệ thuật']
const TOPICS_N2 = ['Học thuật', 'Chuyên ngành', 'Chính trị', 'Kinh tế', 'Xã hội', 'Khoa học', 'Công nghệ cao', 'Tâm lý', 'Lịch sử', 'Địa lý']
const TOPICS_N1 = ['Văn học', 'Triết học', 'Lý thuyết', 'Tinh tế', 'Biểu cảm', 'Hành vi', 'Cảm xúc', 'Tư duy', 'Khái niệm', 'Trừu tượng']

interface Word {
  id: number
  japanese: string
  vietnamese: string
  english: string
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
  source: string
  topic: string
}

function generateWordsForLevel(level: string, baseId: number, topics: string[], count: number): Word[] {
  const words: Word[] = []
  const sampleJapanese = ['例', '文字', '言葉', '単語', '文法', '発音', '意味', '使用', '理解', '習得']
  const sampleVietnamese = ['ví dụ', 'chữ viết', 'từ ngữ', 'đơn từ', 'ngữ pháp', 'phát âm', 'ý nghĩa', 'sử dụng', 'hiểu', 'nắm vững']
  const sampleEnglish = ['example', 'character', 'word', 'vocabulary', 'grammar', 'pronunciation', 'meaning', 'usage', 'understanding', 'mastery']

  for (let i = 0; i < count; i++) {
    const topicIndex = i % topics.length
    const wordIndex = i % Math.min(sampleJapanese.length, 10)

    words.push({
      id: baseId + i,
      japanese: `${sampleJapanese[wordIndex]}${i}`,
      vietnamese: `${sampleVietnamese[wordIndex]} ${i}`,
      english: `${sampleEnglish[wordIndex]} ${i}`,
      level: level as 'N5' | 'N4' | 'N3' | 'N2' | 'N1',
      source: 'MOCK',
      topic: topics[topicIndex],
    })
  }

  return words
}

// 701 words per level = 3505 total (matching user's real DB)
export const LARGE_MOCK_VOCABULARY = {
  N5: generateWordsForLevel('N5', 1, TOPICS_N5, 701),
  N4: generateWordsForLevel('N4', 702, TOPICS_N4, 701),
  N3: generateWordsForLevel('N3', 1403, TOPICS_N3, 701),
  N2: generateWordsForLevel('N2', 2104, TOPICS_N2, 701),
  N1: generateWordsForLevel('N1', 2805, TOPICS_N1, 701),
}

export function getTopicsForLevel(level: string): string[] {
  const topics: Record<string, string[]> = {
    N5: TOPICS_N5,
    N4: TOPICS_N4,
    N3: TOPICS_N3,
    N2: TOPICS_N2,
    N1: TOPICS_N1,
  }
  return topics[level] || []
}

export function getTopicStats(level: string): Record<string, number> {
  const words = LARGE_MOCK_VOCABULARY[level as keyof typeof LARGE_MOCK_VOCABULARY] || []
  const stats: Record<string, number> = {}

  words.forEach(w => {
    stats[w.topic] = (stats[w.topic] || 0) + 1
  })

  return stats
}

export function getWordsForTopic(level: string, topic: string) {
  const words = LARGE_MOCK_VOCABULARY[level as keyof typeof LARGE_MOCK_VOCABULARY] || []
  return words.filter(w => w.topic === topic)
}
