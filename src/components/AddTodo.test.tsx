import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddTodo from "./AddTodo";

const setup = () => {
  const addTodo = vi.fn();
  render(<AddTodo addTodo={addTodo} />);
  return {
    addTodo,
    input: screen.getByRole("textbox", { name: /new todo/i }) as HTMLInputElement,
    button: screen.getByRole("button", { name: "Add" })
  };
};

describe("AddTodo", () => {
  it("updates the input as the user types", async () => {
    const { input } = setup();
    await userEvent.type(input, "Walk dog");
    expect(input).toHaveValue("Walk dog");
  });

  it("submits with the Add button and clears the input", async () => {
    const { addTodo, input, button } = setup();
    await userEvent.type(input, "Walk dog");
    await userEvent.click(button);
    expect(addTodo).toHaveBeenCalledExactlyOnceWith("Walk dog");
    expect(input).toHaveValue("");
  });

  it("submits with Enter", async () => {
    const { addTodo, input } = setup();
    await userEvent.type(input, "Walk dog{Enter}");
    expect(addTodo).toHaveBeenCalledExactlyOnceWith("Walk dog");
  });

  it("trims surrounding whitespace", async () => {
    const { addTodo, input, button } = setup();
    await userEvent.type(input, "   padded   ");
    await userEvent.click(button);
    expect(addTodo).toHaveBeenCalledExactlyOnceWith("padded");
  });

  it("ignores empty submits", async () => {
    const { addTodo, button } = setup();
    await userEvent.click(button);
    expect(addTodo).not.toHaveBeenCalled();
  });

  it("ignores whitespace-only submits", async () => {
    const { addTodo, input, button } = setup();
    await userEvent.type(input, "    ");
    await userEvent.click(button);
    expect(addTodo).not.toHaveBeenCalled();
  });
});
