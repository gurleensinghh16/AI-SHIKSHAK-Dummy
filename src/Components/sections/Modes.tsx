import { useState } from "react";
import { modesData } from "../../data/aidata";
import "./Modes.css";

// icon and small detail boxes for each mode
const extras: Record<string, { icon: string; tags: string[] }> = {
  mock: { icon: "M4 17v-5a8 8 0 0 1 16 0v5 M4 14h4v6H4z M16 14h4v6h-4z", tags: ["Introduction", "Technical", "Behavioural"] },
  dsa: { icon: "M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 5l-4 14", tags: ["Python", "SQL", "Live editor"] },
  ielts: { icon: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z M5 11a7 7 0 0 0 14 0 M12 18v3", tags: ["Fluency", "Lexical", "Grammar", "Pronunciation"] },
};

export default function Modes() {
  const [open, setOpen] = useState(0);
  const total = modesData.modes.length;

  return (
    <section id="modes" className="modes">
      <p className="modes-label">{modesData.label}</p>
      <h2>
        {modesData.title} <span>{modesData.highlight}</span>
      </h2>
      <p className="modes-text">{modesData.text}</p>

      <div className="modes-slider">
        {modesData.modes.map((mode, i) => (
          <article
            key={mode.id}
            className={open === i ? "mode open" : "mode"}
            style={{ "--c": mode.color } as React.CSSProperties}
            onMouseEnter={() => setOpen(i)}
            onClick={() => setOpen(i)}
          >
            <svg className="mode-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d={extras[mode.id]?.icon} />
            </svg>
            <h3>
              <button type="button" aria-expanded={open === i} onFocus={() => setOpen(i)}>
                {mode.title}
              </button>
            </h3>
            <div className="mode-body">
              <p>{mode.text}</p>
              <ul>
                {extras[mode.id]?.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="mode-foot">
                <small>{mode.time}</small>
                <a href="#pricing">{modesData.button}</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="modes-arrows">
        <button type="button" aria-label="Previous mode" onClick={() => setOpen((open + total - 1) % total)}>←</button>
        <button type="button" aria-label="Next mode" onClick={() => setOpen((open + 1) % total)}>→</button>
      </div>

      <p className="modes-links">{modesData.links.join("  ·  ")}</p>
    </section>
  );
}