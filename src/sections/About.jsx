import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function About() {
  const [masters] = portfolioData.education;
  return (
    <section id="about" className="content-section">
      <div className="section-container">
        <div className="section-label">
          <span>01</span>
          <p>About me</p>
        </div>
        <div className="about-grid">
          <div className="about-heading">
            <h2>From circuits <span>to software.</span></h2>
            <div className="about-location">
              <MapPin aria-hidden="true" size={16} />
              <span>{portfolioData.location}</span>
            </div>
          </div>
          <motion.div
            className="about-content"
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
          >
            <p className="about-lead">
              I’m Aravinth, an AI engineer and the founder of GenData Tech.
              My background in electronics still shapes the way I build software.
            </p>
            <p>
              I’m currently pursuing an {masters.degree} at {masters.institution}.
              I’m interested in how teams use data to make decisions about the
              products they build.
            </p>
            <p>
              At GenData Tech, I develop software and teach students how to
              turn their ideas into working applications.
            </p>
            <a href="#education" className="text-link">
              View my education <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
