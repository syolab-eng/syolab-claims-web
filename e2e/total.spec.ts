import { expect, test } from "@playwright/test";
import { ADJUSTER, CLAIMANT, signIn } from "./signIn";

function centsListed(rowText: string): number {
  const match = rowText.match(/POL-\d+ · (\d+)\.(\d{2}) ·/);
  if (!match) {
    throw new Error(`No amount in claim row: ${rowText}`);
  }
  return Number(match[1]) * 100 + Number(match[2]);
}

function format(cents: number): string {
  return `${Math.trunc(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

test("a claimant sees the total amount claimed above their claims", async ({
  page,
}) => {
  await page.goto("/");
  await signIn(page, CLAIMANT);

  const region = page.getByRole("region", { name: "My claims" });
  const rows = region.getByRole("listitem");
  await expect(rows.first()).toBeVisible();

  const texts = await rows.allTextContents();
  const total = texts.reduce((sum, text) => sum + centsListed(text), 0);
  const noun = texts.length === 1 ? "claim" : "claims";

  await expect(region.getByRole("status")).toHaveText(
    `Total claimed ${format(total)} across ${texts.length} ${noun}`,
  );
});

test("the adjuster queue does not show a claimant total", async ({ page }) => {
  await page.goto("/");
  await signIn(page, ADJUSTER);

  await expect(page.getByRole("heading", { name: "Claims queue" })).toBeVisible();
  await expect(page.getByText("Total claimed")).toHaveCount(0);
});
