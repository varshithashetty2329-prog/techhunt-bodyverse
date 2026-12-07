interface BodyFigureProps {
  scores: Record<string, number>;
  selectedRegion: string | null;
  onSelectRegion: (id: string) => void;
}

// Clickable SVG human figure. Each region carries a data-id and pointer handlers.
export default function BodyFigure({ scores, selectedRegion, onSelectRegion }: BodyFigureProps) {
  const regionFill = (id: string) => {
    const score = scores[id] ?? 0;
    if (score >= 70) return 'url(#gradGreen)';
    if (score >= 40) return 'url(#gradAmber)';
    return 'url(#gradRed)';
  };

  const strokeFor = (id: string) =>
    selectedRegion === id ? '#edca6e' : 'rgba(255,255,255,0.25)';

  const strokeWidthFor = (id: string) => (selectedRegion === id ? 4 : 2);

  const regionProps = (id: string, label: string) => ({
    'data-id': id,
    'aria-label': label,
    onClick: () => onSelectRegion(id),
    onMouseEnter: (e: React.MouseEvent<SVGElement>) => {
      (e.currentTarget as SVGElement).style.filter = 'brightness(1.18)';
    },
    onMouseLeave: (e: React.MouseEvent<SVGElement>) => {
      (e.currentTarget as SVGElement).style.filter = '';
    },
    style: { cursor: 'pointer', transition: 'fill 0.4s ease, filter 0.15s ease' },
  });

  return (
    <svg viewBox="0 0 220 460" className="w-full max-w-sm mx-auto" role="img" aria-label="Human body figure">
      <defs>
        <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2fbf6a" />
          <stop offset="100%" stopColor="#1a8a4b" />
        </linearGradient>
        <linearGradient id="gradAmber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0b429" />
          <stop offset="100%" stopColor="#c98a0b" />
        </linearGradient>
        <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e04a5c" />
          <stop offset="100%" stopColor="#b02c3d" />
        </linearGradient>
        <filter id="softGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Head — neural */}
      <g {...regionProps('neural', 'Neural system — head')}>
        <circle
          cx="110"
          cy="42"
          r="30"
          fill={regionFill('neural')}
          stroke={strokeFor('neural')}
          strokeWidth={strokeWidthFor('neural')}
        />
        {/* brain hint inside head */}
        <path
          d="M96 40 q6 -14 20 -8 q10 4 6 14 q-4 8 -14 6 q-10 -2 -12 -12"
          fill="rgba(255,255,255,0.3)"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1"
          pointerEvents="none"
        />
      </g>
      {/* Neck */}
      <rect x="101" y="72" width="18" height="14" rx="4" fill="#16263f" />

      {/* Torso outline (unselected base) */}
      <path
        d="M75 90 Q110 80 145 90 L150 160 L142 230 L78 230 L70 160 Z"
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="2"
        pointerEvents="none"
      />

      {/* Chest — cardio */}
      <g {...regionProps('cardio', 'Cardiovascular system — chest')}>
        <path
          d="M75 90 Q110 80 145 90 L147 132 L110 142 L73 132 Z"
          fill={regionFill('cardio')}
          stroke={strokeFor('cardio')}
          strokeWidth={strokeWidthFor('cardio')}
        />
        {/* heart hint */}
        <path
          d="M110 108 c-4 -8 -16 -6 -16 3 c0 7 10 12 16 17 c6 -5 16 -10 16 -17 c0 -9 -12 -11 -16 -3"
          fill="rgba(255,255,255,0.35)"
          pointerEvents="none"
        />
      </g>

      {/* Lungs — respiratory */}
      <g {...regionProps('respiratory', 'Respiratory system — lungs')}>
        {/* left lung */}
        <path
          d="M73 136 L104 146 L102 178 Q100 190 88 188 Q72 185 70 168 Z"
          fill={regionFill('respiratory')}
          stroke={strokeFor('respiratory')}
          strokeWidth={strokeWidthFor('respiratory')}
        />
        {/* right lung */}
        <path
          d="M147 136 L116 146 L118 178 Q120 190 132 188 Q148 185 150 168 Z"
          fill={regionFill('respiratory')}
          stroke={strokeFor('respiratory')}
          strokeWidth={strokeWidthFor('respiratory')}
        />
        {/* windpipe */}
        <rect x="105" y="86" width="10" height="52" rx="4" fill="rgba(255,255,255,0.25)" pointerEvents="none" />
      </g>

      {/* Belly — digestive */}
      <g {...regionProps('digestive', 'Digestive system — belly')}>
        <path
          d="M74 152 L146 152 L142 208 Q140 226 110 228 Q80 226 78 208 Z"
          fill={regionFill('digestive')}
          stroke={strokeFor('digestive')}
          strokeWidth={strokeWidthFor('digestive')}
        />
        <path
          d="M96 168 q14 10 28 0 M92 182 q18 14 36 0 M96 198 q14 10 28 0"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2.5"
          strokeLinecap="round"
          pointerEvents="none"
        />
      </g>

      {/* Spine — skeletal (down the back of the torso and into the pelvis) */}
      <g {...regionProps('skeletal', 'Skeletal system — spine')}>
        <rect
          x="103"
          y="86"
          width="14"
          height="130"
          rx="6"
          fill={regionFill('skeletal')}
          stroke={strokeFor('skeletal')}
          strokeWidth={strokeWidthFor('skeletal')}
          opacity="0.95"
        />
        {/* vertebra ticks */}
        {[96, 110, 124, 138, 152, 166, 180, 194, 206].map((y) => (
          <line
            key={y}
            x1="104"
            x2="116"
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2"
            pointerEvents="none"
          />
        ))}
        {/* pelvis */}
        <path
          d="M84 216 Q110 232 136 216 L132 244 Q110 254 88 244 Z"
          fill={regionFill('skeletal')}
          stroke={strokeFor('skeletal')}
          strokeWidth={strokeWidthFor('skeletal')}
        />
      </g>

      {/* Left arm */}
      <g {...regionProps('muscular', 'Muscular system — left arm')}>
        <path
          d="M75 92 Q58 100 54 130 L48 176 Q46 190 56 192 Q66 194 68 180 L74 138 L76 112 Z"
          fill={regionFill('muscular')}
          stroke={strokeFor('muscular')}
          strokeWidth={strokeWidthFor('muscular')}
        />
      </g>

      {/* Right arm */}
      <g {...regionProps('muscular', 'Muscular system — right arm')}>
        <path
          d="M145 92 Q162 100 166 130 L172 176 Q174 190 164 192 Q154 194 152 180 L146 138 L144 112 Z"
          fill={regionFill('muscular')}
          stroke={strokeFor('muscular')}
          strokeWidth={strokeWidthFor('muscular')}
        />
      </g>

      {/* Left leg */}
      <g {...regionProps('muscular', 'Muscular system — left leg')}>
        <path
          d="M86 240 Q82 290 88 340 L92 420 Q93 434 102 434 Q111 434 110 420 L108 340 L106 244 Z"
          fill={regionFill('muscular')}
          stroke={strokeFor('muscular')}
          strokeWidth={strokeWidthFor('muscular')}
        />
      </g>

      {/* Right leg */}
      <g {...regionProps('muscular', 'Muscular system — right leg')}>
        <path
          d="M134 240 Q138 290 132 340 L128 420 Q127 434 118 434 Q109 434 110 420 L112 340 L114 244 Z"
          fill={regionFill('muscular')}
          stroke={strokeFor('muscular')}
          strokeWidth={strokeWidthFor('muscular')}
        />
      </g>

      {/* Score badges */}
      {[
        { id: 'neural', x: 158, y: 42 },
        { id: 'cardio', x: 158, y: 112 },
        { id: 'respiratory', x: 158, y: 162 },
        { id: 'digestive', x: 158, y: 196 },
        { id: 'skeletal', x: 62, y: 150 },
        { id: 'muscular', x: 62, y: 300 },
      ].map(({ id, x, y }) => (
        <g key={id} pointerEvents="none">
          <rect x={x - 22} y={y - 13} width="44" height="26" rx="13" fill="rgba(11,21,38,0.85)" />
          <text
            x={x}
            y={y + 5}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill="#fff"
            fontFamily="Inter, sans-serif"
          >
            {scores[id] ?? '--'}
          </text>
        </g>
      ))}
    </svg>
  );
}
