import { motion } from 'motion/react';
import { useId, type ReactNode } from 'react';
import './segmented.css';

interface Props<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: ReactNode }[];
  onChange: (value: T) => void;
}

/** Two or three choices with a sliding highlight. */
export function Segmented<T extends string>({ label, value, options, onChange }: Props<T>) {
  const id = useId();
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>
          {option.value === value && <motion.span layoutId={id} className="segmented-thumb" transition={{ type: 'spring', stiffness: 460, damping: 34 }} />}
          <span>{option.label}</span>
        </button>
      ))}
    </div>
  );
}
