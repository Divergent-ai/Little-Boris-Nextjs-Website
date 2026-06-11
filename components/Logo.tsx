import Link from "next/link";

type LogoProps = {
  compact?: boolean;
  className?: string;
};

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`brand-lockup ${className}`} aria-label="Little Boris home">
      <svg className="brand-mark" viewBox="0 0 84 72" role="img" aria-label="Little Boris mascot logo">
        <path className="brand-mark__burst" d="M12 29 2 18l17 1L16 3l16 10L41 0l8 14L66 5l-3 17 19-2-12 14 12 10-18 1 4 17-16-9-9 17-8-17-17 9 4-18-20-1 14-11Z" />
        <path className="brand-mark__hair" d="M24 29c-4-9 2-17 10-15 4-9 15-7 17 0 8-5 16 4 11 11 8 1 8 11 2 14H20c-7-5-4-10 4-10Z" />
        <ellipse className="brand-mark__face" cx="42" cy="41" rx="22" ry="20" />
        <path className="brand-mark__fringe" d="M23 34c3-13 12-18 22-17 11 0 19 7 20 18-5-4-9-2-13-5-6 7-13 0-17 5-3-3-7-3-12-1Z" />
        <circle className="brand-mark__eye" cx="34" cy="41" r="2.5" />
        <circle className="brand-mark__eye" cx="50" cy="41" r="2.5" />
        <path className="brand-mark__mouth" d="M35 51c5 4 10 4 15 0" />
        <path className="brand-mark__tie" d="m39 59 3 4 3-4 4 13H35l4-13Z" />
      </svg>
      {!compact && (
        <span className="brand-wordmark">
          <span className="brand-wordmark__little">Little</span>
          <span className="brand-wordmark__boris">Boris</span>
        </span>
      )}
    </Link>
  );
}
