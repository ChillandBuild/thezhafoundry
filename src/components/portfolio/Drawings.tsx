import styles from './portfolio.module.css';

const INK = '#10241d';

function Drawing({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg className={styles.picture} viewBox="0 0 320 240" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const WORD_ERROR_RATES = [
  { label: 'Small, before training', rate: 1.007, fill: '#8fb7a3' },
  { label: 'Small, trained', rate: 0.364, fill: '#5f9580' },
  { label: 'Large turbo, trained', rate: 0.311, fill: INK },
];
const LONGEST_BAR = 280;
const HIGHEST_RATE = Math.max(...WORD_ERROR_RATES.map(({ rate }) => rate));

export function WordErrorChart() {
  return (
    <Drawing label="Bar chart of word error rate, lower is better: small model before training 1.01, small model after training 0.36, large turbo model after training 0.31">
      <text x="20" y="32" fontSize="14" fill="#355a4c">Word errors, lower is better</text>
      {WORD_ERROR_RATES.map(({ label, rate, fill }, i) => {
        const y = 66 + i * 58;
        const width = Math.round((rate / HIGHEST_RATE) * LONGEST_BAR);
        const fits = width < 220;
        return (
          <g key={label} fill={INK}>
            <text x="20" y={y} fontSize="14">{label}</text>
            <rect x="20" y={y + 8} width={width} height="20" fill={fill} />
            <text
              x={fits ? width + 28 : width + 10}
              y={y + 24}
              textAnchor={fits ? 'start' : 'end'}
              fontSize="15"
              fontWeight="500"
            >
              {rate.toFixed(2)}
            </text>
          </g>
        );
      })}
    </Drawing>
  );
}

const QR_CORNERS = [
  [118, 62],
  [166, 62],
  [118, 110],
];

export function FieldPassDrawing() {
  return (
    <Drawing label="Drawing of a phone showing a check-in code that keeps changing">
      <rect width="320" height="240" fill="#8fb7a3" />
      <path d="M0 190Q80 150 170 186T320 170V240H0Z" fill="#5f9580" />
      <rect x="100" y="26" width="120" height="250" fill={INK} />
      <rect x="107" y="38" width="106" height="230" fill="#f6f8ee" />
      <g fill={INK}>
        <path d="M154 62h12v12h-12zM166 98h12v12h-12zM154 110h12v12h-12zM190 122h12v12h-12zM154 134h12v12h-12zM178 134h12v12h-12zM190 134h12v12h-12z" />
        {QR_CORNERS.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            transform={`translate(${x} ${y})`}
            fillRule="evenodd"
            d="M0 0h36v36h-36zM7 7v22h22v-22zM13 13h10v10h-10z"
          />
        ))}
      </g>
      <text x="160" y="176" textAnchor="middle" fontSize="14" fill={INK}>New code</text>
      <rect x="118" y="188" width="84" height="5" fill="#b9cfc0" />
      <rect x="118" y="188" width="52" height="5" fill="#1f5a49" />
    </Drawing>
  );
}

export function DamageDrawing() {
  return (
    <Drawing label="Drawing of a parcel with a crushed corner, marked by a frame">
      <rect width="320" height="240" fill="#b9cfc0" />
      <path d="M0 196H320V240H0Z" fill="#8fb7a3" />
      <path d="M70 204H262L286 214H92Z" fill="#5f9580" />
      <path d="M66 88L150 62L262 84L176 114Z" fill="#dcb98c" />
      <path d="M66 88L176 114V210L66 178Z" fill="#c69c69" />
      <path d="M176 114L228 97L236 116L252 108L262 122V180L176 210Z" fill="#a87f50" />
      <path d="M228 97L262 84V122L252 108L236 116Z" fill="#7f5c37" />
      <path d="M104 97L188 70L210 74L126 102V130L104 124Z" fill="#e9d3ae" />
      <rect x="212" y="72" width="66" height="62" fill="none" stroke="#a8321a" strokeWidth="3" />
      <rect x="212" y="46" width="76" height="26" fill="#a8321a" />
      <text x="250" y="64" textAnchor="middle" fontSize="14" fill="#fff">Damage</text>
    </Drawing>
  );
}

export function ThermogramDrawing() {
  return (
    <Drawing label="Drawing of a thermal image with one warm area outlined by hand">
      <defs>
        <radialGradient id="thermogram-heat">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset=".3" stopColor="#ffab4a" />
          <stop offset=".62" stopColor="#c9365a" />
          <stop offset="1" stopColor="#3b1a5e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="240" fill="#2a1550" />
      <ellipse cx="86" cy="176" rx="120" ry="80" fill="url(#thermogram-heat)" opacity=".5" />
      <ellipse cx="196" cy="104" rx="96" ry="80" fill="url(#thermogram-heat)" />
      <path
        d="M128 92Q140 40 200 42T272 104Q268 160 204 166T128 92Z"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeDasharray="8 6"
      />
      <circle cx="128" cy="92" r="6" fill="#fff" />
    </Drawing>
  );
}
