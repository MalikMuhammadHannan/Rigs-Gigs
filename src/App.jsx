import About from "./components/About";
import Hero from "./components/Hero";
import NavBar from "./components/Navbar";
import Features from "./components/Features";
import WhyChooseUs from "./components/WhyChooseUs";
import Story from "./components/Story";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SoundToggle from "./components/SoundToggle";

function App() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <NavBar />
      <Hero />
      <About />
      <Features />
      <WhyChooseUs />
      <Story />
      <Testimonials />
      <Contact />
      <Footer />
      <SoundToggle />
    </main>
  );
}

export default App;
