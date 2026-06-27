// Vocabulary cache & batch loader
// Tải 50 từ cùng 1 lúc + tránh trùng lặp

export interface VocabCache {
  [level: string]: {
    words: any[]
    currentIndex: number
    seen: Set<string>
  }
}

const cache: VocabCache = {
  N5: { words: [], currentIndex: 0, seen: new Set() },
  N4: { words: [], currentIndex: 0, seen: new Set() },
  N3: { words: [], currentIndex: 0, seen: new Set() },
  N2: { words: [], currentIndex: 0, seen: new Set() },
  N1: { words: [], currentIndex: 0, seen: new Set() },
}

let isLoading = false

export async function getNextVocabulary(level: string) {
  // Nếu còn từ trong cache, trả về từ kế tiếp
  if (cache[level].words.length > 0 && cache[level].currentIndex < cache[level].words.length) {
    const word = cache[level].words[cache[level].currentIndex]
    cache[level].seen.add(word.japanese)
    cache[level].currentIndex++
    return word
  }

  // Nếu hết từ, load batch tiếp
  if (!isLoading) {
    await loadVocabularyBatch(level)
  }

  // Trả về từ đầu tiên của batch mới
  if (cache[level].words.length > 0) {
    const word = cache[level].words[cache[level].currentIndex]
    cache[level].seen.add(word.japanese)
    cache[level].currentIndex++
    return word
  }

  return null
}

async function loadVocabularyBatch(level: string) {
  isLoading = true
  try {
    // Tải 50 từ cùng lúc
    const responses = await Promise.all(
      Array.from({ length: 50 }, () =>
        fetch(`/api/vocabulary?level=${level}`)
          .then(res => res.json())
          .catch(() => null)
      )
    )

    // Filter out nulls và duplicates
    const words = responses
      .filter(w => w && !cache[level].seen.has(w.japanese))
      .slice(0, 50)

    // Reset cache cho level này
    cache[level].words = words
    cache[level].currentIndex = 0

  } catch (error) {
    console.error('Error loading vocabulary batch:', error)
  } finally {
    isLoading = false
  }
}

export function resetCache(level?: string) {
  if (level) {
    cache[level].words = []
    cache[level].currentIndex = 0
    cache[level].seen.clear()
  } else {
    // Reset all
    Object.keys(cache).forEach(key => {
      cache[key].words = []
      cache[key].currentIndex = 0
      cache[key].seen.clear()
    })
  }
}

export function getCacheStats(level: string) {
  return {
    totalLoaded: cache[level].words.length,
    currentIndex: cache[level].currentIndex,
    seenCount: cache[level].seen.size,
  }
}

export function clearSeenWords(level: string) {
  cache[level].seen.clear()
}
