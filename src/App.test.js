import { render, screen } from "@testing-library/react";
import App from "./App";
import "./i18n";

beforeEach(() => {
  localStorage.clear();
});

beforeAll(() => {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test("renders Noman Hassan's portfolio with a main landmark and one page heading", () => {
  render(<App />);

  expect(screen.getByRole("main")).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Noman Hassan",
  );
  expect(document.documentElement).toHaveClass("dark");
  expect(localStorage.getItem("theme")).toBe("dark");
});

test.each([
  ["dark", true],
  ["light", false],
])("restores the saved %s theme after refresh", (theme, isDark) => {
  localStorage.setItem("theme", theme);

  render(<App />);

  expect(document.documentElement.classList.contains("dark")).toBe(isDark);
  expect(localStorage.getItem("theme")).toBe(theme);
});
