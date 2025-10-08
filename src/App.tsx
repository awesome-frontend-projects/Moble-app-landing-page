import AllInOne from "./components/AllInOne";
import Features from "./components/Features";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import StatusSec from "./components/StatsSec";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <AllInOne />
        <HowItWorks />
        <StatusSec />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </>
  );
};

export default App;
