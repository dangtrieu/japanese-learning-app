'use client'

import { useState, useEffect } from 'react'
import TabSelector from '@/components/TabSelector'
import LessonSelector from '@/components/LessonSelector'
import FlashCard from '@/components/FlashCard'
import ReviewPage from '@/components/ReviewPage'

interface Word {
  id: number
  japanese: string
  vietnamese: string
  english: string
  level: string
  lesson: number
}

type PageType = 'learn' | 'review'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageType>('learn')
  const [activeLevel, setActiveLevel] = useState('N5')
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null)
  const [words, setWords] = useState<Word[]>([])
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch words when lesson is selected
  useEffect(() => {
    if (selectedLesson !== null) {
      fetchWords(selectedLesson)
    }
  }, [selectedLesson])

  // Reset when changing level
  useEffect(() => {
    setSelectedLesson(null)
    setCurrentWordIndex(0)
    setWords([])
  }, [activeLevel])

  const fetchWords = async (lesson: number) => {
    try {
      setLoading(true)
      setError('')
      const response = await fetch(`/api/vocabulary?lesson=${lesson}`)
      const data = await response.json()

      if (data.success && data.words) {
        setWords(data.words)
        setCurrentWordIndex(0)
      } else {
        setError('Failed to load vocabulary')
      }
    } catch (err) {
      setError('Error loading vocabulary')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleNext = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1)
    }
  }

  const handleBackToLessons = () => {
    setSelectedLesson(null)
    setCurrentWordIndex(0)
  }

  const currentWord = words[currentWordIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-blue-600 text-center">
            🎌 Minna no Nihongo Learning
          </h1>
          <p className="text-center text-gray-600 text-sm mt-1">
            50 Lessons | N5-N4 Vocabulary
          </p>
        </div>
      </div>

      {/* Page Selector */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex justify-center gap-4">
        <button
          onClick={() => setCurrentPage('learn')}
          className={`px-8 py-3 rounded-lg font-bold text-lg transition-all ${
            currentPage === 'learn'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50'
          }`}
        >
          📖 Học
        </button>
        <button
          onClick={() => setCurrentPage('review')}
          className={`px-8 py-3 rounded-lg font-bold text-lg transition-all ${
            currentPage === 'review'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50'
          }`}
        >
          📚 Ôn Tập
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        {currentPage === 'learn' ? (
          <div>
            {/* Level Selector */}
            <div className="flex gap-2 justify-center mb-8">
              {['N5', 'N4'].map((level) => (
                <button
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    activeLevel === level
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            {/* Content Area */}
            {selectedLesson === null ? (
              <div className="bg-white rounded-xl shadow-lg p-8">
                <LessonSelector
                  level={activeLevel}
                  onSelectLesson={(lesson) => setSelectedLesson(lesson)}
                />
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-8">
                {/* Lesson Header */}
                <div className="mb-6">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">
                      Bài {selectedLesson} - {words.length} từ
                    </h2>
                    <button
                      onClick={handleBackToLessons}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold transition"
                    >
                      ← Quay lại
                    </button>
                  </div>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{
                        width: `${
                          words.length > 0
                            ? ((currentWordIndex + 1) / words.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Từ {currentWordIndex + 1} / {words.length}
                  </p>
                </div>

                {/* Flashcard */}
                {loading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                  </div>
                ) : error ? (
                  <div className="text-red-500 text-center py-4">{error}</div>
                ) : currentWord ? (
                  <div>
                    <FlashCard
                      word={currentWord as any}
                      onNext={handleNext}
                      onPrev={handlePrev}
                    />

                    {/* Navigation Buttons */}
                    <div className="flex gap-4 justify-center mt-8">
                      <button
                        onClick={handlePrev}
                        disabled={currentWordIndex === 0}
                        className="px-6 py-3 bg-gray-400 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-500 transition"
                      >
                        ← Trước
                      </button>
                      <button
                        onClick={handleNext}
                        disabled={currentWordIndex === words.length - 1}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition"
                      >
                        Tiếp →
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <ReviewPage />
          </div>
        )}
      </div>
    </div>
  )
}
