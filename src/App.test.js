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

test("the CV downloads from its permanent public address", () => {
  render(<CvLink />);
  expect(screen.getByRole("link", { name: "Download CV (PDF)" })).toHaveAttribute("href", "/cv/stef-van-der-meer.pdf");
});
