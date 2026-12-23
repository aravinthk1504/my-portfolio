import {
  ArrowUpRight,
  Brain,
  Code2,
  Smartphone,
  Cpu,
  GraduationCap,
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI/ML & Data Science",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
  },
  {
    icon: Code2,
    title: "Web & Software Development",
  },
  {
    icon: Smartphone,
    title: "App Development",
  },
  {
    icon: Cpu,
    title: "IoT & Intelligent Systems",
  },
  {
    icon: GraduationCap,
    title: "Technical Training",
  },
];

function Startup() {
  return (
    <section id="startup" className="content-section startup-section">
      <div className="section-container">
        <div className="section-label">
          <span>06</span>
          <p>Startup</p>
        </div>
        <div className="startup-header">
          <div className="startup-title">
            <h2>GenData <span>Tech.</span></h2>
            <p className="startup-role">Founder & Technology Lead</p>
          </div>
          <div className="startup-description">
            <p>
              I founded GenData Tech to build software for businesses and
              teach students the skills we use in our projects.
            </p>
            <p>
              I’m developing Jukushi, a learning platform where each college
              can manage its own students, instructors and courses.
            </p>
            <a href="https://gendatatech.com" target="_blank" rel="noreferrer" className="text-link">
              Visit GenData Tech <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
        <div className="services-grid">
          {services.map(({ title, icon: Icon }) => (
            <div className="service-item" key={title}>
              <div className="service-icon"><Icon aria-hidden="true" size={20} /></div>
              <h3>{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Startup;
