import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ClaimsTotal } from "./ClaimsTotal";

function text(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

describe("ClaimsTotal", () => {
  it("shows the total amount claimed and the claim count", () => {
    const html = renderToStaticMarkup(
      <ClaimsTotal claims={[{ amount: "4000.00" }, { amount: "6000.00" }]} />,
    );
    expect(text(html)).toBe("Total claimed 10000.00 across 2 claims");
  });

  it("uses the singular for one claim", () => {
    const html = renderToStaticMarkup(<ClaimsTotal claims={[{ amount: "250.00" }]} />);
    expect(text(html)).toBe("Total claimed 250.00 across 1 claim");
  });

  it("renders nothing when there are no claims", () => {
    expect(renderToStaticMarkup(<ClaimsTotal claims={[]} />)).toBe("");
  });
});
