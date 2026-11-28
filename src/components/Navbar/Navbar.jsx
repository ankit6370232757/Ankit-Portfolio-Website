import { useEffect, useState } from "react";
import { FiCode, FiGithub, FiLinkedin, FiMenu, FiX } from "react-icons/fi";

const menuItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = menuItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <a
          className="brand"
          href="#about"
          aria-label="Ankit Kumar Rath — home"
          onClick={() => setIsOpen(false)}
        >
          <span className="brand-mark"><FiCode aria-hidden="true" /></span>
          <span>Ankit Rath</span>
        </a>

        <ul
          id="mobile-navigation"
          className={`nav-links${isOpen ? " nav-links--open" : ""}`}
        >
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                className={`nav-link${activeSection === item.id ? " nav-link--active" : ""}`}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            className="nav-social"
            href="https://github.com/ankit6370232757"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FiGithub aria-hidden="true" />
          </a>
          <a
            className="nav-social"
            href="https://www.linkedin.com/in/ankit-kumar-rath-609020339/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin aria-hidden="true" />
          </a>
          <a className="nav-contact" href="#contact">Let’s talk</a>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
