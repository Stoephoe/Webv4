import React from "react";

export default function Contact({ darkTheme }) {
  return (
    <section id="contact" className={"section " + (darkTheme ? "bg-dark-2" : "bg-light")}>
      <div className="container">
        <iframe
          title="Confetti"
          loading="lazy"
          src="portfolio/confetti.html"
          width="100%"
          height="600"
          style={{ border: 0 }}
        />
      </div>
    </section>
  );
}
