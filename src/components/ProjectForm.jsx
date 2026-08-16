import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    const newProject = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
    };

    onAddProject(newProject);

    setTitle("");
    setDescription("");
  }

  return (
    <section className="panel">
      <h2 className="panel__heading">Add project</h2>
      <form className="project-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Title</span>
          <input
            type="text"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. 1969 Camaro Restoration"
          />
        </label>

        <label className="field">
          <span className="field__label">Description</span>
          <textarea
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="What was the project, and what did you make?"
            rows={4}
          />
        </label>

        <button type="submit" className="btn btn--primary">
          Add project
        </button>
      </form>
    </section>
  );
}

export default ProjectForm;
