import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Count words for each level from Supabase
    const levels = ['N5', 'N4', 'N3', 'N2', 'N1']
    const stats: Record<string, number> = {}

    for (const level of levels) {
      const { count, error } = await supabase
        .from('vocabulary')
        .select('*', { count: 'exact', head: true })
        .eq('level', level)

      if (error) {
        console.error(`Error counting ${level}:`, error)
        stats[level] = 0
      } else {
        stats[level] = count || 0
      }
    }

    const total = Object.values(stats).reduce((a, b) => a + b, 0)

    res.status(200).json({
      ...stats,
      total,
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
}
