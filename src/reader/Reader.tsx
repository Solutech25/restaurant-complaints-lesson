import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { slides } from '../content/lesson.ts';
import { Cover } from '../slides/Cover.tsx';
import { NewLanguage } from '../slides/NewLanguage.tsx';
import { Practice } from '../slides/Practice.tsx';
import { VideoLesson } from '../slides/VideoLesson.tsx';
import { Vocabulary } from '../slides/Vocabulary.tsx';
import { WarmUp } from '../slides/WarmUp.tsx';
import { useLesson } from '../state/LessonContext.tsx';
import { CheckDialog } from './CheckDialog.tsx';
import { DrawingLayer } from './DrawingLayer.tsx';
import { LessonHeader } from './LessonHeader.tsx';
import { SlideNav } from './SlideNav.tsx';
import { TopBar } from './TopBar.tsx';
import './reader.css';

function renderSlide(id: string) {
  switch (id) {
    case 'cover': return <Cover />;
    case 'warm-up': return <WarmUp />;
    case 'video': return <VideoLesson initialMode="watch" />;
    case 'video-quiz': return <VideoLesson initialMode="quiz" />;
    case 'vocabulary': return <Vocabulary />;
    case 'new-language': return <NewLanguage />;
    default: return <Practice />;
  }
}

const slideMotion = {
  enter: (direction: number) => ({ opacity: 0, x: 70 * direction }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: -50 * direction }),
};

export function Reader() {
  const { index, direction, next, previous } = useLesson();
  const [navOpen, setNavOpen] = useState(() => window.innerWidth >= 1240);
  const [checkOpen, setCheckOpen] = useState(false);
  const [drawing, setDrawing] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const slide = slides[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (target.closest('input, textarea, dialog, [data-arrow-keys]')) return;
      if (event.key === 'ArrowRight' || event.key === 'PageDown') next();
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') previous();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, previous]);

  // On small screens the slide list is a drawer: close it after a choice.
  const closeDrawer = useCallback(() => {
    if (window.innerWidth < 1080) setNavOpen(false);
  }, []);

  return (
    <div className="reader" data-nav={navOpen ? 'open' : 'closed'}>
      <TopBar
        onOpenCheck={() => setCheckOpen(true)}
        onToggleNav={() => setNavOpen((o) => !o)}
        navOpen={navOpen}
        drawing={drawing}
        onToggleDrawing={() => setDrawing((d) => !d)}
      />

      <main className="reader-main">
        <LessonHeader />
        <div className="stage gingham" ref={stageRef} data-slide={slide.id}>
          <AnimatePresence mode="wait" custom={direction} initial={false} onExitComplete={() => stageRef.current?.scrollTo(0, 0)}>
            <motion.section
              key={slide.id}
              className="slide"
              aria-label={`Slide ${index + 1}: ${slide.title}`}
              custom={direction}
              variants={slideMotion}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {renderSlide(slide.id)}
              <DrawingLayer slideId={slide.id} active={drawing} onClose={() => setDrawing(false)} />
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      <SlideNav open={navOpen} onToggle={() => setNavOpen((o) => !o)} onNavigate={closeDrawer} />
      {navOpen && <button type="button" className="nav-scrim" aria-label="Close slide navigation" onClick={() => setNavOpen(false)} />}
      <CheckDialog open={checkOpen} onClose={() => setCheckOpen(false)} />
    </div>
  );
}
