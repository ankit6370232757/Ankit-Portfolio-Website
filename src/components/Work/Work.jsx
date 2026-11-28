import PropTypes from "prop-types";
import {
  FiArrowUpRight,
  FiBriefcase,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiHeart,
  FiScissors,
} from "react-icons/fi";
import { projects } from "../../constants";

const artworkIcons = {
  portfolio: FiBriefcase,
  salon: FiScissors,
  healthcare: FiHeart,
};

const ProjectArtwork = ({ project }) => {
  const Icon = artworkIcons[project.visual] || FiBriefcase;

  return (
    <div
      className={`project-artwork project-artwork--${project.visual}`}
      aria-hidden="true"
    >
      <div className="artwork-window">
        <span className="artwork-icon"><Icon /></span>
        <span className="artwork-lines"><span /><span /><span /></span>
      </div>
      <span className="project-artwork-label">{project.title}</span>
    </div>
  );
};

ProjectArtwork.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    visual: PropTypes.string,
  }).isRequired,
};

const Work = () => {
  const sortedProjects = [...projects].sort(
    (first, second) => Number(Boolean(second.featured)) - Number(Boolean(first.featured))
  );

  return (
    <section id="work" className="content-section">
      <div className="site-container">
        <header className="section-heading">
          <p className="section-kicker">Selected work</p>
          <h2 className="section-title">Projects</h2>
          <p className="section-description">
            A mix of full-stack products, useful experiments, and interfaces built to solve real problems.
          </p>
        </header>

        <div className="projects-grid">
          {sortedProjects.map((project, index) => (
            <article className="project-card" key={project.id}>
              {project.image ? (
                <img
                  className="project-image"
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                />
              ) : (
                <ProjectArtwork project={project} />
              )}
              <div className="project-content">
                <span className="project-index">PROJECT {String(index + 1).padStart(2, "0")}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags" aria-label="Project technologies">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.github && (
                    <a
                      className="project-action"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiGithub aria-hidden="true" />
                      Source
                    </a>
                  )}
                  {project.webapp && (
                    <a
                      className="project-action"
                      href={project.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.webappLabel?.toLowerCase().includes("download")
                        ? <FiDownload aria-hidden="true" />
                        : <FiExternalLink aria-hidden="true" />}
                      {project.webappLabel || "Live demo"}
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
