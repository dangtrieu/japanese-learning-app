import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { level } = req.query;

    if (!level) {
      return res.status(400).json({ error: 'Level required' });
    }

    // Get distinct lessons for this level with word counts
    const { data, error } = await supabase
      .from('vocabulary')
      .select('lesson, level, japanese')
      .eq('level', level)
      .order('lesson');

    if (error) throw error;

    // Group by lesson and count
    const lessonMap = new Map();
    data?.forEach((word) => {
      if (!lessonMap.has(word.lesson)) {
        lessonMap.set(word.lesson, {
          lesson: word.lesson,
          level: word.level,
          word_count: 0,
        });
      }
      lessonMap.get(word.lesson).word_count += 1;
    });

    const lessons = Array.from(lessonMap.values()).sort(
      (a, b) => a.lesson - b.lesson
    );

    res.status(200).json({
      success: true,
      level,
      lessons,
      total_lessons: lessons.length,
    });
  } catch (error: any) {
    console.error('Lessons API error:', error);
    res.status(500).json({
      error: 'Failed to fetch lessons',
      details: error?.message || 'Unknown error',
    });
  }
}
