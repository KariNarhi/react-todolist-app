import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoItem from "./TodoItem";
import type { Todo } from "../types";

const setup = (todo: Partial<Todo> = {}) => {
  const markComplete = vi.fn();
  const delTodo = vi.fn();
  const full: Todo = { id: 1, title: "Buy milk", completed: false, ...todo };
  render(<TodoItem todo={full} markComplete={markComplete} delTodo={delTodo} />);
  return { markComplete, delTodo, todo: full };
};

describe("TodoItem", () => {
  it("renders the title", () => {
    setup();
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });

  it("reflects an incomplete todo", () => {
    setup({ completed: false });
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    expect(screen.getByRole("listitem")).not.toHaveClass("is-done");
  });

  it("reflects a completed todo", () => {
    setup({ completed: true });
    expect(screen.getByRole("checkbox")).toBeChecked();
    expect(screen.getByRole("listitem")).toHaveClass("is-done");
  });

  it("calls markComplete with the id when the checkbox is clicked", async () => {
    const { markComplete } = setup({ id: 7 });
    await userEvent.click(screen.getByRole("checkbox"));
    expect(markComplete).toHaveBeenCalledExactlyOnceWith(7);
  });

  it("calls delTodo with the id when delete is clicked", async () => {
    const { delTodo } = setup({ id: 7 });
    await userEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(delTodo).toHaveBeenCalledExactlyOnceWith(7);
  });

  it("works with string (uuid) ids", async () => {
    const { markComplete, delTodo } = setup({ id: "abc-123" });
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(markComplete).toHaveBeenCalledWith("abc-123");
    expect(delTodo).toHaveBeenCalledWith("abc-123");
  });
});
