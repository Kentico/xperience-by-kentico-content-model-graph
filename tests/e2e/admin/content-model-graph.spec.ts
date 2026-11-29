import { expect, test } from "@playwright/test";
import { ContentModelGraphPage } from "./contentModelGraphPage";

// Covers the Content model graph application end to end: UI application +
// React template rendering the graph the server builds from DancingGoat's
// content model.
test.describe("content model graph", () => {
  test("surfaces the application in the shell navigation", async ({ page }) => {
    const graph = new ContentModelGraphPage(page);

    await graph.gotoViaNavigation();

    await expect(graph.nodes.first()).toBeVisible();
  });

  test("draws DancingGoat content types", async ({ page }) => {
    const graph = new ContentModelGraphPage(page);

    await graph.goto();

    await expect(graph.node("Coffee product")).toBeVisible();
    expect(await graph.nodes.count()).toBeGreaterThan(1);
  });

  // Since Xperience 31.11.0 forms live in workspaces and every Forms URL carries the workspace; a link
  // without it would not resolve (the link generator throws).
  test("links form nodes into their workspace", async ({ page }) => {
    const graph = new ContentModelGraphPage(page);

    await graph.goto();

    await expect(graph.formLinks.first()).toHaveAttribute(
      "href",
      //admin/forms/d+/list/d+/builder$/,
    );
  });
});
