import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  FileText,
} from "lucide-react";

function Resume() {
  const resumePath = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <section id="resume" className="content-section resume-section">
      <div className="section-container">

        <div className="section-label">
          <span>08</span>
          <p>RESUME</p>
        </div>

        <div className="resume-card">

          <motion.div
            className="resume-icon"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            <FileText size={28} />
          </motion.div>

          <motion.div
            className="resume-content"
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
          >
            <h2>My <span>résumé.</span></h2>
            <p>Education, internships, technical skills and selected projects in a two-page PDF.</p>

            <div className="resume-actions">

              <a
                href={resumePath}
                target="_blank"
                rel="noreferrer"
                className="resume-primary"
              >
                View Resume
                <ArrowUpRight size={17} />
              </a>

              <a
                href={resumePath}
                download="Aravinth-Kanagaraj-Resume.pdf"
                className="resume-secondary"
              >
                Download PDF
                <ArrowDownToLine size={17} />
              </a>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Resume;

