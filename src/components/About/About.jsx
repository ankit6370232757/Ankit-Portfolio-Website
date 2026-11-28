import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import { FiArrowDown, FiArrowUpRight, FiCode, FiLayers, FiMapPin } from "react-icons/fi";
import profileImage from "../../assets/ankit-rath-portrait.jpeg";

const About = () => (
  <section id="about" className="hero-section site-container">
    <div className="hero-layout">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Full-stack developer
        </p>
        <h1 className="hero-title">
          Hi, I’m Ankit
          <span>Kumar Rath.</span>
        </h1>
        <div className="hero-role">
          <span className="hero-role-label">I build </span>
          <ReactTypingEffect
            text={["full-stack products.", "thoughtful web experiences.", "apps that solve real problems."]}
            speed={75}
            eraseSpeed={35}
            typingDelay={350}
            eraseDelay={1700}
          />
        </div>
        <p className="hero-description">
          A developer working across React, Node.js and Spring Boot. I enjoy turning
          real-world workflows into responsive interfaces, dependable APIs and
          useful products.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="/Ankit-Kumar-Rath-CV.pdf" download>
            <FiArrowDown aria-hidden="true" />
            Download résumé
          </a>
          <a className="button-secondary" href="#work">
            Explore projects
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="hero-note">
          <FiMapPin aria-hidden="true" />
          <span>B.Tech, Information Technology · GIET</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Portrait and developer profile">
        <div className="cube-scene" aria-hidden="true">
          <div className="cube">
            <span className="cube-face cube-face--front" />
            <span className="cube-face cube-face--back" />
            <span className="cube-face cube-face--right" />
            <span className="cube-face cube-face--left" />
            <span className="cube-face cube-face--top" />
            <span className="cube-face cube-face--bottom" />
          </div>
        </div>
        <div className="float-badge float-badge--top">
          <FiCode aria-hidden="true" />
          MERN stack
        </div>
        <div className="float-badge float-badge--bottom">
          <FiLayers aria-hidden="true" />
          Spring Boot · React
        </div>
        <Tilt
          className="portrait-card"
          tiltMaxAngleX={9}
          tiltMaxAngleY={9}
          perspective={900}
          scale={1.025}
          transitionSpeed={900}
          gyroscope={false}
        >
          <div className="portrait-frame">
            <img src={profileImage} alt="Ankit Kumar Rath" fetchpriority="high" />
            <div className="portrait-caption">
              <div>
                <strong>Ankit Kumar Rath</strong>
                <span>Full-stack developer</span>
              </div>
              <span className="portrait-caption-mark">
                <FiCode aria-hidden="true" />
              </span>
            </div>
          </div>
        </Tilt>
      </div>
    </div>
  </section>
);

export default About;
