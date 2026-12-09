import { fireEvent, render, screen } from "@testing-library/react";
import Portfolio from "./components/Portfolio";
import projects from "./generated/projects.json";
import CvLink from "./components/CvLink";

test("portfolio categories filter the project list", () => {
  render(<Portfolio darkTheme />);
  const cards = () => document.querySelectorAll('[aria-haspopup="dialog"]');
  expect(cards()).toHaveLength(projects.length);
  const category = projects[0].categories[0];
  fireEvent.click(screen.getByRole("button", { name: category, exact: true }));
  expect(cards()).toHaveLength(projects.filter(project => project.categories.includes(category)).length);
  fireEvent.click(screen.getByRole("button", { name: "All projects" }));
  expect(cards()).toHaveLength(projects.length);
});

test("both CV languages have their own PDF download", () => {
  render(<CvLink />);
  for (const [label, language, file] of [
    ["Download CV in English", "en", "stef-van-der-meer.pdf"],
    ["Download cv in het Nederlands", "nl", "stef-van-der-meer-nl.pdf"],
  ]) {
    const link = screen.getByRole("link", { name: label });
    expect(link).toHaveAttribute("href", "/cv/" + file);
    expect(link).toHaveAttribute("hreflang", language);
    expect(link).toHaveAttribute("download", "Stef-van-der-Meer-CV-" + language.toUpperCase() + ".pdf");
  }
});
