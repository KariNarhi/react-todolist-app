import { test, expect, type Page } from "@playwright/test";

const API = "**/jsonplaceholder.typicode.com/todos**";

const fixtures = [
  { userId: 1, id: 1, title: "alpha task", completed: false },
  { userId: 1, id: 2, title: "bravo task", completed: true },
  { userId: 1, id: 3, title: "charlie task", completed: false }
];

test.beforeEach(async ({ page }) => {
  await page.route(API, async route => {
    const method = route.request().method();
    if (method === "GET") {
      await route.fulfill({ json: fixtures });
    } else if (method === "POST") {
      await route.fulfill({
        status: 201,
        json: { id: 201, ...route.request().postDataJSON() }
      });
    } else if (method === "DELETE") {
      await route.fulfill({ json: {} });
    } else {
      await route.continue();
    }
  });
});

const items = (page: Page) => page.locator(".todo-item");
const input = (page: Page) => page.getByRole("textbox", { name: "New todo" });

test.describe("home", () => {
  test("lists the todos with completed state", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Todos" })).toBeVisible();
    await expect(items(page)).toHaveCount(3);

    const done = items(page).filter({ hasText: "bravo task" });
    await expect(done.getByRole("checkbox")).toBeChecked();
    await expect(done).toHaveClass(/is-done/);
    await expect(done.locator(".todo-title")).toHaveCSS(
      "text-decoration-line",
      "line-through"
    );
    await expect(
      items(page).filter({ hasText: "alpha task" }).getByRole("checkbox")
    ).not.toBeChecked();
  });

  test("adds a todo with Enter and clears the input", async ({ page }) => {
    await page.goto("/");
    await expect(items(page)).toHaveCount(3);
    await input(page).fill("delta task");
    await input(page).press("Enter");
    await expect(items(page)).toHaveCount(4);
    await expect(items(page).last()).toContainText("delta task");
    await expect(input(page)).toHaveValue("");
  });

  test("adds a todo with the Add button", async ({ page }) => {
    await page.goto("/");
    await expect(items(page)).toHaveCount(3);
    await input(page).fill("echo task");
    await page.getByRole("button", { name: "Add" }).click();
    await expect(items(page).last()).toContainText("echo task");
  });

  test("adds several todos without key collisions", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", msg => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    await expect(items(page)).toHaveCount(3);
    for (const t of ["one", "two"]) {
      await input(page).fill(t);
      await input(page).press("Enter");
    }
    await expect(items(page)).toHaveCount(5);
    expect(errors).toEqual([]);
  });

  test("ignores blank and whitespace-only submits", async ({ page }) => {
    let posts = 0;
    page.on("request", r => {
      if (r.method() === "POST") posts++;
    });
    await page.goto("/");
    await expect(items(page)).toHaveCount(3);
    await page.getByRole("button", { name: "Add" }).click();
    await input(page).fill("    ");
    await input(page).press("Enter");
    await expect(items(page)).toHaveCount(3);
    expect(posts).toBe(0);
  });

  test("toggles a todo", async ({ page }) => {
    await page.goto("/");
    const alpha = items(page).filter({ hasText: "alpha task" });
    await alpha.getByRole("checkbox").check();
    await expect(alpha).toHaveClass(/is-done/);
    await alpha.getByRole("checkbox").uncheck();
    await expect(alpha).not.toHaveClass(/is-done/);
  });

  test("deletes a todo", async ({ page }) => {
    await page.goto("/");
    await expect(items(page)).toHaveCount(3);
    await items(page)
      .filter({ hasText: "alpha task" })
      .getByRole("button", { name: /delete/i })
      .click();
    await expect(items(page)).toHaveCount(2);
    await expect(page.getByText("alpha task")).toHaveCount(0);
  });
});

test.describe("navigation", () => {
  test("moves between Home and About and tracks the active link", async ({
    page
  }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Home" })).toHaveClass(/active/);

    await page.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
    await expect(page.getByRole("link", { name: "About" })).toHaveClass(/active/);
    await expect(page.getByRole("link", { name: "Home" })).not.toHaveClass(/active/);

    await page.getByRole("link", { name: "Home" }).click();
    await expect(items(page)).toHaveCount(3);
  });

  test("loads /about directly (SPA fallback)", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
    await expect(page.getByText(/TodoList app v1\.0\.0/)).toBeVisible();
  });
});

test.describe("theme", () => {
  test("applies the Vice City theme", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("body.app-body")).toHaveCount(1);
    await expect(page.locator(".app-title")).toHaveCSS(
      "font-family",
      /Bebas Neue/
    );
    await expect(page.locator("body")).toHaveCSS(
      "background-image",
      /linear-gradient/
    );
  });
});
