import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Guest, Waiter } from '../art/People.tsx';
import { Finish } from '../components/Finish.tsx';
import { ScoreBar } from '../components/ScoreBar.tsx';
import { Segmented } from '../components/Segmented.tsx';
import { SlideTitle } from '../components/SlideTitle.tsx';
import { video, videoQuestions } from '../content/lesson.ts';
import { sfx } from '../lib/sfx.ts';
import { formatTime } from '../lib/useTimer.ts';
import { useYouTube } from '../lib/useYouTube.ts';
import { useLesson } from '../state/LessonContext.tsx';
import { QuestionTicket } from './video/QuestionTicket.tsx';
import { TicketRail } from './video/TicketRail.tsx';
import { Transcript } from './video/Transcript.tsx';
import './video-lesson.css';

type Mode = 'watch' | 'quiz';
type Outcome = 'solved' | 'revealed';

const copy: Record<Mode, { title: string; text: string }> = {
  watch: { title: "Let's watch a video", text: 'A guest has a problem with a meal. Listen to the conversation, then choose any line to hear it again.' },
  quiz: { title: "Let's do the quiz", text: 'Play the video. It stops by itself when there is a question for you.' },
};

/** One player for both video slides: "Watch" shows the transcript, "Quiz" stops at each question. */
export function VideoLesson({ initialMode }: { initialMode: Mode }) {
  const { reportSolved } = useLesson();
  const host = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const { status, playing, time, play, pause, seek, setRate } = useYouTube(host, video.youtubeId);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [started, setStarted] = useState(false);
  const [slow, setSlow] = useState(false);
  const [outcomes, setOutcomes] = useState<Record<string, Outcome>>({});
  const [mistakes, setMistakes] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  const question = videoQuestions.find((q) => q.id === openId);
  const done = Object.keys(outcomes).length;
  const solved = useMemo(() => Object.values(outcomes).filter((o) => o === 'solved').length, [outcomes]);
  const finished = done === videoQuestions.length;

  useEffect(() => {
    if (!playing) return;
    if (mode === 'quiz' && !openId) {
      const due = videoQuestions.find((q) => !outcomes[q.id] && time >= q.at);
      if (due) {
        pause();
        sfx.tap();
        setOpenId(due.id);
        return;
      }
    }
    if (time >= video.dialogueEnd) pause();
  }, [playing, time, mode, openId, outcomes, pause]);

  useEffect(() => {
    if (solved) reportSolved('video', solved);
  }, [solved, reportSolved]);

  const start = () => {
    setStarted(true);
    if (time >= video.dialogueEnd - 0.2) seek(0);
    play();
  };

  const playFrom = (seconds: number) => {
    setStarted(true);
    seek(seconds);
    play();
  };

  const restart = () => {
    setOutcomes({});
    setMistakes(0);
    setOpenId(null);
    playFrom(0);
  };

  const continueVideo = () => {
    setOpenId(null);
    if (finished) return;
    playerRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    start();
  };

  const settle = (outcome: Outcome) => {
    if (!question) return;
    if (outcome === 'solved') sfx.bell();
    setOutcomes((o) => ({ ...o, [question.id]: outcome }));
  };

  return (
    <div className="slide-body video-lesson">
      <div className="video-top">
        <SlideTitle title={copy[mode].title}>{copy[mode].text}</SlideTitle>
        <Segmented
          label="Video mode"
          value={mode}
          options={[{ value: 'watch', label: 'Watch' }, { value: 'quiz', label: 'Quiz' }]}
          onChange={(m) => { setMode(m); setOpenId(null); }}
        />
      </div>

      {mode === 'quiz' && (
        <ScoreBar done={done} total={videoQuestions.length} correct={solved} mistakes={mistakes}>
          <button type="button" className="button is-quiet" onClick={restart}><RotateCcw size={17} aria-hidden /> Restart</button>
        </ScoreBar>
      )}

      <div className="video-layout">
        <div className="player" ref={playerRef}>
          <div className="player-screen">
            <div ref={host} className="player-host" />
            {(!started || status === 'failed') && (
              <Poster failed={status === 'failed'} loading={status === 'loading'} quiz={mode === 'quiz'} onPlay={start} />
            )}
          </div>

          <div className="player-controls">
            <button type="button" className="player-play" aria-label={playing ? 'Pause' : 'Play'} disabled={status !== 'ready' || Boolean(question)} onClick={() => (playing ? pause() : start())}>
              {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>
            <div className="timeline">
              <input
                type="range" min={0} max={video.dialogueEnd} step={0.1} value={Math.min(time, video.dialogueEnd)} aria-label="Video position" aria-valuetext={formatTime(time)}
                disabled={status !== 'ready'} style={{ '--played': `${Math.min(100, (time / video.dialogueEnd) * 100)}%` } as CSSProperties}
                onChange={(e) => { setOpenId(null); seek(Number(e.target.value)); }}
              />
              {mode === 'quiz' && videoQuestions.map((q, i) => (
                <button
                  key={q.id} type="button" className="marker" data-outcome={outcomes[q.id]} style={{ left: `${(q.at / video.dialogueEnd) * 100}%` }} title={`Question ${i + 1}`}
                  aria-label={`Open question ${i + 1}`} onClick={() => { pause(); setOpenId(q.id); }}
                />
              ))}
            </div>
            <span className="player-time">{formatTime(Math.min(time, video.dialogueEnd))} / {formatTime(video.dialogueEnd)}</span>
            <button type="button" className="player-rate" aria-pressed={slow} title="Play slowly" onClick={() => { setRate(slow ? 1 : 0.75); setSlow(!slow); }}>{slow ? '0.75x' : '1x'}</button>
          </div>
          <p className="player-credit">Video: “{video.title}” by <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noreferrer">{video.channel}</a></p>
        </div>

        <div className="video-side">
          {mode === 'watch' && <Transcript time={time} started={started} onSelect={playFrom} />}
          {mode === 'quiz' && (question ? (
            <QuestionTicket
              key={question.id}
              question={question}
              number={videoQuestions.indexOf(question) + 1}
              outcome={outcomes[question.id]}
              isLast={finished}
              onMistake={() => { sfx.miss(); setMistakes((m) => m + 1); }}
              onSettle={settle}
              onReplay={status === 'ready' ? () => { setOpenId(null); playFrom(question.replayFrom); } : undefined}
              onContinue={continueVideo}
            />
          ) : (
            <TicketRail outcomes={outcomes} playing={playing} time={time} onOpen={(id) => { pause(); setOpenId(id); }} />
          ))}
        </div>
      </div>

      {mode === 'quiz' && finished && !question && <Finish solved={solved} total={videoQuestions.length} mistakes={mistakes} onRestart={restart} />}
    </div>
  );
}

function Poster({ failed, loading, quiz, onPlay }: { failed: boolean; loading: boolean; quiz: boolean; onPlay: () => void }) {
  return (
    <div className="poster gingham">
      <div className="poster-person is-waiter"><Waiter mood="sorry" talking={false} /></div>
      <div className="poster-person is-guest"><Guest mood="upset" talking={false} /></div>
      {failed ? (
        <p className="poster-message">The video did not load. Check your connection and reload the page.{quiz && ' You can still open the questions.'}</p>
      ) : (
        <button type="button" className="poster-play" onClick={onPlay} disabled={loading}>
          <span><Play size={34} fill="currentColor" aria-hidden /></span>
          {loading ? 'Loading the video' : 'Play the video'}
        </button>
      )}
    </div>
  );
}
