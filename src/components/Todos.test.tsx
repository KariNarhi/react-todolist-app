import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Todos from "./Todos";
import type { Todo } from "../types";

const handlers = { markComplete: vi.fn(), delTodo: vi.fn() };

describe("Todos", () => {
  it("renders one list item per todo, in order", () => {
    const todos: Todo[] = [
      { id: 1, title: "first", completed: false },
      { id: 2, title: "second", completed: true },
      { id: "u-3", title: "third", completed: false }
    ];
    render(<Todos todos={todos} {...handlers} />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items.map(li => li.textContent)).toEqual([
      expect.stringContaining("first"),
      expect.stringContaining("second"),
      expect.stringContaining("third")
    ]);
  });

  it("renders an empty list without items", () => {
    render(<Todos todos={[]} {...handlers} />);
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });
});
