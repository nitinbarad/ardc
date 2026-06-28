export function TrackMap() {
  return (
    <div className="track-map" aria-label="Stylized Sydney Motorsport Park racing line">
      <svg viewBox="0 0 960 560" role="img" aria-labelledby="track-title">
        <title id="track-title">Animated racing line through Sydney Motorsport Park</title>
        <defs>
          <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="trackDash" x1="0%" x2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="42%" stopColor="#e10914" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <path
          className="track-map__shadow"
          d="M132 404 C174 320 256 322 292 250 C330 174 414 120 516 138 C620 158 621 78 726 96 C848 118 868 248 762 292 C676 328 736 414 636 438 C548 460 492 394 420 442 C318 510 218 506 132 404Z"
        />
        <path
          className="track-map__outline"
          d="M132 404 C174 320 256 322 292 250 C330 174 414 120 516 138 C620 158 621 78 726 96 C848 118 868 248 762 292 C676 328 736 414 636 438 C548 460 492 394 420 442 C318 510 218 506 132 404Z"
        />
        <path
          className="track-map__line"
          d="M132 404 C174 320 256 322 292 250 C330 174 414 120 516 138 C620 158 621 78 726 96 C848 118 868 248 762 292 C676 328 736 414 636 438 C548 460 492 394 420 442 C318 510 218 506 132 404Z"
          pathLength="1"
        />
        <g className="track-map__callouts">
          <TrackCallout x1="208" y1="402" x2="118" y2="498" title="Turn 1" text="ARDC Sydney Office" />
          <TrackCallout x1="386" y1="166" x2="264" y2="86" title="Corner 3" />
          <TrackCallout x1="760" y1="116" x2="830" y2="64" title="Corner 7" />
          <TrackCallout x1="746" y1="304" x2="864" y2="344" title="Corner 10" />
          <TrackCallout x1="626" y1="430" x2="720" y2="502" title="Corner 13" />
        </g>
      </svg>
    </div>
  );
}

function TrackCallout({ x1, y1, x2, y2, title, text }) {
  return (
    <g>
      <circle cx={x1} cy={y1} r="8" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <text x={x2} y={Number(y2) - 12}>
        {title}
      </text>
      {text ? (
        <text className="track-map__small" x={x2} y={Number(y2) + 14}>
          {text}
        </text>
      ) : null}
    </g>
  );
}
