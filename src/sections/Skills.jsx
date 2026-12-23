import { motion } from "framer-motion";

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    description: "Languages I use for software, data analysis and automation.",
    skills: [
      "Python",
      "Java",
      "SQL",
      "Bash",
      "R",
      "JavaScript",
    ],
  },

  {
    number: "02",
    title: "AI & Machine Learning",
    description: "Models for classifying images, analysing text and making predictions.",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "scikit-learn",
      "TensorFlow",
      "PyTorch",
    ],
  },

  {
    number: "03",
    title: "Development",
    description: "Tools and frameworks for building modern applications.",
    skills: [
      "React",
      "HTML",
      "CSS",
      "Flask",
      "Django",
      "Node.js",
      "REST APIs",
    ],
  },

  {
    number: "04",
    title: "Data",
    description: "Tools for working with, analyzing and presenting data.",
    skills: [
      "Pandas",
      "NumPy",
      "MySQL",
      "Data Analysis",
      "Data Visualization",
      "Power BI",
    ],
  },

  {
    number: "05",
    title: "DevOps",
    description: "Technologies for version control, deployment and infrastructure.",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GitLab CI/CD",
      "Azure DevOps",
      "Grafana",
      "Splunk",
      "Prometheus",
      "CircleCI",
    ],
  },

  {
    number: "06",
    title: "IoT & Edge AI",
    description: "Hardware and tools for sensing, monitoring and on-device analysis.",
    skills: [
      "ESP32",
      "Arduino",
      "Raspberry Pi",
      "Edge Impulse",
      "Blynk",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="content-section skills-section">

      <div className="section-container">

        <div className="section-label">
          <span>04</span>
          <p>TECHNICAL SKILLS</p>
        </div>

        <div className="skills-header">

          <h2>My technical <span>toolkit.</span></h2>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: (index % 2) * 0.06,
              }}
            >
              <div className="skill-number">
                {group.number}
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;