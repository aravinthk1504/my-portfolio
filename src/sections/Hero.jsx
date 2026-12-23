import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { portfolioData } from "../data/portfolioData";

function Hero() {
  const { name, contact } = portfolioData;
  return (
    <section id="home" className="hero" tabIndex={-1}>
      <div className="hero-grid">
        <div className="hero-content">
          <p className="eyebrow">AI engineer • Founder of GenData Tech</p>
          <h1>Aravinth <span>Kanagaraj</span></h1>
          <p className="hero-description">
            I build machine learning applications, connect sensors to software
            and automate deployments. I also teach students how to build their
            first projects.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              View My Work <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <a href="#contact" className="secondary-button">Let’s Connect</a>
          </div>
          <div className="social-links">
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub aria-hidden="true" size={21} />
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin aria-hidden="true" size={21} />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email Aravinth">
              <Mail aria-hidden="true" size={21} />
            </a>
          </div>
        </div>
        <motion.div
          className="hero-image-wrapper"
          initial={{ scale: 0.97 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-image-card">
            <img
              src={`${import.meta.env.BASE_URL}profile.jpg`}
              alt={name}
              width="896"
              height="1093"
              fetchPriority="high"
            />
            <div className="image-overlay">AI • DATA • SOFTWARE</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
