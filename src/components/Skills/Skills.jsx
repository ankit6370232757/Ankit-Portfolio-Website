import { FiCode, FiDatabase, FiLayers, FiTool } from "react-icons/fi";
import { SkillsInfo } from "../../constants";

const categoryIcons = {
  Frontend: FiLayers,
  Backend: FiDatabase,
  Languages: FiCode,
  Tools: FiTool,
  Coursework: FiLayers,
};

const Skills = () => (
  <section id="skills" className="content-section">
    <div className="site-container">
      <header className="section-heading">
        <p className="section-kicker">What I work with</p>
        <h2 className="section-title">Skills &amp; toolkit</h2>
        <p className="section-description">
          Technologies and fundamentals I use to design, build, and ship useful products.
        </p>
      </header>

      <div className="skills-grid">
        {SkillsInfo.map((category) => {
          const Icon = categoryIcons[category.title] || FiCode;

          return (
            <article className="skill-card glass-panel" key={category.title}>
              <div className="skill-card-heading">
                <span className="skill-card-icon"><Icon aria-hidden="true" /></span>
                <h3>{category.title}</h3>
              </div>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <span className="skill-chip" key={skill.name}>
                    {skill.logo && <img src={skill.logo} alt="" loading="lazy" />}
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Skills;
