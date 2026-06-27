'use client'

import { useState, useEffect } from 'react'
import { getBookmarkedWords, removeBookmark, getBookmarkStats, BookmarkedWord } from '@/lib/storage'

interface ReviewPageProps {
  onBack?: () => void
}

export default function ReviewPage({ onBack }: ReviewPageProps = {}) {
  const [bookmarks, setBookmarks] = useState<BookmarkedWord[]>([])
  const [stats, setStats] = useState({ total: 0, byLevel: { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 }, totalReviews: 0 })
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const data = getBookmarkedWords()
    setBookmarks(data)
    const statsData = getBookmarkStats()
    setStats({
      total: statsData.total,
      byLevel: statsData.byLevel as { N5: number; N4: number; N3: number; N2: number; N1: number },
      totalReviews: statsData.totalReviews,
    })
    setLoading(false)
  }, [])

  const filteredBookmarks = selectedLevel
    ? bookmarks.filter(b => b.level === selectedLevel)
    : bookmarks

  const handleRemove = (japanese: string) => {
    removeBookmark(japanese)
    setBookmarks(bookmarks.filter(b => b.japanese !== japanese))
    const statsData = getBookmarkStats()
    setStats({
      total: statsData.total,
      byLevel: statsData.byLevel as { N5: number; N4: number; N3: number; N2: number; N1: number },
      totalReviews: statsData.totalReviews,
    })
  }

  if (loading) {
    return (
      <div className="text-center text-white">
        <p className="text-2xl">⏳ Đang tải...</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg mb-6"
        >
          ← Quay lại học
        </button>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">📚 Sổ Ghi Nhớ</h2>
      </div>

      {/* Statistics */}
      <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-white text-4xl font-bold">{stats.total}</p>
            <p className="text-gray-200">Từ đã lưu</p>
          </div>
          <div className="text-center">
            <p className="text-white text-4xl font-bold">{stats.totalReviews}</p>
            <p className="text-gray-200">Lần ôn tập</p>
          </div>
          <div className="text-center">
            <p className="text-white text-4xl font-bold">
              {Math.round((stats.totalReviews / (stats.total || 1)) * 10) / 10}
            </p>
            <p className="text-gray-200">Trung bình/từ</p>
          </div>
        </div>
      </div>

      {/* Level Filter */}
      {stats.total > 0 && (
        <div className="mb-8">
          <p className="text-white font-bold mb-3">Lọc theo cấp độ:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedLevel(null)}
              className={`font-bold py-2 px-4 rounded-lg transition-all ${
                selectedLevel === null
                  ? 'bg-white text-purple-600'
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              Tất cả ({stats.total})
            </button>
            {Object.entries(stats.byLevel).map(([level, count]) => (
              count > 0 && (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`font-bold py-2 px-4 rounded-lg transition-all ${
                    selectedLevel === level
                      ? 'bg-white text-purple-600'
                      : 'bg-gray-600 hover:bg-gray-700 text-white'
                  }`}
                >
                  {level} ({count})
                </button>
              )
            ))}
          </div>
        </div>
      )}

      {/* Vocabulary List */}
      {filteredBookmarks.length === 0 ? (
        <div className="text-center">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-12 shadow-2xl">
            <p className="text-white text-2xl">📭 Chưa lưu từ nào</p>
            <p className="text-gray-200 mt-2">Nhấn 🤍 trên thẻ học để lưu từ khó nhớ</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBookmarks.map((bookmark) => (
            <div
              key={bookmark.japanese}
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-lg p-4 shadow-lg hover:bg-opacity-30 transition-all"
            >
              <div className="mb-3">
                <p className="text-2xl font-bold text-white mb-1">{bookmark.japanese}</p>
                <p className="text-lg text-gray-200">{bookmark.vietnamese}</p>
                {bookmark.english && <p className="text-sm text-gray-300 mt-1">{bookmark.english}</p>}
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <p className="text-gray-300">
                    <span className="font-bold text-yellow-300">{bookmark.level}</span>
                    <span className="text-xs text-gray-400 ml-2">•</span>
                    <span className="text-xs text-blue-300 ml-2">{bookmark.topic}</span>
                  </p>
                  <p className="text-xs text-gray-400">
                    Ôn: <span className="font-bold text-white">{bookmark.reviewCount}</span> lần
                  </p>
                </div>

                <button
                  onClick={() => handleRemove(bookmark.japanese)}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded text-sm"
                >
                  ❌ Xoá
                </button>
              </div>

              {bookmark.lastReviewedAt && (
                <p className="text-xs text-gray-400 mt-2">
                  Lần cuối: {new Date(bookmark.lastReviewedAt).toLocaleDateString('vi-VN')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Export Section */}
      {filteredBookmarks.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              const data = filteredBookmarks.map(b => `${b.japanese}\t${b.vietnamese}\t${b.english}`).join('\n')
              const element = document.createElement('a')
              element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(data))
              element.setAttribute('download', 'vocabulary.txt')
              element.style.display = 'none'
              document.body.appendChild(element)
              element.click()
              document.body.removeChild(element)
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg"
          >
              📥 Tải danh sách
            </button>
          </div>
      )}
    </div>
  )
}
