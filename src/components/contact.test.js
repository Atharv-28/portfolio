import { render, screen } from "@testing-library/react";
import Contact from "./contact";

test("renders the contact section and email action", () => {
  render(<Contact />);

  expect(
    screen.getByRole("heading", { name: /contact me/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: /email me atharvtambekar28@gmail\.com/i })
  ).toHaveAttribute("href", "mailto:atharvtambekar28@gmail.com");
});

test("opens social profiles safely in a new tab", () => {
  render(<Contact />);

  expect(
    screen.getByRole("link", { name: /github explore my projects/i })
  ).toHaveAttribute("rel", "noopener noreferrer");
  expect(
    screen.getByRole("link", { name: /linkedin let’s connect/i })
  ).toHaveAttribute("rel", "noopener noreferrer");
});
