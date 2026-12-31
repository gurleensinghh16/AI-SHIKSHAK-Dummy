import Navbar from "./Components/layout/Navbar";
import Hero from "./Components/sections/Hero"; 
import Modes from "./Components/sections/Modes";
import HowItWorks from "./Components/sections/HowItWorks.tsx";
import WhyUs from "./Components/sections/WhyUs";
import Feedback from "./Components/sections/Feedback.tsx";
import Footer from "./Components/layout/Footer.tsx";
import Pricing from "./Components/sections/Pricing.tsx";
export default function App() {
  return (
    <>
      <Navbar />
      <main>
      <Hero/>
      <Modes />
      <HowItWorks/>
      <WhyUs/>
      <Feedback />
      <Pricing />
      </main>
      <Footer/>
    </>
  );
}