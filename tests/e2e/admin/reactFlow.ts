import { expect, type Page } from "@playwright/test";

// Waits until a React Flow viewport stops moving, for example after Fit view, which animates. The viewport's
// transform must be the same on two polls in a row.
export async function waitForViewportToSettle(page: Page): Promise<void> {
  const viewport = page.locator(".react-flow__viewport");
  let previous: string | null = null;
  await expect
    .poll(
      async () => {
        const current = await viewport.getAttribute("style");
        const settled = current === previous;
        previous = current;
        return settled;
      },
      { intervals: [150] },
    )
    .toBe(true);
}
