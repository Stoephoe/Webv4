import React from "react";

export default function CvLink() {
  return (
    <a className="btn btn-primary rounded-pill" href={process.env.PUBLIC_URL + "/cv/stef-van-der-meer.pdf"} download>
      Download CV (PDF)
    </a>
  );
}
