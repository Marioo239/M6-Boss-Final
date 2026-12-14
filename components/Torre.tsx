// Server Component: ilustración SVG + haz de luz giratorio (CSS)
export default function Torre() {
  return (
    <div className="torre" aria-hidden="true">
      <div className="haz" />
      <svg viewBox="0 0 120 260" className="torre-svg">
        <path d="M44 250 L52 70 H68 L76 250 Z" fill="#e9f2f1" />
        <path d="M47 190 L49 150 H71 L73 190 Z" fill="#c0392b" />
        <path d="M51 110 L52 70 H68 L69 110 Z" fill="#c0392b" />
        <rect x="42" y="62" width="36" height="8" fill="#1b2f4d" />
        <rect x="50" y="36" width="20" height="26" fill="#ffc857" />
        <path d="M46 36 L60 18 L74 36 Z" fill="#1b2f4d" />
        <rect x="20" y="250" width="80" height="10" rx="3" fill="#1b2f4d" />
      </svg>
    </div>
  );
}
