import { motion } from "framer-motion";
import { ArrowUpRight, Brain, Eye, MessageSquare, Cpu, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

// Add a public github or demo URL only when it's ready to share.
const projects = [
  {
    category: "Machine learning",
    title: "Water Potability Prediction",
    description: "A classifier that estimates water potability from sensor readings and chemical measurements.",
    details: "I cleaned the water quality data, selected features and evaluated a Random Forest classifier. I used Flask to make the model’s prediction available through a web application.",
    technologies: ["Python", "scikit-learn", "Flask", "Pandas", "NumPy"],
    icon: Brain,
  },
  {
    category: "Computer vision",
    title: "Waste Classification with Transformers",
    description: "An image classifier that sorts waste into recyclable, organic and hazardous categories.",
    details: "I collected and labelled images, augmented the training data and used transfer learning to adapt a transformer model to the three waste categories.",
    technologies: ["Python", "TensorFlow", "Transformers", "OpenCV"],
    icon: Eye,
  },
  {
    category: "IoT / Edge AI",
    title: "Crop Health & Irrigation Monitoring",
    description: "An ESP32 system for monitoring crop conditions and automating irrigation.",
    details: "I connected field sensors to an ESP32, used Edge Impulse for local analysis and linked the device to Blynk so crop conditions could be checked remotely.",
    technologies: ["ESP32", "Edge Impulse", "Blynk", "IoT"],
    icon: Cpu,
  },
  {
    category: "Natural language processing",
    title: "Text Summarization",
    description: "A Python application that turns long passages into short summaries.",
    details: "I built a text processing workflow to identify key information in a passage and present it in a shorter form that readers can scan before opening the full text.",
    technologies: ["Python", "NLP", "Text Processing"],
    icon: MessageSquare,
  },
];

function Projects() {
  return (
    <section id="projects" className="content-section projects-section">
      <div className="section-container">
        <div className="section-label">
          <span>05</span>
          <p>Selected projects</p>
        </div>
        <div className="projects-header">
          <h2>Projects <span>I’ve built.</span></h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ y: 16 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
              >
                <div className="project-top">
                  <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                  <div className="project-icon"><Icon size={21} aria-hidden="true" /></div>
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.technologies.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <details className="project-details">
                  <summary>
                    <span>Project details<span className="sr-only"> for {project.title}</span></span>
                    <ChevronDown aria-hidden="true" size={18} />
                  </summary>
                  <p>{project.details}</p>
                  {project.github?.startsWith("https://") && (
                    <a className="text-link" href={project.github} target="_blank" rel="noreferrer">
                      <FaGithub aria-hidden="true" /> GitHub
                    </a>
                  )}
                  {project.demo?.startsWith("https://") && (
                    <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
                      Live demo <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                  )}
                </details>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
