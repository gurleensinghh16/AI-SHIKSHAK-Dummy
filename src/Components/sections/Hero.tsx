import { useEffect, useRef, useState } from "react";
import AiBot from "../ui/AiBot";
import TypeText from "../ui/TypeText";
import HoldButton from "../ui/HoldButton";
import CursorTilt from "../ui/CursorTilt";
import { heroData } from "../../data/aidata";
import "./Hero.css";

// middle of the book: the point we zoom into
const HOLE = { x: 412, y: 355 };
const MAX_ZOOM = 80;
const CENTER = { x: 412, y: 345 }; // middle of the starting view

// logo shapes
const WAVE = "M339 214 H367 L384 196 L399 236 L418 162 L437 246 L452 202 L464 214 H486";
const OUTLINES = [
  "M294 232 V218 C300 150 348 110 412 110 C476 110 524 150 530 218 V232", // headband
  "M320 185 H296 C276 185 265 200 265 220 V240 C265 260 276 275 296 275 H320 Z", // left cup
  "M504 185 H528 C548 185 559 200 559 220 V240 C559 260 548 275 528 275 H504 Z", // right cup
  "M412 312 C376 287 318 280 262 292 V385 C318 373 376 382 412 406 Z", // left page
  "M412 312 C448 287 506 280 562 292 V385 C506 373 448 382 412 406 Z", // right page
];
const PAGES = `${OUTLINES[3]} ${OUTLINES[4]}`;

// beating sound wave and the white lights running along the logo
const LOGO_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300&display=swap");
.hero-cover .title { opacity: var(--text-opacity, 1); pointer-events: bounding-box; cursor: pointer; }
.hero-cover[data-zooming="true"] .title { pointer-events: none; }
.hero-cover .title text { font-family: "Outfit", "Inter", sans-serif; font-size: 50px; font-weight: 300; letter-spacing: 0.32em; }
.title-base { fill: url(#title-cool); transition: opacity 0.4s; }
.title-rainbow { fill: url(#title-rainbow); opacity: 0; transition: opacity 0.4s; }
.title-line { stroke: url(#title-cool); stroke-width: 1.5; stroke-linecap: round; transform-box: fill-box; transform-origin: center; transform: scaleX(0.3); transition: transform 0.5s, stroke 0.3s; }
.title:hover .title-base { opacity: 0; }
.title:hover .title-rainbow { opacity: 1; filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.35)); }
.title:hover .title-line { transform: scaleX(1); stroke: url(#title-rainbow); }
.hero-cover[data-zooming="true"] .title-base { opacity: 1; }
.hero-cover[data-zooming="true"] .title-rainbow { opacity: 0; }
.title-base tspan { animation: letter-in 0.6s ease-out both; }
@keyframes letter-in { from { fill-opacity: 0; } }
.wave-beat { transform-box: fill-box; transform-origin: center; animation: wave-beat 1.1s ease-in-out infinite; }
@keyframes wave-beat { 0%, 100% { transform: scaleY(1); } 30% { transform: scaleY(0.45); } 55% { transform: scaleY(0.95); } 75% { transform: scaleY(0.65); } }
.logo-spark { fill: none; stroke: #ecfffb; stroke-width: 9; stroke-linecap: round; stroke-dasharray: 0.07 0.93; opacity: 0; animation: logo-spark 4s linear 1.6s infinite; }
@keyframes logo-spark { 0% { stroke-dashoffset: 0; opacity: 0; } 8%, 50% { opacity: 1; } 60%, 100% { stroke-dashoffset: -1; opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .wave-beat, .logo-spark { animation: none; } }
`;

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (n: number) => n * n * (3 - 2 * n);

export default function Hero() {
  const [open, setOpen] = useState(false);
  const [topDone, setTopDone] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const stage = stageRef.current!;
    const svg = svgRef.current!;
    const content = contentRef.current!;
    let frame = 0;
    let current = 0;
    let last = 0;

    const getTarget = () => {
      const distance = section.offsetHeight - stage.offsetHeight;
      return clamp(-section.getBoundingClientRect().top / distance);
    };

    const draw = (progress: number) => {
      const p = ease(clamp(progress / 0.7));
      const zoom = Math.pow(MAX_ZOOM, p);
      // narrower view on phones so the logo stays big
      const width = stage.clientWidth < stage.clientHeight ? 700 : 1300;
      const w = width / zoom;
      const h = 820 / zoom;
      const cx = HOLE.x - ((HOLE.x - CENTER.x) * (1 - p)) / zoom;
      const cy = HOLE.y - ((HOLE.y - CENTER.y) * (1 - p)) / zoom;

      svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
      svg.style.opacity = String(1 - clamp((p - 0.9) / 0.1));
      svg.style.setProperty("--text-opacity", String(1 - clamp(p * 5)));
      // the book lights up, then both pages open into the website
      const fade = 1 - clamp((p - 0.5) / 0.35);
      svg.dataset.zooming = String(p > 0.01);
      svg.style.setProperty("--book-opacity", String(fade));
      svg.style.setProperty("--page-glow", String(clamp(p * 4) * fade));
      svg.style.setProperty("--spark-opacity", String(1 - clamp(p * 4)));

      const show = ease(clamp((progress - 0.55) / 0.3));
      content.style.opacity = String(show);
      content.style.transform = `translateY(${(1 - show) * 40}px)`;
      content.style.visibility = show === 0 ? "hidden" : "visible";
      setOpen(show > 0.8);
    };

    // glide towards the scroll position instead of jumping to it
    const tick = (time: number) => {
      const target = getTarget();
      const delta = last ? time - last : 16;
      last = time;
      current += (target - current) * (1 - Math.exp(-delta / 130));
      if (Math.abs(target - current) < 0.0005) current = target;
      draw(current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      draw(current);
      start();
    };

    current = getTarget();
    draw(current);
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="hero-stage" ref={stageRef}>
        <div className="hero-content" ref={contentRef}>
          <header className="hero-head">
            <p className="hero-badge">{heroData.badge}</p>
            <h1>
              <TypeText text={heroData.titleTop} start={open} speed={55} keepCursor onDone={() => setTopDone(true)} />
              <br />
              <span className="hero-line2">
                <TypeText text={heroData.titleBottom} start={topDone} speed={55} keepCursor />
              </span>
            </h1>
            <p className="hero-tagline">{heroData.tagline}</p>
          </header>

          <div className="hero-grid">
            <div className="hero-left">
              <p className="hero-offer">{heroData.offer}</p>
              <ul className="hero-points">
                {heroData.points.map((point) => (
                  <li key={point}>✓ {point}</li>
                ))}
              </ul>
            </div>

            <div className="phone">
              <div className="phone-screen">
                <p className="phone-status">AI interviewer is ready</p>
                <div className="phone-bot">
                  <CursorTilt>
                    <AiBot active={open} />
                  </CursorTilt>
                </div>
                <p className="phone-question">“Tell me about yourself.”</p>
              </div>
            </div>

            <div className="hero-right">
              <p className="hero-text">
                <TypeText text={heroData.text} start={open} keepCursor />
              </p>
              <div className="hero-actions">
                <div className="hero-hold">
                  <HoldButton
                    onComplete={() =>
                      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    {heroData.button}
                  </HoldButton>
                </div>
                <a href="#feedback" className="hero-ghost">▶️ See feedback</a>
              </div>
            </div>
          </div>
        </div>

        <svg ref={svgRef} className="hero-cover" viewBox="-238 -40 1300 820" role="img" aria-label="AI Shikshak">
          <defs>
            <linearGradient id="brand" gradientUnits="userSpaceOnUse" x1="262" y1="110" x2="562" y2="406">
              <stop offset="0" stopColor="#4ade80" />
              <stop offset="0.5" stopColor="#2dd4bf" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
            {/* cool teal-blue with a light that keeps sweeping across */}
            <linearGradient id="title-cool" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="670" y2="0" spreadMethod="repeat">
              <stop offset="0" stopColor="#2dd4bf" />
              <stop offset="0.35" stopColor="#38bdf8" />
              <stop offset="0.5" stopColor="#e0fbff" />
              <stop offset="0.65" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#2dd4bf" />
              <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="520 0" dur="4s" repeatCount="indefinite" />
            </linearGradient>
            <linearGradient id="title-rainbow" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="670" y2="0" spreadMethod="repeat">
              {["#f87171", "#fbbf24", "#a3e635", "#22d3ee", "#60a5fa", "#c084fc", "#f87171"].map((color, i) => (
                <stop key={i} offset={i / 6} stopColor={color} />
              ))}
              <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="520 0" dur="2.5s" repeatCount="indefinite" />
            </linearGradient>
            <mask id="hole" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="11000" height="11000">
              <rect x="-5000" y="-5000" width="11000" height="11000" fill="white" />
              <path d={PAGES} fill="black" />
            </mask>
          </defs>

          <rect x="-5000" y="-5000" width="11000" height="11000" fill="#080b0e" mask="url(#hole)" />

          <style>{LOGO_CSS}</style>

          <path d={PAGES} fill="url(#brand)" style={{ opacity: "var(--page-glow, 0)" }} />

          {/* logo: headphones and open book */}
          <g className="hero-letters" stroke="url(#brand)" style={{ strokeWidth: 14 }}>
            {OUTLINES.map((d) => (
              <path key={d} d={d} pathLength="1" style={PAGES.includes(d) ? { opacity: "var(--book-opacity, 1)" } : undefined} />
            ))}
          </g>

          {/* animated sound wave */}
          <g className="wave-beat">
            <g className="hero-letters" stroke="url(#brand)" style={{ strokeWidth: 18 }}>
              <path d={WAVE} pathLength="1" />
            </g>
          </g>

          {/* running lights */}
          <g style={{ opacity: "var(--spark-opacity, 1)" }}>
            {OUTLINES.map((d, i) => (
              <path key={d} className="logo-spark" d={d} pathLength="1" style={{ animationDelay: `${1.6 + i * 0.15}s` }} />
            ))}
          </g>

          <g className="title">
            <text className="title-base" x="420" y="502" textAnchor="middle">
              {Array.from("AI SHIKSHAK").map((letter, i) => (
                <tspan key={i} style={{ animationDelay: `${0.6 + i * 0.08}s` }}>{letter}</tspan>
              ))}
            </text>
            <text className="title-rainbow" x="420" y="502" textAnchor="middle" aria-hidden="true">AI SHIKSHAK</text>
            <line className="title-line" x1="222" y1="526" x2="602" y2="526.01" />
          </g>
          <text className="hero-hint" x="412" y="568" textAnchor="middle">Scroll to enter ↓</text>
        </svg>
      </div>
    </section>
  );
}
