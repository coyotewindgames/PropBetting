export type PropRow = {
  id: string;                 // unique id
  sport: string;              // e.g., NFL, NBA
  player: string;             // e.g., Lamar Jackson
  team: string;               // BAL
  opponent: string;           // DET
  market: string;             // e.g., Pass Yds, Receptions, TDs
  side: "Over" | "Under";      // the side for this row
  line: number;               // DFS line (PrizePicks projection)
  bookOverOdds?: number;      // American odds for Over (e.g., -120, +105)
  bookUnderOdds?: number;     // American odds for Under
  // Optional meta
  kickoff?: string;           // ISO date/time
};

export type ScoredRow = PropRow & { pFair?: number; edge: number };
