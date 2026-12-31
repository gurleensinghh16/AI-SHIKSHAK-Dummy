import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./HowItWorks.css";

// CHOOSE THE EFFECT: "fly" or "float"
const EFFECT: "fly" | "float" = "fly";

// pictures shown inside the cards
const art = [
  // choose a mode: three option tiles
  <>
    <rect className="soft" x="14" y="18" width="50" height="58" rx="10" />
    <rect className="pop" x="75" y="12" width="50" height="70" rx="10" />
    <rect className="soft" x="136" y="18" width="50" height="58" rx="10" />
    <path d="M27 36h24M27 46h16M91 36l-9 11 9 11M109 36l9 11-9 11M161 33a7 7 0 1 0 .1 0M149 62c2-18 22-18 24 0" />
  </>,
  // speak: microphone with sound waves
  <>
    <rect className="pop" x="86" y="10" width="28" height="48" rx="14" />
    <path d="M74 44c0 36 52 36 52 0M100 72v14M84 86h32" />
    <path className="beat" d="M58 30v30M42 20v50M26 36v18M142 30v30M158 20v50M174 36v18" />
  </>,
  // evaluate: score bars with a moving scan line
  <>
    <path d="M20 84h160" />
    <path className="bars" d="M42 84V54M72 84V32M102 84V46M132 84V22M162 84V38" />
    <path className="scan" d="M20 10v74" />
  </>,
  // feedback: report with ticks and a badge
  <>
    <rect className="soft" x="52" y="8" width="84" height="80" rx="10" />
    <path d="M65 29l5 5 9-10M88 30h34M65 49l5 5 9-10M88 50h34M65 69l5 5 9-10M88 70h20" />
    <circle className="pop beat-badge" cx="140" cy="70" r="18" />
    <path d="M132 70l6 6 11-12" />
  </>,
];

const steps = [
  { title: "Pick a mode", lines: ["Choose IELTS Speaking, a mock interview, or DSA practice.", "Paste a job description if you have one.", "Questions are tailored to the role you want.", "Start when you feel ready."] },
  { title: "Speak naturally", lines: ["Answer out loud, just like a real interview.", "Your words appear as a live transcript.", "The mic mutes while the AI is talking.", "No echo and no awkward overlaps."] },
  { title: "AI evaluates", lines: ["Your answers are scored against clear rubrics.", "Several skills are judged, not only one.", "In DSA, your code is read while you write it.", "Your approach counts, not just the result."] },
  { title: "Get feedback", lines: ["See band scores in a detailed report.", "Know your strengths and the gaps to fix.", "Review the full transcript of your answers.", "It reaches your inbox in seconds."] },
];

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (n: number) => n * n * (3 - 2 * n);

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  // glide towards the scroll position so the motion stays smooth
  useEffect(() => {
    let frame = 0;
    let current = 0;
    const tick = () => {
      const box = ref.current!.getBoundingClientRect();
      const target = clamp(-box.top / (box.height - window.innerHeight));
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.0005) current = target;
      setProgress(current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    start();
    window.addEventListener("scroll", start, { passive: true });
    window.addEventListener("resize", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      window.removeEventListener("resize", start);
    };
  }, []);

  const position = progress * steps.length; // 0 to 4
  const active = Math.min(Math.floor(position), steps.length - 1);

  // fly: text appears after the card lands. float: text appears straight away
  const firstLine = EFFECT === "fly" ? 0.55 : 0.08;

  return (
    <section id="how" className={`how ${EFFECT}`} ref={ref} style={{ height: `${steps.length * 100 + 60}vh` }}>
      <div className="how-stage">
        <div className="how-floor" style={{ backgroundPositionY: `${progress * 600}px` }} />

        <div className="how-copy">
          <h2>
            How it <span>works.</span>
          </h2>
          <p>Mock. Score. Succeed.</p>
        </div>

        <ol className="how-row">
          {steps.map((step, i) => {
            const s = position - i;
            const flown = ease(clamp(s / 0.55));
            const opacity = EFFECT === "float" ? 1 : s <= 0 ? (i === 0 ? 0.6 : 0) : Math.min(1, 0.6 + s * 4);
            const style = {
              "--k": EFFECT === "fly" ? 1 - flown : 0, // 1 = near you, 0 = resting at top
              "--off": 1.5 - i,
              "--off2": 0.5 - (i % 2),
              "--i": i,
              opacity,
              zIndex: i === active ? 5 : 1,
            } as CSSProperties;

            return (
              <li key={step.title} className={`how-slot${i === active ? " on" : ""}`} style={{ ...style, opacity: 1, zIndex: i === active ? 5 : 1 }}>
                <div className="how-fly" style={{ opacity }}>
                  <div className="how-card">
                    <b>0{i + 1}</b>
                    <svg className="how-art" viewBox="0 0 200 96" aria-hidden="true">{art[i]}</svg>
                    <h3>{step.title}</h3>
                  </div>
                </div>

                {/* stays on screen once it has appeared */}
                <div className="how-info">
                  {step.lines.map((line, j) => {
                    const show = ease(clamp((s - firstLine - j * 0.08) / 0.12));
                    return (
                      <p key={line} style={{ opacity: show, transform: `translateY(${(1 - show) * 20}px)` }}>
                        {line}
                      </p>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
