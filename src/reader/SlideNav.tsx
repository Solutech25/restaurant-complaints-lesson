import { Check, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { lesson, links, slides } from '../content/lesson.ts';
import { activities, useLesson } from '../state/LessonContext.tsx';

interface Props {
  open: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

export function SlideNav({ open, onToggle, onNavigate }: Props) {
  const { index, goTo, solved } = useLesson();
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  return (
    <aside className="slide-nav" aria-label="Slide navigation">
      <div className="slide-nav-head">
        <button type="button" className="icon-button" onClick={onToggle} aria-expanded={open} aria-label={open ? 'Collapse slide navigation' : 'Expand slide navigation'}>
          {open ? <PanelRightClose size={20} /> : <PanelRightOpen size={20} />}
        </button>
        <div className="slide-nav-title">
          <span>{lesson.level}</span>
          <strong>Slide navigation</strong>
        </div>
      </div>

      <ol className="slide-list">
        {slides.map((slide, i) => {
          const activity = activities.find((a) => a.slide === i);
          const count = activity ? Math.min(activity.total, solved[activity.id] ?? 0) : 0;
          const complete = activity && count === activity.total;
          return (
            <li key={slide.id}>
              <button
                ref={i === index ? activeRef : undefined}
                type="button"
                className="slide-link"
                aria-current={i === index ? 'step' : undefined}
                title={slide.title}
                onClick={() => {
                  goTo(i);
                  onNavigate();
                }}
              >
                {i === index && <motion.span layoutId="slide-link-active" className="slide-link-active" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="slide-link-number">{complete ? <Check size={17} strokeWidth={3} aria-label="Complete" /> : String(i + 1).padStart(2, '0')}</span>
                <span className="slide-link-text">
                  <small>Slide {i + 1}{activity && <em>{count}/{activity.total}</em>}</small>
                  <span>{slide.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="slide-nav-foot">
        <a className="button is-primary" href={links.trial}>Book a free trial class</a>
        <a className="button is-quiet" href={links.advisor}>Talk to an advisor</a>
      </div>
    </aside>
  );
}
