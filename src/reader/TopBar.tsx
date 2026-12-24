import { ChevronLeft, ChevronRight, EllipsisVertical, Lightbulb, Maximize, Menu, Minimize, Moon, PenLine, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { links, slides } from '../content/lesson.ts';
import { useLesson } from '../state/LessonContext.tsx';
import { Money } from '../components/Money.tsx';
import { Logo } from './Logo.tsx';

interface Props {
  navOpen: boolean;
  drawing: boolean;
  onToggleNav: () => void;
  onToggleDrawing: () => void;
  onOpenCheck: () => void;
}

export function TopBar({ navOpen, drawing, onToggleNav, onToggleDrawing, onOpenCheck }: Props) {
  const { index, next, previous, amountDue } = useLesson();

  return (
    <header className="topbar">
      <a className="brand" href={links.home}>
        <Logo />
        <span>Boston English Center</span>
      </a>

      <nav className="pager" aria-label="Slides">
        <button type="button" className="pager-button" onClick={previous} disabled={index === 0}>
          <ChevronLeft size={18} aria-hidden /> <span>Previous</span>
        </button>
        <span className="pager-count" aria-live="polite">
          <span className="sr-only">Slide </span>
          {String(index + 1).padStart(2, '0')} <i>/</i> {String(slides.length).padStart(2, '0')}
        </span>
        <button type="button" className="pager-button is-next" onClick={next} disabled={index === slides.length - 1}>
          <span>Next slide</span> <ChevronRight size={18} aria-hidden />
        </button>
      </nav>

      <div className="topbar-end">
        <button type="button" className="check-button" onClick={onOpenCheck} title="Solve questions to remove them from the bill">
          <span className="check-button-label">Your bill</span>
          <Money amount={amountDue} />
        </button>
        <Tools drawing={drawing} onToggleDrawing={onToggleDrawing} />
        <button type="button" className="icon-button nav-toggle" onClick={onToggleNav} aria-expanded={navOpen} aria-label="Slide navigation">
          {navOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

function Tools({ drawing, onToggleDrawing }: Pick<Props, 'drawing' | 'onToggleDrawing'>) {
  const { index, theme, toggleTheme, soundOn, toggleSound } = useLesson();
  const [open, setOpen] = useState(false);
  const [cueOpen, setCueOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    const onPointer = (event: PointerEvent) => {
      if (ref.current?.contains(event.target as Node)) return;
      setOpen(false);
      setCueOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      setCueOpen(false);
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  };

  const tools = [
    { label: drawing ? 'Stop drawing' : 'Draw on the slide', icon: PenLine, onClick: onToggleDrawing, pressed: drawing },
    { label: soundOn ? 'Mute sound effects' : 'Turn on sound effects', icon: soundOn ? Volume2 : VolumeX, onClick: toggleSound },
    { label: theme === 'dark' ? 'Light mode' : 'Dark mode', icon: theme === 'dark' ? Sun : Moon, onClick: toggleTheme },
    { label: fullscreen ? 'Exit fullscreen' : 'Fullscreen', icon: fullscreen ? Minimize : Maximize, onClick: toggleFullscreen },
  ];

  return (
    <div className="tools" ref={ref}>
      <button type="button" className="icon-button tools-more" aria-label="Reader tools" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <EllipsisVertical size={20} />
      </button>
      <div className="tools-list" data-open={open} role="group" aria-label="Reader tools">
        {tools.map(({ label, icon: Icon, onClick, pressed }) => (
          <button key={label} type="button" className="icon-button" title={label} aria-label={label} aria-pressed={pressed} onClick={onClick}>
            <Icon size={19} />
          </button>
        ))}
        <button type="button" className="icon-button cue-button" title="Teacher cue" aria-label="Teacher cue" aria-expanded={cueOpen} onClick={() => setCueOpen((o) => !o)}>
          <Lightbulb size={19} />
        </button>
      </div>
      <AnimatePresence>
        {cueOpen && (
          <motion.aside
            className="cue"
            aria-label="Teacher cue"
            initial={{ opacity: 0, y: -10, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
          >
            <strong>Teacher cue</strong>
            <p>{slides[index].cue}</p>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
