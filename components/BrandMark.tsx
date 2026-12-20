export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="brand-mark-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#123f35" />
          <stop offset="100%" stopColor="#a48445" />
        </linearGradient>
      </defs>
      <path d="M12 3.5 20 8v8l-8 4.5L4 16V8z" />
      <path d="M12 8.5v7M9 12h6" />
    </svg>
  );
}
