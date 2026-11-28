import { FiGithub, FiLinkedin } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-container footer-inner">
      <a className="footer-brand" href="#about">Ankit <span>Kumar Rath</span></a>

      <nav className="footer-nav" aria-label="Footer navigation">
        {[
          ["About", "about"],
          ["Skills", "skills"],
          ["Experience", "experience"],
          ["Projects", "work"],
          ["Education", "education"],
          ["Contact", "contact"],
        ].map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
      </nav>

      <div className="footer-socials">
        <a
          href="https://github.com/ankit6370232757"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
        >
          <FiGithub aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/ankit-kumar-rath-609020339/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
        >
          <FiLinkedin aria-hidden="true" />
        </a>
        <a
          href="https://www.instagram.com/a_n_k_i_t___rath__39/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram profile"
        >
          <FaInstagram aria-hidden="true" />
        </a>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Ankit Kumar Rath. Built with care.
      </p>
    </div>
  </footer>
);

export default Footer;
