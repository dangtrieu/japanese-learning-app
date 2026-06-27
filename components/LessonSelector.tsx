import { useEffect, useState } from 'react';

interface Lesson {
  lesson: number;
  level: string;
  word_count: number;
}

interface LessonSelectorProps {
  level: string;
  onSelectLesson: (lesson: number) => void;
}

export default function LessonSelector({
  level,
  onSelectLesson,
}: LessonSelectorProps) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/lessons?level=${level}`);
        const data = await response.json();

        if (data.success) {
          setLessons(data.lessons);
        } else {
          setError('Failed to load lessons');
        }
      } catch (err) {
        setError('Error loading lessons');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [level]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center py-4">{error}</div>;
  }

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {level} - Chọn Bài Học
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {lessons.map((lesson) => (
          <button
            key={lesson.lesson}
            onClick={() => onSelectLesson(lesson.lesson)}
            className="p-4 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            <div className="text-lg font-bold">Bài {lesson.lesson}</div>
            <div className="text-sm opacity-90">{lesson.word_count} từ</div>
          </button>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-center text-sm text-gray-700">
          📚 {level}: {lessons.length} bài học
        </p>
      </div>
    </div>
  );
}
