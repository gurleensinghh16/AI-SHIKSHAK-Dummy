import { useEffect, useRef, useState } from "react";
import BlurUp from "../ui/BlurUp.tsx";
import "./WhyUs.css";

// [other platforms, AI Shikshak]
const pairs = [
  ["Limited to text-based interactions.", "Voice-first interactions for real simulation."],
  ["Static question banks.", "JD-aware dynamic questions."],
  ["Basic scoring insights.", "Detailed multi-band scoring reports."],
  ["Delayed coding evaluation.", "Real-time code analysis and feedback."],
  ["Session access restrictions.", "Free first minute, then pay per interview."],
];

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  // play once, when the section first comes into view
  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          watcher.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <section id="why" className={seen ? "why in" : "why"} ref={ref}>
      <p className="why-label">// VS THE REST</p>
      <h2>
        <BlurUp text="Experience high-fidelity preparation." />
        <BlurUp text="Built for mastery." delay={0.4} wordClass="why-accent" />
      </h2>

      <div className="why-table">
        <div className="why-glow" aria-hidden="true" />
        <div className="why-row why-names" aria-hidden="true">
          <b>OTHER PLATFORMS</b>
          <b>AI SHIKSHAK</b>
        </div>

        {pairs.map(([them, us], i) => (
          <div className="why-row" key={us} style={{ "--i": i } as React.CSSProperties}>
            <p className="why-them">
              <i aria-hidden="true">✕</i>
              <span><small>Other platforms: </small>{them}</span>
            </p>
            <p className="why-us">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 13l5 5L20 6" pathLength="1" />
              </svg>
              <span><small>AI Shikshak: </small>{us}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}