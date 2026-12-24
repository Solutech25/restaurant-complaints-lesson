import { MotionConfig } from 'motion/react';
import { Reader } from './reader/Reader.tsx';
import { LessonProvider } from './state/LessonContext.tsx';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LessonProvider>
        <Reader />
      </LessonProvider>
    </MotionConfig>
  );
}
