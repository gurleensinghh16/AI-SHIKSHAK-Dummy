import { navLinks } from "../../data/aidata";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <a href="#" className="brand">
          <span><b>AI</b> Shikshak</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href="#pricing" className="nav-button">Start free</a>
      </nav>
    </header>
  );
}