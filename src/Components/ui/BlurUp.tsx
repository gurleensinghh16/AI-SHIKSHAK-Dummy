import { useEffect, useRef, useState } from "react";
import "./BlurUp.css";

type Props = { text: string; delay?: number; wordClass?: string };

// words rise out of a blur, one after another, when scrolled into view
export default function BlurUp({ text, delay = 0, wordClass = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        watcher.disconnect();
      }
    });
    watcher.observe(ref.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <span ref={ref} className={seen ? "blur-up in" : "blur-up"}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className={`blur-word ${wordClass}`} style={{ transitionDelay: `${delay + i * 0.12}s` }}>
            {word}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}