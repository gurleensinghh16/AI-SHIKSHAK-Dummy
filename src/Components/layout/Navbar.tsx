import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { navLinks } from "../../data/aidata";
import logo from "../../assets/logo.svg";
import "./Navbar.css";

type Blob = { left: number; right: number; show: boolean; dir: "left" | "right" | "none" };

export default function Navbar() {
  const listRef = useRef<HTMLUListElement>(null);
  const [blob, setBlob] = useState<Blob>({ left: 0, right: 0, show: false, dir: "none" });
  const [hover, setHover] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);

  function moveTo(index: number | null) {
    setHover(index);
    const list = listRef.current;
    if (!list || index === null) {
      setBlob((b) => ({ ...b, show: false }));
      return;
    }
    const item = list.children[index + 1] as HTMLElement; // child 0 is the blob layer
    const left = item.offsetLeft;
    const right = list.clientWidth - left - item.offsetWidth;

    setBlob((b) => ({
      left,
      right,
      show: true,
      // no sliding when the blob first appears
      dir: !b.show ? "none" : left > b.left ? "right" : "left",
    }));
  }
  useEffect(() => {
  let last: number | null = null;

  const onScroll = () => {
    let found: number | null = null;
    let closest = -Infinity;
    navLinks.forEach((link, i) => {
      const top = document.getElementById(link.href.slice(1))?.getBoundingClientRect().top;
      // the section that most recently passed the upper part of the screen
      if (top !== undefined && top <= window.innerHeight * 0.4 && top > closest) {
        closest = top;
        found = i;
      }
    });

    if (found !== last) {
      last = found;
      setActive(found);
      moveTo(found);
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []);

  // soft light that follows the mouse on the glass
  function glow(e: MouseEvent<HTMLElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  }

  const current = hover ?? active;

  return (
    <header className="navbar">
      <a href="#" className="brand" onClick={() => { setActive(null); moveTo(null); }}>
        <img src={logo} alt="" className="brand-logo" />
        <span className="brand-name"><b>AI</b> Shikshak</span>
      </a>

      <nav className="navbar-inner" onMouseMove={glow}>
        <span className="stars" aria-hidden="true" />
        <span className="comet" aria-hidden="true" />
        <ul
          className="nav-links"
          ref={listRef}
          onMouseLeave={() => moveTo(active)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) moveTo(active);
          }}
        >
          <li className="blob-layer" aria-hidden="true">
            <span
              className={`blob to-${blob.dir}`}
              style={{ left: blob.left, right: blob.right, opacity: blob.show ? 1 : 0 }}
            />
          </li>
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={current === i ? "on" : undefined}
                onMouseEnter={() => moveTo(i)}
                onFocus={() => moveTo(i)}
                onClick={() => setActive(i)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a href="#pricing" className="nav-button">Start free</a>
    </header>
  );
}
