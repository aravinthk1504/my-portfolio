import { Brain, Code2, Database, Cpu, Cloud, Smartphone } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const trainingAreas = [
  { icon: Brain, title: "AI & Machine Learning" },
  { icon: Database, title: "Data Science" },
  { icon: Cpu, title: "IoT Development" },
  { icon: Code2, title: "MERN Stack" },
  { icon: Cloud, title: "DevOps" },
  { icon: Smartphone, title: "Mobile Development" },
];

function Training() {
  const { studentsTrained, trainingTopics, trainingProjects } = portfolioData.stats;
  return (
    <section id="training" className="content-section training-section">
      <div className="section-container">
        <div className="section-label">
          <span>07</span>
          <p>Training & mentoring</p>
        </div>
        <div className="training-header">
          <h2>Teaching <span>through projects.</span></h2>
          <p>
            I’ve trained {studentsTrained} students across {trainingTopics} technical
            topics. My sessions include {trainingProjects} training projects where
            students practise writing, testing and debugging code.
          </p>
        </div>
        <div className="training-grid">
          {trainingAreas.map(({ icon: Icon, title }) => (
            <div className="training-card" key={title}>
              <Icon aria-hidden="true" size={20} />
              <h3>{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Training;
