import React from "react";
import CvLink from "./CvLink";

export default function About({ darkTheme }) {
  return (
    <section id="about" className={"section " + (darkTheme ? "bg-dark-1 text-light" : "")}>
      <div className="container about-copy">
        <h2>About me</h2>
        <p>I started working offshore in December 2023 after studying mechanical engineering at the Amsterdam University of Applied Sciences. My work takes me from the control room to the equipment itself, tracking down faults and carrying out maintenance.</p>
        <p>I first got involved with solar boats at university, working on the hull and hydrofoils. I still help build a solar-powered racing boat in my spare time.</p>
        <div id="contact" className="intro-links">
          <CvLink />
          <a href="mailto:stefvandermeer@outlook.com">Email me</a>
        </div>
      </div>
    </section>
  );
}
