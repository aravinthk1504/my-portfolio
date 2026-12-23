import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

function Experience() {
  return (
    <section id="experience" className="content-section">
      <div className="section-container">
        <div className="section-label">
          <span>03</span>
          <p>Experience</p>
        </div>
        <div className="experience-header">
          <h2>Internships <span>& training.</span></h2>
        </div>
        <div className="experience-list">
          {portfolioData.experience.map((experience) => (
            <motion.article
              className="experience-item"
              key={experience.role}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
            >
              <div className="experience-year">{experience.year}</div>
              <div className="experience-icon">
                <BriefcaseBusiness aria-hidden="true" size={20} />
              </div>
              <div className="experience-main">
                <h3>{experience.role}</h3>
                <h4>{experience.company}</h4>
                {experience.coursework && (
                  <div className="coursework">{experience.coursework} & internship</div>
                )}
                <p>{experience.description}</p>
                <div className="experience-tags">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
