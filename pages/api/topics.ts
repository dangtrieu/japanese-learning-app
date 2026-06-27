import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { level } = req.query

  if (!level || typeof level !== 'string') {
    return res.status(400).json({ error: 'Level is required' })
  }

  if (!['N1', 'N2', 'N3', 'N4', 'N5'].includes(level)) {
    return res.status(400).json({ error: 'Invalid level' })
  }

  try {
    // Get all distinct topics for this level from Supabase
    const { data, error } = await supabase
      .from('vocabulary')
      .select('topic')
      .eq('level', level)

    if (error) {
      console.error('Error fetching topics:', error)
      return res.status(500).json({ error: 'Failed to fetch topics' })
    }

    // Count words per topic
    const topicMap = new Map<string, number>()
    data?.forEach((row: any) => {
      if (row.topic) {
        topicMap.set(row.topic, (topicMap.get(row.topic) || 0) + 1)
      }
    })

    // Format response
    const topicList = Array.from(topicMap.entries())
      .map(([name, count]) => ({
        name,
        count,
      }))
      .sort((a, b) => a.name.localeCompare(b.name))

    res.status(200).json({
      level,
      topics: topicList,
      total: Array.from(topicMap.values()).reduce((a, b) => a + b, 0),
    })
  } catch (error) {
    console.error('Error fetching topics:', error)
    res.status(500).json({ error: 'Failed to fetch topics' })
  }
}
