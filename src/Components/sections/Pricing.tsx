import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import "./Pricing.css";

// Put your sign-up / payment address here
const SIGNUP_LINK = "#";

// ₹80 and the free minute come from your site. The pack is a PLACEHOLDER: set your real offer.
const plans = [
  {
    name: "Free trial", about: "Try a real voice interview first.", price: "0", unit: "first minute",
    button: "Try for free",
    features: ["1 minute free", "No card needed", "Real-time voice AI"],
  },
  {
    name: "Per interview", about: "Pay only when you practise.", price: "80", unit: "from, per interview",
    button: "Start interview", featured: true,
    features: ["Mock interview, DSA or IELTS", "Questions tailored to your JD", "Live transcript", "Detailed score report", "Report sent to your inbox"],
  },
  {
    name: "Interview pack", about: "For a full placement season.", price: "350", unit: "for 5 interviews",
    button: "Get the pack",
    features: ["5 full interviews", "Use any mode", "A report after every round", "Track your improvement"],
  },
];

// each wave: height on screen, size, length, speed, opacity
const WAVES = [
  [0.46, 46, 0.008, 0.9, 0.7], [0.48, 34, 0.011, -0.7, 0.4], [0.5, 26, 0.015, 1.2, 0.25],
  [0.82, 38, 0.006, 0.5, 0.5], [0.85, 50, 0.009, -0.45, 0.3], [0.88, 30, 0.013, 0.8, 0.22], [0.91, 44, 0.007, -0.6, 0.16],
];

function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;

    const draw = (time: number) => {
      const t = time / 1000;
      const color = ctx.createLinearGradient(0, 0, width, 0);
      color.addColorStop(0, "#4ade80");
      color.addColorStop(0.5, "#2dd4bf");
      color.addColorStop(1, "#22d3ee");
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;

      for (const [y, size, length, speed, alpha] of WAVES) {
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        for (let x = 0; x <= width + 6; x += 6) {
          // a second, slower wave makes the height swell like a voice
          const swell = 0.55 + 0.45 * Math.sin(x * 0.0035 - t * speed * 0.8);
          const py = height * y + Math.sin(x * length + t * speed * 1.6) * size * swell;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    };

    // only animate while the section is on screen
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    resize();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="pr-waves" aria-hidden="true" />;
}

// light on the glass follows the mouse
function shine(e: MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <Waves />

      <header className="pr-head">
        <p>Pricing</p>
        <h2>
          Pay for practice, <span>not subscriptions.</span>
        </h2>
      </header>

      <div className="pr-grid">
        {plans.map((plan) => (
          <article key={plan.name} className={`pr-card${plan.featured ? " featured" : ""}`} onMouseMove={shine}>
            <div className="pr-top">
              {plan.featured && <em>Popular</em>}
              <h3>{plan.name}</h3>
              <p>{plan.about}</p>
              <div className="pr-price">
                <sup>₹</sup>
                <b>{plan.price}</b>
                <small>{plan.unit}</small>
              </div>
            </div>
            <a className="pr-button" href={SIGNUP_LINK}>{plan.button}</a>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
