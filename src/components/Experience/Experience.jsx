import { experiences } from "../../constants";

const Experience = () => (
  <section id="experience" className="content-section">
    <div className="site-container">
      <header className="section-heading">
        <p className="section-kicker">Where I’ve learned</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-description">
          Hands-on engineering experience and the teams that helped shape my approach.
        </p>
      </header>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article className="experience-card glass-panel" key={experience.id}>
            <div className="experience-logo">
              <img src={experience.img} alt="" loading="lazy" />
            </div>
            <div>
              <div className="experience-topline">
                <div>
                  <h3 className="experience-role">{experience.role}</h3>
                  <p className="experience-company">{experience.company}</p>
                </div>
                <span className="experience-date">{experience.date}</span>
              </div>
              <p className="experience-description">{experience.desc}</p>
              <ul className="tag-list" aria-label="Experience technologies">
                {experience.skills.map((skill) => <li key={skill}>{skill.trim()}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
