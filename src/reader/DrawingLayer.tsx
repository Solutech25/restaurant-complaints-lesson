import { Eraser, Trash2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';

interface Stroke {
  color: string;
  points: [number, number][];
}

/** Drawings are kept per slide while the lesson is open. */
const strokesBySlide = new Map<string, Stroke[]>();
const colors = ['#f4442e', '#ffc53d', '#0b9a64', '#4a3aff'];

interface Props {
  slideId: string;
  active: boolean;
  onClose: () => void;
}

export function DrawingLayer({ slideId, active, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokeRef = useRef<Stroke | null>(null);
  const [color, setColor] = useState(colors[0]);
  const [erasing, setErasing] = useState(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const ratio = window.devicePixelRatio || 1;
    const { clientWidth: width, clientHeight: height } = canvas;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.scale(ratio, ratio);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    for (const stroke of strokesBySlide.get(slideId) ?? []) {
      ctx.strokeStyle = stroke.color;
      ctx.beginPath();
      // x is stored as a share of the width, so drawings follow the layout.
      stroke.points.forEach(([x, y], i) => (i ? ctx.lineTo(x * width, y) : ctx.moveTo(x * width, y)));
      ctx.stroke();
    }
  }, [slideId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [redraw]);

  const position = (event: PointerEvent): [number, number] => {
    const box = canvasRef.current!.getBoundingClientRect();
    return [(event.clientX - box.left) / box.width, event.clientY - box.top];
  };

  const eraseAt = ([x, y]: [number, number]) => {
    const width = canvasRef.current!.clientWidth;
    const kept = (strokesBySlide.get(slideId) ?? []).filter(
      (s) => !s.points.some(([px, py]) => Math.hypot((px - x) * width, py - y) < 16),
    );
    strokesBySlide.set(slideId, kept);
    redraw();
  };

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = position(event);
    if (erasing) return eraseAt(point);
    strokeRef.current = { color, points: [point, point] };
    strokesBySlide.set(slideId, [...(strokesBySlide.get(slideId) ?? []), strokeRef.current]);
    redraw();
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!event.buttons) return;
    if (erasing) return eraseAt(position(event));
    strokeRef.current?.points.push(position(event));
    redraw();
  };

  return (
    <>
      <canvas ref={canvasRef} className="drawing-layer" data-active={active} aria-hidden="true" onPointerDown={onPointerDown} onPointerMove={onPointerMove} />
      {active && createPortal(
        <motion.div className="drawing-tools" role="toolbar" aria-label="Drawing" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          {colors.map((c) => (
            <button key={c} type="button" className="swatch" style={{ background: c }} aria-label={`Colour ${c}`} aria-pressed={!erasing && c === color} onClick={() => { setColor(c); setErasing(false); }} />
          ))}
          <button type="button" className="icon-button" aria-label="Eraser" title="Eraser" aria-pressed={erasing} onClick={() => setErasing((e) => !e)}><Eraser size={19} /></button>
          <button type="button" className="icon-button" aria-label="Clear drawing" title="Clear drawing" onClick={() => { strokesBySlide.delete(slideId); redraw(); }}><Trash2 size={19} /></button>
          <button type="button" className="icon-button" aria-label="Close drawing tools" title="Close" onClick={onClose}><X size={19} /></button>
        </motion.div>,
        document.body,
      )}
    </>
  );
}
