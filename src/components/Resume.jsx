import React from "react";
import CvLink from "./CvLink";

const experience = [
  ["Dec 2023 – present", "Operator Mechanic", "Eni Energy Nederland", "Control room operations and mechanical maintenance offshore. Senior Operator Mechanic since September 2025."],
  ["2022", "Mechanical Engineer", "Forbo Flooring Systems", "Modelled production machinery and worked with plant operators on changes to the Assendelft line."],
  ["2019 – 2023", "Mechanical Engineering Projects", "HvA Cleanmobility", "Designed and tested turbine blades for a wind-powered car and developed hydrofoils for a solar boat."],
  ["2014 – 2020", "Theatre and Event Technician", "Zaanlands Lyceum and FluXus", "Lighting, sound and stage work for live productions."],
];

export default function Resume({ darkTheme }) {
  return (
    <section id="resume" className={"section resume-section " + (darkTheme ? "is-dark" : "")} aria-labelledby="resume-heading">
      <div className="container">
        <div className="resume-title">
          <h2 id="resume-heading">Résumé</h2>
          <CvLink />
        </div>
        <div className="resume-columns">
          <div>
            <h3>Experience</h3>
            <ol className="resume-list">
              {experience.map(([dates, role, organisation, detail]) => (
                <li key={organisation}>
                  <span className="resume-date">{dates}</span>
                  <h4>{role}</h4>
                  <p>{organisation}</p>
                  <p className="resume-detail">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3>Education</h3>
            <p><strong>BSc Mechanical Engineering</strong><br />Amsterdam University of Applied Sciences, 2019–2023. Minor in Ship Design in Rotterdam.</p>
            <h3>Outside work</h3>
            <p><a href="#portfolio/engineers-of-innovation">Engineers of Innovation</a><br />Head of Mechanical Engineering since 2021.</p>
            <p><a href="#portfolio/racing-aeolus-rulebook">Racing Aeolus</a><br />Chair of the Technical Committee since 2026.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
