import type { PropRow, ScoredRow } from "./types";

export const exportCSV = (chosen: ScoredRow[]) => {
  const headers = ["player","team","opponent","market","side","line","p_fair","edge"];
  const lines = chosen.map(c => [c.player,c.team,c.opponent,c.market,c.side,c.line,(c.pFair??"").toString(),c.edge.toFixed(3)].join(","));
  const csv = [headers.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `propedge_${Date.now()}.csv`; a.click();
  URL.revokeObjectURL(url);
};

export const handleLoad = (rawInput: string): PropRow[] | undefined => {
  try {
    // Accept JSON array of PropRow or CSV with header names similar to PropRow
    const trimmed = rawInput.trim();
    if (!trimmed) return;
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      const parsed = JSON.parse(trimmed);
      return parsed;
    } else {
      // CSV parse minimal
      const [headerLine, ...rest] = trimmed.split(/\r?\n/);
      const headers = headerLine.split(",").map(h => h.trim());
      const idx = (h: string) => headers.findIndex(x => x.toLowerCase() === h.toLowerCase());
      const out: PropRow[] = rest.filter(Boolean).map((line, i) => {
        const cols = line.split(",");
        const grab = (h: string) => cols[idx(h)]?.trim();
        return {
          id: `${i}_${Date.now()}`,
          sport: grab("sport") || "NFL",
          player: grab("player") || "",
          team: grab("team") || "",
          opponent: grab("opponent") || "",
          market: grab("market") || "",
          side: ((grab("side") || "Over").toLowerCase().startsWith("u") ? "Under" : "Over") as any,
          line: Number(grab("line")) || 0,
          bookOverOdds: grab("bookOverOdds") ? Number(grab("bookOverOdds")) : undefined,
          bookUnderOdds: grab("bookUnderOdds") ? Number(grab("bookUnderOdds")) : undefined,
          kickoff: grab("kickoff") || undefined,
        };
      });
      return out;
    }
  } catch (e) {
    alert("Could not parse input. Paste JSON array of props or CSV with headers.");
  }
};
