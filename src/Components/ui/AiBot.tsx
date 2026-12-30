import "./AiBot.css";

export default function AiBot({ active }: { active: boolean }) {
  return (
    <div className={active ? "bot is-on" : "bot"} aria-hidden="true">
      <span className="bot-ring" />
      <span className="bot-ring" />
      <span className="bot-ring" />

      <svg viewBox="12 14 176 148">
        <defs>
          <linearGradient id="bot-grad" gradientUnits="userSpaceOnUse" x1="30" y1="30" x2="170" y2="150">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#bot-grad)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          {/* headband */}
          <path d="M40 98 V88 A60 60 0 0 1 160 88 V98" />
          {/* ear cups */}
          <rect x="26" y="94" width="28" height="50" rx="13" />
          <rect x="146" y="94" width="28" height="50" rx="13" />
          {/* sound wave */}
          <path className="bot-sound" d="M66 108 H74 L83 90 L94 130 L106 68 L117 124 L125 100 L130 108 H134" />
        </g>
      </svg>
    </div>
  );
}