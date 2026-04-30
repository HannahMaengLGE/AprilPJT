import { expect, test } from "@playwright/test";

test("home page loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Kanban Todo/);
  await expect(page.getByText("미분 직관 탐구 실험실")).toBeVisible();
});
