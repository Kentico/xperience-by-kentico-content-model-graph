import { expect, test } from "@playwright/test";
import { ContentModelGraphPage } from "./contentModelGraphPage";

// The "Content graph (Labs)" tab registered under a form's edit section. Since Xperience 31.11.0 its path
// includes the form's workspace (/admin/forms/<workspace>/list/<form>/relationships), so the test reaches it
// from a form link in the content model graph rather than hard-coding identifiers.
test.describe("form relationships", () => {
  test("draws the form as the current item", async ({ page }) => {
    const graph = new ContentModelGraphPage(page);
    await graph.goto();

    const builderUrl = await graph.formLinks.first().getAttribute("href");
    expect(builderUrl).toMatch(/\/builder$/);

    await page.goto(builderUrl?.replace(/\/builder$/, "/relationships") ?? "");

    await expect(page.locator(".cmg-relationships-node__current")).toBeVisible({
      timeout: 30_000,
    });
  });
});
