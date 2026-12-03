import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Header from "./Header";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>
  );

describe("Header", () => {
  it("links the brand, Home and About to the right routes", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "TodoList" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
  });

  it("marks Home active on /", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveClass("active");
    expect(screen.getByRole("link", { name: "About" })).not.toHaveClass("active");
  });

  it("marks only About active on /about", () => {
    renderAt("/about");
    expect(screen.getByRole("link", { name: "About" })).toHaveClass("active");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveClass("active");
  });
});
