import { noVigProb } from "./helpers";
import type { PropRow, ScoredRow } from "./types";

// Expected value for a POWER slip (all legs must hit)
export function expectedValuePower(pList: number[], stake: number, mult: number) {
  const pAll = pList.reduce((a, b) => a * b, 1);
  const payout = stake * mult;
  const ev = pAll * payout - stake * (1 - pAll);
  return { pAll, payout, ev };
}

// Expected value for a simple FLEX slip with rules (approx).
export function expectedValueFlex(pList: number[], stake: number, conf: any) {
  const n = pList.length;
  // crude distribution using independent legs (no correlation); compute probabilities by # of hits
  const probsByHits = new Array(n + 1).fill(0);
  // dynamic programming for Poisson binomial (indep) approximation
  probsByHits[0] = 1;
  for (const p of pList) {
    for (let k = n; k >= 0; k--) {
      const prev = probsByHits[k] || 0;
      probsByHits[k] = (prev * (1 - p)) + (k > 0 ? (probsByHits[k - 1] * p) : 0);
    }
  }
  let payout = 0;
  if (n === 3 && conf?.[3]) {
    payout = probsByHits[3] * (stake * conf[3].allHit) + probsByHits[2] * (stake * conf[3].oneMiss);
  } else if (n === 5 && conf?.[5]) {
    payout = probsByHits[5] * (stake * conf[5].allHit) + probsByHits[4] * (stake * conf[5].oneMiss);
  } else if (n === 6 && conf?.[6]) {
    payout = probsByHits[6] * (stake * conf[6].allHit) + probsByHits[5] * (stake * conf[6].oneMiss) + probsByHits[4] * (stake * (conf[6].twoMiss ?? 0));
  }
  const ev = payout - stake; // stake returned only via payouts modeled above
  return { probsByHits, ev };
}

// Simple slip builder: pick top edges subject to constraints
export function buildSlip(rows: ScoredRow[], n: number, opts: { avoidTeammates?: boolean; avoidSameTeamOvers?: boolean }) {
  const chosen: ScoredRow[] = [];
  const seenTeams: Record<string, { overCount: number; underCount: number }> = {};
  for (const r of rows.sort((a, b) => b.edge - a.edge)) {
    if (chosen.length >= n) break;
    if (opts.avoidTeammates && chosen.some(c => c.team === r.team)) continue;
    if (opts.avoidSameTeamOvers) {
      const tm = seenTeams[r.team] || { overCount: 0, underCount: 0 };
      if (r.side === "Over" && tm.overCount > 0) continue;
    }
    chosen.push(r);
    const tm = seenTeams[r.team] || { overCount: 0, underCount: 0 };
    if (r.side === "Over") tm.overCount++; else tm.underCount++;
    seenTeams[r.team] = tm;
  }
  return chosen;
}

export function scoreRows(rows: PropRow[]): ScoredRow[] {
  return rows.map((r) => {
    const { pOver, pUnder } = noVigProb(r.bookOverOdds, r.bookUnderOdds);
    const pFair = r.side === "Over" ? pOver : pUnder; // fair probability for selected side
    // A simple edge metric vs. 50% (DFS lines often priced ~50/50)
    const edge = pFair !== undefined ? (pFair - 0.5) : 0;
    return { ...r, pFair, edge } as ScoredRow;
  }).sort((a, b) => (b.edge - a.edge));
}
