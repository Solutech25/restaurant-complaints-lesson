export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="var(--brand)" />
      <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M20 9.5 31 15l-11 5.5L9 15z" />
        <path d="m9 20 11 5.5L31 20" />
        <path d="m9 25 11 5.5L31 25" />
      </g>
    </svg>
  );
}
