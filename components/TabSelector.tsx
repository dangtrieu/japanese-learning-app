'use client'

import { useState, useEffect } from 'react'
import { getLevelStats } from '@/lib/supabase'

interface TabSelectorProps {
  activeLevel: string
  onLevelChange: (level: string) => void
}

export default function TabSelector({ activeLevel, onLevelChange }: TabSelectorProps) {
  const [stats, setStats] = useState<Record<string, number>>({
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      const data = await getLevelStats()
      setStats(data)
      setLoading(false)
    }
    loadStats()
  }, [])

  const levels = ['N5', 'N4', 'N3', 'N2', 'N1']
  const colors: Record<string, string> = {
    N5: 'bg-green-500 hover:bg-green-600',
    N4: 'bg-blue-500 hover:bg-blue-600',
    N3: 'bg-yellow-500 hover:bg-yellow-600',
    N2: 'bg-orange-500 hover:bg-orange-600',
    N1: 'bg-red-500 hover:bg-red-600',
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-2xl">
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-6 text-center">📚 Chọn Cấp Độ JLPT</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => onLevelChange(level)}
              className={`
                ${colors[level]}
                ${activeLevel === level ? 'ring-4 ring-white scale-105' : 'scale-100'}
                text-white font-bold py-4 md:py-6 px-4 md:px-6 rounded-lg
                transition-all duration-300 text-center transform
              `}
            >
              <div className="text-2xl md:text-3xl mb-2">{level}</div>
              <div className="text-xs md:text-sm">
                {loading ? '...' : `${stats[level]} từ`}
              </div>
              <div className="text-xs text-gray-200 mt-1">
                {level === 'N5' && 'Sơ cấp'}
                {level === 'N4' && 'Cơ bản'}
                {level === 'N3' && 'Trung cấp'}
                {level === 'N2' && 'Nâng cao'}
                {level === 'N1' && 'Cao cấp'}
              </div>
            </button>
          ))}
        </div>

        {!loading && (
          <div className="mt-6 pt-6 border-t border-white border-opacity-30">
            <p className="text-white text-center text-sm md:text-base">
              📊 Tổng cộng: <span className="font-bold text-lg">
                {Object.values(stats).reduce((a, b) => a + b, 0)}
              </span> từ vựng
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
