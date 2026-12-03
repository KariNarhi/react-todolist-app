import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import App from "./App";

vi.mock("axios", () => ({
  default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() }
}));

const api = vi.mocked(axios);
const TODOS_URL = "https://jsonplaceholder.typicode.com/todos";

const fixtures = [
  { id: 1, title: "alpha", completed: false },
  { id: 2, title: "bravo", completed: true }
];

const todoRows = () =>
  screen.queryAllByRole("listitem").filter(li => li.classList.contains("todo-item"));

const row = (title: string) =>
  screen.getByText(title).closest("li") as HTMLElement;

beforeEach(() => {
  api.get.mockResolvedValue({ data: fixtures.map(t => ({ ...t })) });
  api.post.mockImplementation(async (_url, body) => ({
    data: { id: 201, ...(body as object) }
  }));
  api.delete.mockResolvedValue({ data: {} });
});

describe("App", () => {
  it("renders the brand even with no todos", async () => {
    api.get.mockResolvedValue({ data: [] });
    render(<App />);
    expect(await screen.findByRole("link", { name: "TodoList" })).toBeInTheDocument();
    expect(todoRows()).toHaveLength(0);
  });

  it("loads todos on mount with the _limit=10 URL", async () => {
    render(<App />);
    expect(await screen.findByText("alpha")).toBeInTheDocument();
    expect(screen.getByText("bravo")).toBeInTheDocument();
    expect(api.get).toHaveBeenCalledWith(`${TODOS_URL}?_limit=10`);
  });

  it("renders completed todos checked and struck through", async () => {
    render(<App />);
    await screen.findByText("alpha");
    expect(within(row("bravo")).getByRole("checkbox")).toBeChecked();
    expect(row("bravo")).toHaveClass("is-done");
    expect(within(row("alpha")).getByRole("checkbox")).not.toBeChecked();
  });

  it("toggles completion locally without calling the API", async () => {
    render(<App />);
    await screen.findByText("alpha");
    await userEvent.click(within(row("alpha")).getByRole("checkbox"));
    expect(row("alpha")).toHaveClass("is-done");
    await userEvent.click(within(row("alpha")).getByRole("checkbox"));
    expect(row("alpha")).not.toHaveClass("is-done");
    expect(api.post).not.toHaveBeenCalled();
    expect(api.delete).not.toHaveBeenCalled();
  });

  it("deletes via the API and removes the row once it resolves", async () => {
    let resolve!: (v: unknown) => void;
    api.delete.mockReturnValue(new Promise(r => (resolve = r)));
    render(<App />);
    await screen.findByText("alpha");
    await userEvent.click(
      within(row("alpha")).getByRole("button", { name: /delete/i })
    );
    expect(api.delete).toHaveBeenCalledWith(`${TODOS_URL}/1`);
    expect(screen.getByText("alpha")).toBeInTheDocument();
    resolve({ data: {} });
    await waitFor(() => expect(screen.queryByText("alpha")).not.toBeInTheDocument());
    expect(screen.getByText("bravo")).toBeInTheDocument();
  });

  it("adds a todo via the API and appends it", async () => {
    render(<App />);
    await screen.findByText("alpha");
    await userEvent.type(screen.getByRole("textbox", { name: /new todo/i }), "charlie");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(await screen.findByText("charlie")).toBeInTheDocument();
    expect(api.post).toHaveBeenCalledWith(TODOS_URL, {
      title: "charlie",
      completed: false
    });
    const titles = todoRows().map(li => li.textContent);
    expect(titles[titles.length - 1]).toContain("charlie");
  });

  it("gives each added todo a distinct id (no duplicate keys)", async () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<App />);
    await screen.findByText("alpha");
    const input = screen.getByRole("textbox", { name: /new todo/i });
    await userEvent.type(input, "one{Enter}");
    await screen.findByText("one");
    await userEvent.type(input, "two{Enter}");
    await screen.findByText("two");
    expect(todoRows()).toHaveLength(4);
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
  });

  it("does not post blank titles", async () => {
    render(<App />);
    await screen.findByText("alpha");
    await userEvent.type(screen.getByRole("textbox", { name: /new todo/i }), "   {Enter}");
    expect(api.post).not.toHaveBeenCalled();
    expect(todoRows()).toHaveLength(2);
  });

  it("navigates to About and back, keeping the todos", async () => {
    render(<App />);
    await screen.findByText("alpha");
    await userEvent.click(screen.getByRole("link", { name: "About" }));
    expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
    expect(screen.queryByText("alpha")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("link", { name: "Home" }));
    expect(screen.getByText("alpha")).toBeInTheDocument();
  });
});
