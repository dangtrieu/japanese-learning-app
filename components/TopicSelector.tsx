'use client'

import { useState, useEffect } from 'react'

interface Topic {
  name: string
  count: number
}

interface TopicSelectorProps {
  level: string
  onSelectTopic: (topic: string) => void
  onBack: () => void
}

export default function TopicSelector({ level, onSelectTopic, onBack }: TopicSelectorProps) {
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTopics()
  }, [level])

  const fetchTopics = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/topics?level=${level}`)
      if (response.ok) {
        const data = await response.json()
        setTopics(data.topics)
      }
    } catch (error) {
      console.error('Error fetching topics:', error)
    } finally {
      setLoading(false)
    }
  }

  const getLevelColor = (lv: string): string => {
    const colors: Record<string, string> = {
      N5: 'from-green-500 to-green-600',
      N4: 'from-blue-500 to-blue-600',
      N3: 'from-yellow-500 to-yellow-600',
      N2: 'from-orange-500 to-orange-600',
      N1: 'from-red-500 to-red-600',
    }
    return colors[lv] || 'from-purple-500 to-purple-600'
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-2">
              📚 Chọn Chủ Đề Học - Level {level}
            </h2>
            <p className="text-white text-opacity-90">
              Chọn chủ đề để bắt đầu học từ vựng
            </p>
          </div>
          <button
            onClick={onBack}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-bold py-2 px-4 rounded-lg transition-all"
          >
            ← Quay lại
          </button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p className="text-white text-lg">Đang tải chủ đề...</p>
          </div>
        ) : (
          <>
            {/* Topics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topics.map((topic) => (
                <button
                  key={topic.name}
                  onClick={() => onSelectTopic(topic.name)}
                  className="bg-white bg-opacity-10 hover:bg-opacity-20 border-2 border-white border-opacity-30 hover:border-opacity-50 rounded-xl p-6 transition-all transform hover:scale-105 cursor-pointer text-left group"
                >
                  {/* Topic Name */}
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-yellow-300 transition-colors">
                    {topic.name}
                  </h3>

                  {/* Word Count Badge */}
                  <div className="flex items-center gap-2">
                    <div className={`bg-gradient-to-r ${getLevelColor(level)} text-white font-bold py-2 px-4 rounded-lg text-sm`}>
                      📖 {topic.count} từ
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-4 w-full bg-white bg-opacity-10 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${getLevelColor(level)} h-2 rounded-full transition-all`}
                      style={{ width: '100%' }}
                    ></div>
                  </div>

                  {/* Start Button */}
                  <button
                    onClick={() => onSelectTopic(topic.name)}
                    className={`mt-4 w-full bg-gradient-to-r ${getLevelColor(level)} text-white font-bold py-2 px-4 rounded-lg hover:shadow-lg transition-all`}
                  >
                    Bắt đầu học →
                  </button>
                </button>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8 bg-white bg-opacity-10 rounded-xl p-4 text-center">
              <p className="text-white text-lg font-semibold">
                ✅ {topics.length} chủ đề • Tổng {topics.reduce((sum, t) => sum + t.count, 0)} từ
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
