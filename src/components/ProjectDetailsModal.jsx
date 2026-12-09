import React, { useEffect, useRef, useState } from "react";

export default function ProjectDetailsModal({ project, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = project.photos[index];
  const count = project.photos.length;
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog className="project-dialog" ref={dialog} aria-labelledby="project-title" onCancel={onClose}>
      <div className="dialog-heading">
        <h2 id="project-title">{project.title}</h2>
        <button type="button" onClick={onClose} aria-label="Close project" autoFocus>×</button>
      </div>
      <figure className="project-photo">
        <a href={photo.original} target="_blank" rel="noreferrer" aria-label={"Open original photo " + (index + 1)}>
          <img src={photo.src} alt={project.title + ", photo " + (index + 1)} />
        </a>
        {count > 1 && <figcaption>
          <button type="button" onClick={() => setIndex((index + count - 1) % count)}>← Previous</button>
          <span aria-live="polite">{index + 1} / {count}</span>
          <button type="button" onClick={() => setIndex((index + 1) % count)}>Next →</button>
        </figcaption>}
      </figure>
      <div className="project-story" dangerouslySetInnerHTML={{ __html: project.story }} />
      <dl className="project-facts">
        {["client", "technologies", "industry", "date"].filter(key => project[key]).map(key => (
          <div key={key}><dt>{key}</dt><dd>{project[key]}</dd></div>
        ))}
        {project.website && <div><dt>Website</dt><dd><a href={project.website}>{project.website}</a></dd></div>}
      </dl>
    </dialog>
  );
}
