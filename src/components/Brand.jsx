import { Link } from 'react-router-dom';

/** Brand mark: a sun rising over an open book. */
export default function Brand({ sub = 'Overseas Education', className = '' }) {
  return (
    <Link className={`brand ${className}`.trim()} to="/" aria-label="DreamScape Overseas — home">
      <svg className="mark" viewBox="0 0 42 42" aria-hidden="true">
        <rect width="42" height="42" rx="11" fill="#0f1f3d" />
        <g className="mk-rays" stroke="#f5a524" strokeWidth="1.8" strokeLinecap="round">
          <path d="M21 8.6v2.6" /><path d="M12.4 12.2l1.8 1.8" /><path d="M29.6 12.2l-1.8 1.8" />
        </g>
        <circle className="mk-sun" cx="21" cy="20.4" r="6.3" fill="#f5a524" />
        <path className="mk-book" d="M7.6 22.8c4.5-1.6 9-1 13.4 1.7 4.4-2.7 8.9-3.3 13.4-1.7v9.8c-4.5-1.6-9-1-13.4 1.7-4.4-2.7-8.9-3.3-13.4-1.7z" fill="#fff" />
        <path d="M21 24.5v9.8" stroke="#0f1f3d" strokeWidth="1.3" />
      </svg>
      <span className="wm"><b>DreamScape</b><small>{sub}</small></span>
    </Link>
  );
}
