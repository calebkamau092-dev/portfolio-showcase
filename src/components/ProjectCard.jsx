function ProjectCard({ project, index, onDelete }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <li className="project-card">
      <button
        type="button"
        className="project-card__remove"
        onClick={() => onDelete(project.id)}
        aria-label={`Remove ${project.title}`}
      >
        &times;
      </button>
      <span className="project-card__index">{number}</span>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        {project.description && (
          <p className="project-card__description">{project.description}</p>
        )}
      </div>
    </li>
  );
}

export default ProjectCard;