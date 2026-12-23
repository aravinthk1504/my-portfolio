import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Impact from "./sections/Impact";
import About from "./sections/About";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Startup from "./sections/Startup";
import Training from "./sections/Training";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";
import { portfolioData } from "./data/portfolioData";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#home" className="skip-link">Skip to main content</a>
      <Navbar />
      <main>
        <Hero />
        <Impact />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Startup />
        <Training />
        <Resume />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
      </footer>
    </MotionConfig>
  );
}

export default App;
