import Navbar from "./Components/layout/Navbar";
import Hero from "./Components/sections/Hero"; 
import Modes from "./Components/sections/Modes";
import HowItWorks from "./Components/sections/HowItWorks";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
      <Hero/>
      <Modes />
      <HowItWorks/>
        <section id="why" className="placeholder">Why us</section>
        <section id="feedback" className="placeholder">Feedback</section>
        <section id="pricing" className="placeholder">Pricing</section>
        <section id="cta" className="placeholder">Final call to action</section>
      </main>
      {/* Footer */}
    </>
  );
}