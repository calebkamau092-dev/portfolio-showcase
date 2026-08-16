import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import initialProjects from "./data";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(newProject) {
    setProjects((currentProjects) => [...currentProjects, newProject]);
  }

  function handleDeleteProject(id) {
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== id)
    );
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <ProjectForm onAddProject={handleAddProject} />

        <section className="panel">
          <h2 className="panel__heading">Projects</h2>
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <ProjectList projects={filteredProjects} onDelete={handleDeleteProject} />
        </section>
      </main>
    </div>
  );
}

export default App;