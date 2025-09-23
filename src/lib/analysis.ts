import { getWeightedAverage } from "./scraper";
import type { PropRow } from "./types";

export type AnalyzedProp = PropRow & {
  predictedValue: number;
  difference: number;
};

export async function analyzePicks(picks: PropRow[]): Promise<AnalyzedProp[]> {
  const analyzedPicks: AnalyzedProp[] = [];

  for (const pick of picks) {
    const weightedAverage = await getWeightedAverage(pick.player, pick.market, pick.opponent);

    if (weightedAverage !== null) {
      const difference = pick.side === "Over"
        ? weightedAverage - pick.line
        : pick.line - weightedAverage;

      analyzedPicks.push({
        ...pick,
        predictedValue: weightedAverage,
        difference: difference,
      });
    }
  }

  // Sort by the biggest positive difference, indicating the best value.
  return analyzedPicks.sort((a, b) => b.difference - a.difference);
}
