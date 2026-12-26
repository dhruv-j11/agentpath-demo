import { expect, test } from "@playwright/test";

test("places an order for the full total", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("status", { name: "Order total" })).toHaveText("$42.00");
  await page.getByRole("button", { name: "Place order" }).click();
  await expect(page.getByRole("status", { name: "Order status" })).toHaveText("Order confirmed");
});
