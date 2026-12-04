import { totalClaimedCents } from "../domain/claims";
import { formatCents } from "../domain/money";

interface ClaimsTotalProps {
  claims: readonly { amount: string }[];
}

export function ClaimsTotal({ claims }: ClaimsTotalProps) {
  if (claims.length === 0) {
    return null;
  }

  return (
    <p className="claims-total" role="status">
      <span>Total claimed</span>{" "}
      <strong>{formatCents(totalClaimedCents(claims))}</strong>{" "}
      <span>
        across {claims.length} {claims.length === 1 ? "claim" : "claims"}
      </span>
    </p>
  );
}
