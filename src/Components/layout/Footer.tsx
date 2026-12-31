import logo from "../../assets/logo.svg";
import "./Footer.css";

// replace each "#" with the real link
const company = [
  ["About AI Shikshak", "#"],
  ["IELTS Speaking practice", "#modes"],
  ["Mock interview by role", "#modes"],
  ["Pricing", "#pricing"],
];
const legal = [
  ["Privacy", "#"],
  ["Terms", "#"],
  ["Refunds", "#"],
];
const social = [
  ["Facebook", "#"],
  ["X", "#"],
  ["Instagram", "#"],
  ["LinkedIn", "#"],
];

function Links({ title, items, className }: { title: string; items: string[][]; className?: string }) {
  return (
    <nav aria-label={title}>
      <h4>{title}</h4>
      <ul className={className}>
        {items.map(([label, href]) => (
          <li key={label}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">
            <img src={logo} alt="" />
            <span><b>AI</b> Shikshak</span>
          </p>
          <p>Empowering candidates with realistic AI mock interviews and expert-level feedback.</p>
        </div>
        <Links title="Company" items={company} />
        <Links title="Legal" items={legal} />
        <Links title="Follow us" items={social} className="footer-social" />
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} AI Shikshak. All rights reserved.</p>
    </footer>
  );
}