import { expect, test } from "@playwright/test";
import { ContentItemRelationshipsPage } from "../admin/contentItemRelationshipsPage";
import { ContentModelGraphPage } from "../admin/contentModelGraphPage";
import { capture } from "../shared/screenshot";

// README screenshots of this repository's administration UI, starting signed in. The item paths are
// DancingGoat content from the CI repository.

// The graphs are dense: twice the pixels keep node and edge labels readable when the image is zoomed
test.use({ deviceScaleFactor: 2 });

test("content model graph", async ({ page }) => {
  const graph = new ContentModelGraphPage(page);

  await graph.goto();
  await expect(graph.node("Coffee product")).toBeVisible();
  await graph.showFilters();
  await graph.fitView();

  await capture(page, "admin-content-model-graph");
});

test("commerce model graph", async ({ page }) => {
  const graph = new ContentModelGraphPage(page);

  await graph.goto();
  await graph.showFilters();
  for (const label of [
    "Page content types",
    "Reusable content types",
    "Email content types",
    "Headless content types",
    "Reusable field schemas",
    "Taxonomies",
    "Forms",
    "Custom object types",
    "CMS",
    "Emails",
    "Marketing",
    "AIRA",
    "Other",
  ]) {
    await graph.setFilter(label, false);
  }
  await graph.setFilter("System object types", true);
  await graph.setFilter("Commerce", true);
  await expect(graph.node("Order")).toBeVisible();
  await graph.hideFilters();
  await graph.fitView();

  await capture(page, "admin-commerce-model-graph");
});

test("content type content model graph", async ({ page }) => {
  const graph = new ContentModelGraphPage(page);

  // Coffee product
  await graph.gotoTab("content-types/list/5685");
  await expect
    .poll(() => graph.nodes.count(), { timeout: 30_000 })
    .toBeGreaterThan(3);
  await graph.fitView();

  await capture(page, "admin-content-type-content-model-graph");
});

test("web page content graph", async ({ page }) => {
  const relationships = new ContentItemRelationshipsPage(page);

  // Home page
  await relationships.goto("webpages-1/en_3");
  await relationships.collapseTree();
  await relationships.expectItems(10);

  await capture(page, "admin-web-page-content-graph");
});

test("email content graph", async ({ page }) => {
  const relationships = new ContentItemRelationshipsPage(page);

  // Dancing Goat Autoresponder
  await relationships.goto("emails-1/en/list/1");
  await relationships.expectItems(4);

  await capture(page, "admin-email-content-graph");
});

test("form content graph", async ({ page }) => {
  const relationships = new ContentItemRelationshipsPage(page);

  // Coffee sample list
  await relationships.goto("forms/4/list/1");
  await relationships.expectItems(2);

  await capture(page, "admin-form-content-graph");
});
