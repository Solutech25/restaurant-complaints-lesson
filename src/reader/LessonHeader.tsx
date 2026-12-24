import { motion } from 'motion/react';
import { lesson, links, slides } from '../content/lesson.ts';
import { useLesson } from '../state/LessonContext.tsx';

export function LessonHeader() {
  const { index } = useLesson();
  return (
    <div className="lesson-header">
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumb">
          <li><a href={links.home}>Home</a></li>
          <li><a href={links.materials}>Free English Materials</a></li>
          <li aria-current="page">{lesson.unit}</li>
        </ol>
      </nav>
      <h1>{lesson.title}<span>: {lesson.level} English lesson</span></h1>
      <div className="lesson-progress" role="progressbar" aria-label="Lesson progress" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={index + 1}>
        <motion.i animate={{ scaleX: (index + 1) / slides.length }} initial={false} transition={{ type: 'spring', stiffness: 120, damping: 22 }} />
      </div>
    </div>
  );
}
