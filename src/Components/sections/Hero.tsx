import { useEffect, useRef } from "react";
import { heroData } from "../../data/aidata";
import "./Hero.css";

// Centre of the triangle inside the "A" (the point we zoom into)
const HOLE = { x: 375, y: 292 };
const WIDTH = 1000;
const HEIGHT = 600;
const MAX_ZOOM = 45;

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const section = sectionRef.current!;
      const stage = stageRef.current!;
      const svg = svgRef.current!;
      const content = contentRef.current!;

      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const distance = section.offsetHeight - stage.offsetHeight;
      const progress = clamp((stickyTop - section.getBoundingClientRect().top) / distance);

      // first 70% of the scroll zooms, then the text appears
      const p = clamp(progress / 0.7);
      const zoom = Math.pow(MAX_ZOOM, p);
      const cx = HOLE.x - ((HOLE.x - WIDTH / 2) * (1 - p)) / zoom;
      const cy = HOLE.y - ((HOLE.y - HEIGHT / 2) * (1 - p)) / zoom;
      const w = WIDTH / zoom;
      const h = HEIGHT / zoom;

      svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
      svg.style.opacity = String(1 - clamp((p - 0.9) / 0.1));

      const show = clamp((progress - 0.6) / 0.25);
      content.style.opacity = String(show);
      content.style.transform = `translateY(${(1 - show) * 40}px)`;
      content.style.visibility = show === 0 ? "hidden" : "visible";
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      <div className="hero-stage" ref={stageRef}>
        {/* Layer 1: seen through the letter */}
        <div className="hero-back">
          <div ref={contentRef}>
            <p className="hero-badge">{heroData.badge}</p>
            <h1>
              {heroData.titleTop}
              <br />
              <span>{heroData.titleBottom}</span>
            </h1>
            <p className="hero-text">{heroData.text}</p>
            <a href="#pricing" className="hero-button">{heroData.button}</a>
          </div>
        </div>

        {/* Layer 2: the cover with the word AI */}
        <svg ref={svgRef} className="hero-cover" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="AI Shikshak">
          <defs>
            <linearGradient id="brand" gradientUnits="userSpaceOnUse" x1="170" y1="150" x2="760" y2="450">
              <stop offset="0" stopColor="#4ade80" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
            {/* white = visible, black = see-through */}
            <mask id="hole" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="11000" height="11000">
              <rect x="-5000" y="-5000" width="11000" height="11000" fill="white" />
              <path d="M375 215 L427 325 L323 325 Z" fill="black" />
            </mask>
          </defs>

          <g mask="url(#hole)">
            <rect x="-5000" y="-5000" width="11000" height="11000" fill="#07080c" />
            <g className="hero-letters" fill="url(#brand)">
              <path d="M170 450 L315 150 H435 L580 450 H465 L437 390 H313 L285 450 Z" />
              <path d="M650 150 H760 V450 H650 Z" />
            </g>
          </g>

          <text className="hero-name" x="465" y="520" textAnchor="middle">SHIKSHAK</text>
          <text className="hero-hint" x="465" y="570" textAnchor="middle">Scroll to enter ↓</text>
        </svg>
      </div>
    </section>
  );
}