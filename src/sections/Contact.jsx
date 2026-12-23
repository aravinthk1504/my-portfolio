import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { portfolioData } from "../data/portfolioData";

const { email, phone, github, linkedin } = portfolioData.contact;
const channels = [
  { label: "Email", value: email, href: `mailto:${email}`, icon: Mail },
  { label: "Phone", value: phone, href: `tel:${phone.replaceAll(" ", "")}`, icon: Phone },
  { label: "LinkedIn", value: linkedin.replace("https://www.", ""), href: linkedin, icon: FaLinkedin },
  { label: "GitHub", value: github.replace("https://", ""), href: github, icon: FaGithub },
];

function Contact() {
  return (
    <section id="contact" className="content-section contact-section">
      <div className="section-container">
        <div className="section-label">
          <span>09</span>
          <p>Contact</p>
        </div>
        <div className="contact-grid">
          <div className="contact-heading">
            <h2>Have an idea? <span>Let’s talk.</span></h2>
            <p>
              Get in touch about engineering roles, software projects or
              technical training. Tell me what you’re working on and how I can help.
            </p>
            <div className="contact-location">
              <MapPin aria-hidden="true" size={16} />
              <span>{portfolioData.location}</span>
            </div>
          </div>
          <div className="contact-links">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("https:") ? "_blank" : undefined}
                rel="noreferrer"
                className="contact-link"
              >
                <div className="contact-link-icon"><Icon size={20} aria-hidden="true" /></div>
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
                <ArrowUpRight aria-hidden="true" size={19} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
