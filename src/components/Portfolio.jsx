import React, { useEffect, useState } from "react";
import projects from "../generated/projects.json";
import ProjectDetailsModal from "./ProjectDetailsModal";

const categories = [...new Set(projects.flatMap(project => project.categories))];

function projectFromLocation() {
  return projects.find(project => window.location.hash === "#portfolio/" + encodeURIComponent(project.id)) ?? null;
}

export default function Portfolio({ darkTheme }) {
  const [filter, setFilter] = useState(null);
  const [selected, setSelected] = useState(projectFromLocation);
  useEffect(() => {
    const syncProject = () => setSelected(projectFromLocation());
    window.addEventListener("hashchange", syncProject);
    return () => window.removeEventListener("hashchange", syncProject);
  }, []);

  function closeProject() {
    window.history.replaceState(null, "", "#portfolio");
    setSelected(null);
  }
  const visible = filter ? projects.filter(project => project.categories.includes(filter)) : projects;
  return (
    <section id="portfolio" className={"section project-section " + (darkTheme ? "is-dark" : "")} aria-labelledby="projects-heading">
      <div className="container">
        <h2 id="projects-heading">Project portfolio</h2>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {[null, ...categories].map(category => (
            <button type="button" key={category ?? "all"} aria-pressed={category === filter} onClick={() => setFilter(category)}>
              {category ?? "All projects"}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visible.map(project => (
            <a className="project-card" key={project.id} href={"#portfolio/" + encodeURIComponent(project.id)} aria-haspopup="dialog">
              <img src={project.thumbnail} width="680" height="425" loading="lazy" decoding="async" alt="" />
              <span className="card-caption"><strong>{project.title}</strong><span>{project.categories.join(" · ")}</span></span>
            </a>
          ))}
        </div>
      </div>
      {selected && <ProjectDetailsModal project={selected} onClose={closeProject} />}
    </section>
  );
}
