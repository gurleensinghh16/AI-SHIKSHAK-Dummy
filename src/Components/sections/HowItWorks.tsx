import { useEffect, useRef, useState } from "react";
import "./HowItWorks.css";

const steps = [
  { title: "Pick a mode", text: "IELTS, mock interview, or DSA. Optionally paste a JD to tailor the questions." },
  { title: "Speak naturally", text: "Real-time voice with live transcription. Mic auto-mutes when the AI is talking — no echo, no awkwardness." },
  { title: "AI evaluates", text: "Multi-dimensional scoring against rubrics. Code is read live during DSA — not after the fact." },
  { title: "Get feedback", text: "Detailed report with band scores, strengths, gaps, and a transcript — in your inbox in seconds." },
];

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // which card is on top depends on how far the section has scrolled
  useEffect(() => {
    const onScroll = () => {
      const box = ref.current!.getBoundingClientRect();
      const progress = -box.top / (box.height - window.innerHeight);
      const index = Math.floor(progress * steps.length);
      setActive(Math.min(Math.max(index, 0), steps.length - 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="how" className="how" ref={ref} style={{ height: `${steps.length * 90 + 40}vh` }}>
      <div className="how-stage">
        <div className="how-copy">
          <h2>
            How it <span>works.</span>
          </h2>
          <h3 className="how-tagline">Mock. Score. Succeed.</h3>
          <p>
            A loop that mirrors a real interview — with feedback fast enough to actually change
            behaviour.
          </p>
        </div>

        <ol className="how-stack">
          {steps.map((step, i) => {
            const depth = i - active; // 0 = front, below 0 = already passed
            return (
              <li
                key={step.title}
                className="how-card"
                style={{
                  zIndex: steps.length - i,
                  opacity: depth < 0 ? 0 : 1,
                  transform:
                    depth < 0
                      ? "translateY(-70px) rotate(-5deg)"
                      : `translateX(${depth * 22}px) scale(${1 - depth * 0.05})`,
                }}
              >
                <b>0{i + 1}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}