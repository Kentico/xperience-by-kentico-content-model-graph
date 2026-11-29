import { expect, type Locator, type Page } from "@playwright/test";
import { adminBaseUrl } from "../shared/config";
import { waitForViewportToSettle } from "./reactFlow";

// The "Content graph (Labs)" page registered by src/Kentico.Xperience.Labs.ContentModelGraph.Admin
// (ContentItemRelationshipsPage.cs and its web page, email, headless, and form variants) with the
// Client/src/content-item-relationships/ContentItemRelationshipsTemplate.tsx React template. It sits under
// the edit section of the item, at "<item path>/relationships".
export class ContentItemRelationshipsPage {
  constructor(private readonly page: Page) {}

  get nodes(): Locator {
    return this.page.locator(".react-flow__node");
  }

  get currentItem(): Locator {
    return this.page.locator(".cmg-relationships-node__current");
  }

  // itemPath: the item's admin path below /admin, for example "content-hub/1/en/all/list/22"
  async goto(itemPath: string): Promise<void> {
    await this.page.goto(`${adminBaseUrl}/${itemPath}/relationships`);
    await expect(this.currentItem).toBeVisible({ timeout: 30_000 });
  }

  // Collapses the page tree of a website channel, giving the graph the full width
  async collapseTree(): Promise<void> {
    await this.page.getByTestId("panel-collapse-button").click();
  }

  // Waits for at least `count` items and fits them to the view (the layout runs after the data loads)
  async expectItems(count: number): Promise<void> {
    await expect
      .poll(() => this.nodes.count(), { timeout: 30_000 })
      .toBeGreaterThanOrEqual(count);
    await this.page
      .getByRole("button", { name: "Fit view", exact: true })
      .click();
    await waitForViewportToSettle(this.page);
  }
}
