import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onDelete }) {
  if (projects.length === 0) {
    return <p className="empty-state">No projects match your search yet.</p>;
  }

  return (
    <ul className="project-list">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default ProjectList;