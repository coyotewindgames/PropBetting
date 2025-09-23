export function americanToDecimal(odds: number | undefined): number | undefined {
  if (odds === undefined || odds === 0) return undefined;
  return odds > 0 ? 1 + odds / 100 : 1 + 100 / Math.abs(odds);
}

// Return no-vig (fair) probability from two opposing American odds
export function noVigProb(overOdds?: number, underOdds?: number) {
  const dOver = americanToDecimal(overOdds);
  const dUnder = americanToDecimal(underOdds);
  if (!dOver || !dUnder) return { pOver: undefined, pUnder: undefined, vig: undefined };
  const impOver = 1 / dOver;
  const impUnder = 1 / dUnder;
  const sumImp = impOver + impUnder;
  if (sumImp <= 0) return { pOver: undefined, pUnder: undefined, vig: undefined };
  const pOver = impOver / sumImp; // fair (no-vig)
  const pUnder = impUnder / sumImp;
  const vig = sumImp - 1; // implied overround
  return { pOver, pUnder, vig };
}

export function pct(n?: number) {
  return n === undefined ? "—" : `${(n * 100).toFixed(1)}%`;
}
