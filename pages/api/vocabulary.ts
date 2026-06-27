import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { lesson } = req.query

  if (!lesson || typeof lesson !== 'string') {
    return res.status(400).json({ error: 'Lesson is required' })
  }

  const lessonNum = parseInt(lesson)
  if (isNaN(lessonNum) || lessonNum < 1 || lessonNum > 50) {
    return res.status(400).json({ error: 'Invalid lesson number (1-50)' })
  }

  try {
    // Query vocabulary from Supabase by lesson
    const { data, error } = await supabase
      .from('vocabulary')
      .select('*')
      .eq('lesson', lessonNum)
      .order('japanese')

    if (error || !data || data.length === 0) {
      return res.status(404).json({ error: 'No vocabulary found for this lesson' })
    }

    res.status(200).json({
      success: true,
      lesson: lessonNum,
      words: data,
      total_words: data.length,
    })
  } catch (error) {
    console.error('Error fetching vocabulary:', error)
    res.status(500).json({ error: 'Failed to fetch vocabulary' })
  }
}
