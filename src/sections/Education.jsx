import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function Education() {
  return (
    <section id="education" className="content-section">
      <div className="section-container">
        <div className="section-label">
          <span>02</span>
          <p>Education</p>
        </div>
        <div className="education-layout">
          <div className="education-intro">
            <h2>My academic <span>background.</span></h2>
            <p>
              My studies started with electrical circuits and electronics.
              I moved into machine learning to explore what software can
              learn from the data those systems collect.
            </p>
          </div>
          <div className="education-list">
            {portfolioData.education.map((entry) => (
              <motion.article
                className="education-card"
                key={entry.degree}
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
              >
                <div className="education-icon">
                  <GraduationCap aria-hidden="true" size={25} />
                </div>
                <div className="education-details">
                  {entry.status && <div className="education-status">{entry.status}</div>}
                  {entry.year && <div className="education-year">{entry.year}</div>}
                  <h3>{entry.degree}</h3>
                  <p className="institution">{entry.institution}</p>
                  {entry.affiliation && <p>{entry.affiliation}</p>}
                  <div className="education-tags">
                    {entry.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
