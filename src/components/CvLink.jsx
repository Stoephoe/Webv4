import React from "react";

export default function CvLink() {
  const directory = process.env.PUBLIC_URL + "/cv/";
  return (
    <div className="cv-downloads" role="group" aria-label="Download CV (PDF)">
      <span>Download CV (PDF)</span>
      <a className="btn btn-primary rounded-pill" href={directory + "stef-van-der-meer.pdf"} hrefLang="en" lang="en" download="Stef-van-der-Meer-CV-EN.pdf" aria-label="Download CV in English">English</a>
      <a className="btn btn-primary rounded-pill" href={directory + "stef-van-der-meer-nl.pdf"} hrefLang="nl" lang="nl" download="Stef-van-der-Meer-CV-NL.pdf" aria-label="Download cv in het Nederlands">Nederlands</a>
    </div>
  );
}
