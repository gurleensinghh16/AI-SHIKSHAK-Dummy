import Navbar from "./Components/layout/Navbar";
import Hero from "./Components/sections/Hero"; 
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero/>
        <section id="modes" className="placeholder">Practice modes</section>
        <section id="how" className="placeholder">How it works</section>
        <section id="why" className="placeholder">Why us</section>
        <section id="feedback" className="placeholder">Feedback</section>
        <section id="pricing" className="placeholder">Pricing</section>
        <section id="cta" className="placeholder">Final call to action</section>
      </main>
      {/* Footer */}
    </>
  );
}