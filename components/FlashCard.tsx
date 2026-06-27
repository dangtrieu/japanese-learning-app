'use client'

import { useState, useEffect } from 'react'
import { Vocabulary } from '@/lib/supabase'
import { addBookmark, removeBookmark, isBookmarked, updateReviewCount } from '@/lib/storage'

interface FlashCardProps {
  word: Vocabulary
  onNext: () => void
  onPrev: () => void
  isLoading?: boolean
}

export default function FlashCard({ word, onNext, onPrev, isLoading = false }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)

  // Check if word is bookmarked
  useEffect(() => {
    setBookmarked(isBookmarked(word.japanese))
  }, [word.japanese])

  const handleSpeak = () => {
    // Sử dụng Web Speech API (free, không cần backend)
    if ('speechSynthesis' in window) {
      // Stop any previous speech
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(word.japanese)
      utterance.lang = 'ja-JP' // Japanese language
      utterance.rate = 0.8 // Slower speed for clarity
      utterance.pitch = 1
      utterance.volume = 1

      // Feedback: show speaking state
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => {
        setIsSpeaking(false)
        console.error('TTS Error')
      }

      // Try to use Japanese voice if available
      const voices = window.speechSynthesis.getVoices()
      const japaneseVoice = voices.find(voice => voice.lang.includes('ja-JP'))
      if (japaneseVoice) {
        utterance.voice = japaneseVoice
      }

      window.speechSynthesis.speak(utterance)
    } else {
      alert('Trình duyệt không hỗ trợ text-to-speech. Hãy dùng Chrome, Edge, hoặc Safari.')
    }
  }

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(word.japanese)
      setBookmarked(false)
    } else {
      addBookmark(word)
      setBookmarked(true)
    }
  }

  const handleReview = () => {
    updateReviewCount(word.japanese)
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* FLIP CARD */}
      <div
        onClick={() => setFlipped(!flipped)}
        className={`flip-card ${flipped ? 'flipped' : ''}`}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <div className="text-center">
              <p className="text-sm text-gray-200 mb-4">Nhấn để xem nghĩa</p>
              <p className="text-7xl md:text-8xl font-bold break-words">{word.japanese}</p>
              <p className="text-gray-300 mt-6 text-lg">Level {word.level}</p>
            </div>
          </div>

          <div className="flip-card-back">
            <div className="text-center px-6">
              <p className="text-sm text-gray-200 mb-4">Nghĩa tiếng Việt</p>
              <p className="text-6xl md:text-7xl font-bold break-words mb-6">{word.vietnamese}</p>
              {word.english && <p className="text-gray-300 text-sm">English: {word.english}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* GRAMMAR INFO */}
      <div className="text-center mt-8 text-white">
        <p className="text-lg mb-2">📖 Thông tin từ vựng</p>
        <p className="text-gray-200 mb-1">Kanji/Hiragana: <span className="font-mono text-xl">{word.japanese}</span></p>
        <p className="text-gray-200">Loại: <span className="font-semibold">{word.level}</span></p>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <button
          onClick={handleSpeak}
          disabled={isSpeaking}
          className={`font-bold py-3 px-6 rounded-lg flex items-center gap-2 text-lg transition-all ${
            isSpeaking
              ? 'bg-yellow-500 text-white animate-pulse'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {isSpeaking ? '🔊 Đang đọc...' : '🔊 Đọc Tiếng Nhật'}
        </button>

        <button
          onClick={() => setFlipped(!flipped)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg text-lg"
        >
          {flipped ? '← Xem Kanji' : 'Xem Nghĩa →'}
        </button>

        <button
          onClick={handleBookmark}
          className={`font-bold py-3 px-6 rounded-lg text-lg transition-all ${
            bookmarked
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-gray-500 hover:bg-gray-600 text-white'
          }`}
        >
          {bookmarked ? '❤️ Đã lưu' : '🤍 Lưu từ'}
        </button>
      </div>

      {/* NAVIGATION BUTTONS */}
      <div className="flex flex-wrap justify-center gap-4 mt-6">
        <button
          onClick={onPrev}
          disabled={isLoading}
          className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg text-lg"
        >
          ← Trước
        </button>

        <button
          onClick={onNext}
          disabled={isLoading}
          className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg text-lg"
        >
          Tiếp →
        </button>
      </div>
    </div>
  )
}
