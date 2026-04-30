import { expect, test } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  await expect(page).toHaveTitle(/Kanban Todo/);

  // Verify the app loaded by checking for at least one button (scenario cards)
  const buttonCount = await page.getByRole("button").count();
  expect(buttonCount).toBeGreaterThan(0);
});
