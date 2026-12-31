import { useEffect, useRef, useState } from "react";
import "./Feedback.css";

// Put the address of your full sample report here
const REPORT_LINK = "#";

// "Mock interview" is from your original site. The other two are PLACEHOLDERS: replace them.
const reports = [
  {
    tab: "Mock interview", title: "AI mock interview", score: 74, max: 100, verdict: "Nearly there",
    skills: [["Technical", 76], ["Communication", 80], ["Problem solving", 71], ["Behavioural", 68]],
    good: "Explained idempotent payment APIs precisely: key, same transaction, stored result, expiry",
    moment: "Generic scaling answer",
    quote: "I'd add read replicas and a cache in front of the database, and maybe shard it later if writes become the problem.",
    tip: "Name the bottleneck first: 'writes to the payments table', then why replicas don't help writes.",
  },
  {
    tab: "DSA coding", title: "DSA coding round", score: 70, max: 100, verdict: "Nearly there",
    skills: [["Approach", 75], ["Code quality", 72], ["Complexity", 62], ["Communication", 71]],
    good: "Talked through a brute force solution first, then improved it with a hash map",
    moment: "Skipped edge cases",
    quote: "I think this works, I'll just submit it.",
    tip: "Before submitting, test an empty input, a single item and duplicates out loud.",
  },
  {
    tab: "IELTS Speaking", title: "IELTS Speaking test", score: 6.5, max: 9, verdict: "Good progress",
    skills: [["Fluency", 6.5], ["Vocabulary", 7], ["Grammar", 6], ["Pronunciation", 6.5]],
    good: "Gave developed answers with clear examples and natural linking phrases",
    moment: "Repeated vocabulary",
    quote: "It was a very good place and the food was also very good.",
    tip: "Swap repeated words for precise ones: 'a charming spot with delicious food'.",
  },
] as const;

export default function Feedback() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState(0);
  const [seen, setSeen] = useState(false);
  const report = reports[mode];

  // start the score animations when the section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSeen(true),
      { threshold: 0.2 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="feedback" className={`feedback${seen ? " seen" : ""}`} ref={ref}>
      <header className="fb-head">
        <p className="fb-eyebrow">What you get back</p>
        <h2>
          A report that reads like a <span>senior reviewer</span> wrote it.
        </h2>
        <p>Pick a mode to see a full sample report: scores, what went well, and the exact moments to fix.</p>
      </header>

      <div className="fb-tabs" role="group" aria-label="Report type">
        {reports.map((r, i) => (
          <button key={r.tab} type="button" aria-pressed={i === mode} onClick={() => setMode(i)}>
            {r.tab}
          </button>
        ))}
      </div>

      {/* the key replays the animations when the tab changes */}
      <article className="fb-card" key={mode}>
        <div className="fb-summary">
          <div className="fb-ring">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <linearGradient id="fb-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#4ade80" />
                  <stop offset="1" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
              <circle className="track" cx="60" cy="60" r="52" />
              <circle
                className="value" cx="60" cy="60" r="52" pathLength="100"
                style={{ strokeDashoffset: seen ? 100 - (report.score / report.max) * 100 : 100 }}
              />
            </svg>
            <p><b>{report.score}</b><small>/ {report.max}</small></p>
          </div>
          <p className="fb-label">Overall score · Sample report</p>
          <h3>{report.title}</h3>
          <p className="fb-verdict">{report.verdict}</p>
        </div>

        <ul className="fb-skills">
          {report.skills.map(([name, value], i) => (
            <li key={name}>
              <span>{name}</span>
              <b>{value}</b>
              <div>
                <i style={{ width: `${(value / report.max) * 100}%`, animationDelay: `${i * 0.12}s` }} />
              </div>
            </li>
          ))}
        </ul>

        <div className="fb-note good">
          <p className="fb-label">What went well</p>
          <p>{report.good}</p>
        </div>

        <div className="fb-note fix">
          <p className="fb-label">Moment to fix · {report.moment}</p>
          <blockquote>“{report.quote}”</blockquote>
          <p><strong>Try:</strong> {report.tip}</p>
        </div>

        <a className="fb-button" href={REPORT_LINK}>Open the full sample report →</a>
      </article>
    </section>
  );
}
