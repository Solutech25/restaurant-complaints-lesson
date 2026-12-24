import type { ReactNode } from 'react';

export function SlideTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="slide-title">
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}
