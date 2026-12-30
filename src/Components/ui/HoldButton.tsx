import { useEffect, useRef, useState, type ReactNode } from "react";
import "./HoldButton.css";

const HOLD_MS = 900; // keep in step with the fill time in HoldButton.css

type Props = { children: ReactNode; onComplete: () => void };

export default function HoldButton({ children, onComplete }: Props) {
  const [holding, setHolding] = useState(false);
  const timer = useRef(0);

  const cancel = () => {
    clearTimeout(timer.current);
    setHolding(false);
  };
  const start = () => {
    cancel();
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setHolding(false);
      onComplete();
    }, HOLD_MS);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className={holding ? "hero-button hold is-holding" : "hero-button hold"}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(e) => e.preventDefault()}
      // keyboard users just press Enter or Space
      onClick={(e) => e.detail === 0 && onComplete()}
    >
      <span>{children}</span>
    </button>
  );
}