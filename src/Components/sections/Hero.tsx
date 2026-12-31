import { useEffect, useRef, useState } from "react";
import AiBot from "../ui/AiBot";
import TypeText from "../ui/TypeText";
import HoldButton from "../ui/HoldButton";
import CursorTilt from "../ui/CursorTilt";
import { heroData } from "../../data/aidata";
import "./Hero.css";

// centre of the triangle inside the "A" (the point we zoom into)
const HOLE = { x: 340, y: 311 };
const CENTER = { x: 412, y: 370 }; // middle of the starting view
const MAX_ZOOM = 70;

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
      // narrower view on phones so the letters stay big
      const width = stage.clientWidth < stage.clientHeight ? 700 : 1300;
      const w = width / zoom;
      const h = 820 / zoom;
      const cx = HOLE.x - ((HOLE.x - CENTER.x) * (1 - p)) / zoom;
      const cy = HOLE.y - ((HOLE.y - CENTER.y) * (1 - p)) / zoom;

      svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
      svg.style.opacity = String(1 - clamp((p - 0.9) / 0.1));
      svg.style.setProperty("--text-opacity", String(1 - clamp(p * 5)));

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
            <a href="#feedback" className="hero-ghost">▶ See feedback</a>
          </div>
        </div>
      </div>
      </div>

      <svg ref={svgRef} className="hero-cover" viewBox="-238 -40 1300 820" role="img" aria-label="AI Shikshak">
        <defs>
          <linearGradient id="brand" gradientUnits="userSpaceOnUse" x1="180" y1="140" x2="650" y2="460">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="0.5" stopColor="#2dd4bf" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
          <mask id="hole" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="11000" height="11000">
            <rect x="-5000" y="-5000" width="11000" height="11000" fill="white" />
            <path d="M340 170 L437 372 H243 Z" fill="black" />
          </mask>
        </defs>

        <rect x="-5000" y="-5000" width="11000" height="11000" fill="#080b0e" mask="url(#hole)" />

        <g className="hero-letters" stroke="url(#brand)">
          <path d="M215 430 L340 170 L465 430" pathLength="1" />
          <path d="M262 372 H418" pathLength="1" />
          <path d="M610 170 V430" pathLength="1" />
        </g>

        <text className="hero-name" x="412" y="548" textAnchor="middle">SHIKSHAK</text>
        <text className="hero-hint" x="412" y="620" textAnchor="middle">Scroll to enter ↓</text>
      </svg>
      </div>
    </section>
  );
}