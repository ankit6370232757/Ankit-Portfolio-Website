import { education } from "../../constants";

const Education = () => (
  <section id="education" className="content-section">
    <div className="site-container">
      <header className="section-heading">
        <p className="section-kicker">The foundations</p>
        <h2 className="section-title">Education</h2>
        <p className="section-description">
          The academic milestones behind my interest in software and technology.
        </p>
      </header>

      <div className="education-list">
        {education.map((item) => (
          <article className="education-card glass-panel" key={item.id}>
            <div className="education-logo">
              <img src={item.img} alt="" loading="lazy" />
            </div>
            <div>
              <div className="education-topline">
                <div>
                  <h3 className="education-degree">{item.degree}</h3>
                  <p className="education-school">{item.school}</p>
                </div>
                <span className="education-date">{item.date}</span>
              </div>
              <span className="education-grade">{item.grade}</span>
              <p className="education-description">{item.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
