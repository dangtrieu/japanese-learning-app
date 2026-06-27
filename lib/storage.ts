// Local storage management for bookmarked vocabulary

export interface BookmarkedWord {
  id: number
  japanese: string
  vietnamese: string
  english: string
  level: string
  topic: string  // Remember which topic this word came from
  bookmarkedAt: string
  reviewCount: number
  lastReviewedAt?: string
}

const STORAGE_KEY = 'japanese_learning_bookmarks'

export function getBookmarkedWords(): BookmarkedWord[] {
  if (typeof window === 'undefined') return []

  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error reading bookmarks:', error)
    return []
  }
}

export function addBookmark(word: any): BookmarkedWord {
  const bookmarks = getBookmarkedWords()

  // Check if already bookmarked
  const existing = bookmarks.find(b => b.japanese === word.japanese)
  if (existing) {
    return existing
  }

  const newBookmark: BookmarkedWord = {
    id: word.id,
    japanese: word.japanese,
    vietnamese: word.vietnamese,
    english: word.english || '',
    level: word.level,
    topic: word.topic || 'Không xác định',  // Track which topic this word came from
    bookmarkedAt: new Date().toISOString(),
    reviewCount: 0,
    lastReviewedAt: undefined,
  }

  bookmarks.push(newBookmark)
  saveBookmarks(bookmarks)

  return newBookmark
}

export function removeBookmark(japanese: string): void {
  const bookmarks = getBookmarkedWords()
  const filtered = bookmarks.filter(b => b.japanese !== japanese)
  saveBookmarks(filtered)
}

export function isBookmarked(japanese: string): boolean {
  const bookmarks = getBookmarkedWords()
  return bookmarks.some(b => b.japanese === japanese)
}

export function updateReviewCount(japanese: string): void {
  const bookmarks = getBookmarkedWords()
  const bookmark = bookmarks.find(b => b.japanese === japanese)

  if (bookmark) {
    bookmark.reviewCount++
    bookmark.lastReviewedAt = new Date().toISOString()
    saveBookmarks(bookmarks)
  }
}

export function getBookmarkStats() {
  const bookmarks = getBookmarkedWords()

  const byLevel: Record<string, number> = {
    N5: 0,
    N4: 0,
    N3: 0,
    N2: 0,
    N1: 0,
  }

  bookmarks.forEach(b => {
    if (b.level in byLevel) {
      byLevel[b.level]++
    }
  })

  return {
    total: bookmarks.length,
    byLevel,
    totalReviews: bookmarks.reduce((sum, b) => sum + b.reviewCount, 0),
  }
}

function saveBookmarks(bookmarks: BookmarkedWord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
  } catch (error) {
    console.error('Error saving bookmarks:', error)
  }
}
