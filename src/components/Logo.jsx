export function BrandMark({ className = '' }) {
  return (
    <svg className={`brand-mark ${className}`.trim()} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
      <rect className="mark-frame" x="3" y="3" width="90" height="90" rx="26" fill="none" strokeWidth="2" />
      <rect className="mark-frame mark-frame-inner" x="8" y="8" width="80" height="80" rx="22" fill="none" strokeWidth=".8" />
      <g fill="currentColor">
        <rect x="25" y="29" width="6.5" height="38" />
        <rect x="64.5" y="29" width="6.5" height="38" />
        <rect x="18" y="26.8" width="19.5" height="1.9" />
        <rect x="58.5" y="26.8" width="19.5" height="1.9" />
        <rect x="18" y="66.3" width="19.5" height="1.9" />
        <rect x="58.5" y="66.3" width="19.5" height="1.9" />
      </g>
      <path className="mark-accent" d="M31.5 30.5 48 58.2 64.5 30.5" fill="none" strokeWidth="2.2" />
    </svg>
  );
}

export default function Logo({ href, tagline = false, label = 'merak home', className = '', onClick }) {
  const content = (
    <>
      <BrandMark />
      <span className="wordmark">merak{tagline && <small>PÂTISSERIE &amp; EVERYDAY PLEASURES</small>}</span>
    </>
  );
  const classes = `brand ${className}`.trim();
  return href ? <a href={href} className={classes} aria-label={label} onClick={onClick}>{content}</a> : <span className={classes}>{content}</span>;
}
