import { useState, useEffect } from "react";
import Loader from "./components/Loader";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Connect from "./components/Connect";
import Footer from "./components/Footer";
import Journey from "./components/Journey";
import AOS from "aos";
import "aos/dist/aos.css";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

 return (
  <>
    {loading && <Loader />}

    <Navbar />
    <Hero />
    <About />
    <Journey />
    <Skills />
    <Projects />
    <Experience />
    <Achievements />
    <Certifications />
    <Connect />
    <Footer />
  </>
);
}
export default App;