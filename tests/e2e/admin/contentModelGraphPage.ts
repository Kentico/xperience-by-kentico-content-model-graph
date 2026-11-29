import { expect, type Locator, type Page } from "@playwright/test";
import { adminBaseUrl } from "../shared/config";
import { waitForViewportToSettle } from "./reactFlow";
import { AdminShellPage } from "./adminShellPage";

// The Content model graph application registered by src/Kentico.Xperience.Labs.ContentModelGraph.Admin:
// ContentModelGraphPage.cs ([UIApplication] slug, name, and category) and
// Client/src/content-model-graph/ContentModelGraphTemplate.tsx (React template).
const applicationSlug = "content-model-graph";
const applicationName = "Content model graph (Labs)";
const categoryName = "Development";

export class ContentModelGraphPage {
  constructor(private readonly page: Page) {}

  get nodes(): Locator {
    return this.page.locator(".react-flow__node");
  }

  get formLinks(): Locator {
    return this.nodes.locator('a.cmg-node__title[href*="/admin/forms/"]');
  }

  private get highlightInput(): Locator {
    return this.page.getByRole("textbox", {
      name: "Highlight classes by name",
    });
  }

  node(displayName: string): Locator {
    return this.nodes.filter({
      has: this.page.locator(".cmg-node__title", {
        hasText: new RegExp(`^${displayName}$`),
      }),
    });
  }

  async goto(): Promise<void> {
    await this.page.goto(`${adminBaseUrl}/${applicationSlug}`);
    await this.expectGraph();
  }

  // Navigates the way a user would, proving the UIApplication renders in the
  // shell, not only that the route resolves.
  async gotoViaNavigation(): Promise<void> {
    const shell = new AdminShellPage(this.page);
    await shell.goto();
    await shell.openCategory(categoryName);

    await this.page
      .locator(`a[href$="/admin/${applicationSlug}"]`)
      .filter({ hasText: applicationName })
      .first()
      .click();

    await expect(this.page).toHaveURL(
      new RegExp(`/admin/${applicationSlug}$`, "i"),
    );
    await this.expectGraph();
  }

  async expectGraph(): Promise<void> {
    await expect(this.nodes.first()).toBeVisible({ timeout: 30_000 });
  }

  async highlight(text: string): Promise<void> {
    await this.highlightInput.fill(text);
  }

  // Opens a content type, reusable field schema, or taxonomy "Content model graph (Labs)" tab.
  // editPath: the object's edit section below /admin, for example "taxonomy/list/5"
  async gotoTab(editPath: string): Promise<void> {
    await this.page.goto(`${adminBaseUrl}/${editPath}/${applicationSlug}`);
    await this.expectGraph();
  }

  async showFilters(): Promise<void> {
    await this.page.getByRole("button", { name: "Show filters" }).click();
  }

  async hideFilters(): Promise<void> {
    await this.page.getByRole("button", { name: "Hide filters" }).click();
  }

  // Turns a node or relationship filter (by its legend label) on or off; the filters must be shown
  async setFilter(label: string, on: boolean): Promise<void> {
    const filter = this.page.locator("button.cmg-filter", {
      hasText: new RegExp(`^${label}$`),
    });
    if ((await filter.getAttribute("aria-pressed")) !== String(on)) {
      await filter.click();
    }
    await expect(filter).toHaveAttribute("aria-pressed", String(on));
  }

  async fitView(): Promise<void> {
    // React Flow's own control: the toolbar button has no accessible name
    await this.page.locator(".react-flow__controls-fitview").click();
    await waitForViewportToSettle(this.page);
  }
}
