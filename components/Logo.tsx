export function Logo({ alt = "", className = "" }: { alt?: string; className?: string }) {
  return <img className={`logo-oval ${className}`.trim()} src="/logo-clear.png" alt={alt} />;
}
