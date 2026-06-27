import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Vocabulary {
  id: number
  japanese: string
  vietnamese: string
  english: string
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
  source: string
  created_at: string
  updated_at: string
}

export async function getRandomVocabulary(level: string): Promise<Vocabulary | null> {
  try {
    const { data, error } = await supabase
      .from('vocabulary')
      .select('*')
      .eq('level', level)
      .order('id', { referencedTable: undefined })
      .limit(1)

    if (error) throw error

    if (!data || data.length === 0) return null
    return data[0] as Vocabulary
  } catch (error) {
    console.error('Error fetching vocabulary:', error)
    return null
  }
}

export async function getLevelStats(): Promise<Record<string, number>> {
  try {
    // Fetch from API endpoint instead of Supabase
    const response = await fetch('/api/stats')
    if (response.ok) {
      const data = await response.json()
      return {
        N5: data.N5 || 0,
        N4: data.N4 || 0,
        N3: data.N3 || 0,
        N2: data.N2 || 0,
        N1: data.N1 || 0,
      }
    }
    throw new Error('Failed to fetch stats')
  } catch (error) {
    console.error('Error fetching stats:', error)
    return { N5: 0, N4: 0, N3: 0, N2: 0, N1: 0 }
  }
}
