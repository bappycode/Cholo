// Vector countryside at the foot of the hero: sun, hills, palms and an intercity bus on the road.
export function HeroScene() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMidYMax slice"
      className="block h-auto w-full"
    >
      <defs>
        <g id="palm">
          <path d="M0 0 C6 -40 4 -80 14 -120" fill="none" stroke="#052a1f" strokeWidth="7" strokeLinecap="round" />
          <g fill="#073b2c">
            <ellipse cx="14" cy="-124" rx="34" ry="8" transform="rotate(-25 14 -124)" />
            <ellipse cx="14" cy="-124" rx="34" ry="8" transform="rotate(20 14 -124)" />
            <ellipse cx="14" cy="-124" rx="30" ry="7" transform="rotate(-70 14 -124)" />
            <ellipse cx="14" cy="-124" rx="30" ry="7" transform="rotate(65 14 -124)" />
            <ellipse cx="14" cy="-124" rx="28" ry="7" transform="rotate(-100 14 -124)" />
          </g>
        </g>
      </defs>

      {/* sun */}
      <circle cx="1210" cy="120" r="84" fill="#f5b800" opacity="0.2" />
      <circle cx="1210" cy="120" r="54" fill="#f5b800" />

      {/* far hills */}
      <path
        d="M0 150 C120 110 240 120 360 140 C500 164 620 104 780 124 C940 144 1060 100 1200 126 C1300 144 1380 130 1440 120 V260 H0 Z"
        fill="#117556"
      />
      {/* mid hills */}
      <path
        d="M0 176 C160 146 300 168 460 170 C620 172 720 142 900 156 C1060 168 1200 150 1440 172 V260 H0 Z"
        fill="#0a5440"
      />

      {/* paddy field rows */}
      <g stroke="#0d6a4f" strokeWidth="2" opacity="0.8">
        <path d="M0 190 H1440" />
        <path d="M0 198 H1440" />
      </g>

      {/* palms */}
      <use href="#palm" x="150" y="190" />
      <use href="#palm" x="205" y="192" transform="translate(0 0) scale(0.8)" />
      <use href="#palm" x="1000" y="190" />
      <use href="#palm" x="1370" y="192" />

      {/* road */}
      <rect y="196" width="1440" height="64" fill="#06241b" />
      <path d="M0 232 H1440" stroke="#f5b800" strokeWidth="4" strokeDasharray="36 32" />

      {/* bus, facing right */}
      <g className="hero-bus">
        <g transform="translate(480 80) scale(1.4)">
          <rect width="320" height="98" rx="16" fill="#ffffff" />
          <rect y="58" width="320" height="12" fill="#f5b800" />
          <rect y="70" width="320" height="16" fill="#0b5d45" />
          <rect x="0" y="86" width="320" height="12" rx="4" fill="#0b2f24" />

          {/* side windows */}
          <g fill="#9fc5d6">
            <rect x="18" y="16" width="34" height="32" rx="5" />
            <rect x="60" y="16" width="34" height="32" rx="5" />
            <rect x="102" y="16" width="34" height="32" rx="5" />
            <rect x="144" y="16" width="34" height="32" rx="5" />
            <rect x="186" y="16" width="34" height="32" rx="5" />
          </g>
          {/* door */}
          <rect x="232" y="14" width="36" height="66" rx="5" fill="#cfe3ea" stroke="#0b5d45" strokeWidth="3" />
          {/* windscreen */}
          <path d="M280 14 H306 a10 10 0 0 1 10 10 V52 H280 Z" fill="#9fc5d6" />
          {/* lights */}
          <rect x="310" y="62" width="10" height="12" rx="3" fill="#f5b800" />
          <rect x="0" y="62" width="6" height="12" rx="3" fill="#d6453d" />

          {/* wheels */}
          <g>
            <circle cx="68" cy="98" r="22" fill="#0b1f1a" />
            <circle cx="68" cy="98" r="9" fill="#cfd8d4" />
            <circle cx="244" cy="98" r="22" fill="#0b1f1a" />
            <circle cx="244" cy="98" r="9" fill="#cfd8d4" />
          </g>
        </g>
      </g>
    </svg>
  )
}
