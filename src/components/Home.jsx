import React from "react";

export default function Home() {
  return (
    <section id="home" className="workshop-intro" aria-labelledby="intro-title">
      <div className="intro-copy">
        <p className="intro-role">Senior Operator Mechanic</p>
        <h2 id="intro-title">Stef van<br />der Meer<span>.</span></h2>
        <p className="intro-summary">I work offshore, where I operate and maintain production equipment. Back on shore, I design, build and test things, from turbine blades to solar racing boats.</p>
        <div className="intro-links">
          <a className="intro-primary" href="#portfolio">Explore my projects <span aria-hidden="true">↓</span></a>
          <a href="#about">About me</a>
        </div>
      </div>
      <img className="intro-photo" src="portfolio-media/workshop.webp" alt="Stef setting up a mechanical test rig in the workshop" fetchpriority="high" />
    </section>
  );
}
