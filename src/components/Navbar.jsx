import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const navItems = [
  "Home", "About", "Education", "Experience", "Skills",
  "Projects", "Startup", "Training", "Contact", "Resume",
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;

    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function closeOnResize() {
      setOpen(false);
    }

    const desktop = window.matchMedia("(min-width: 1120px)");
    desktop.addEventListener("change", closeOnResize);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <header ref={header} className="navbar">
      <div className="nav-container">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          {portfolioData.name}
        </a>
        <button
          type="button"
          ref={toggle}
          className="mobile-menu"
          onClick={() => setOpen((current) => !current)}
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="primary-nav"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="primary-nav" aria-label="Main" className={open ? "nav-links active" : "nav-links"}>
          {navItems.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              className={name === "Resume" ? "nav-resume" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
