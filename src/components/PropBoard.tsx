import { Search } from "lucide-react";
import { pct } from "../lib/helpers";
import { Card } from "./Card";
import { SectionTitle } from "./SectionTitle";
import type { ScoredRow } from "../lib/types";

type PropBoardProps = {
  scored: ScoredRow[];
};

export function PropBoard({ scored }: PropBoardProps) {
  return (
    <Card className="lg:col-span-2 justify-center">
      <SectionTitle icon={Search} title="Prop Board (scored by no‑vig probability)" />
      <div className="overflow-auto max-h-[420px] border border-gray-700 rounded-lg">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-300 uppercase bg-gray-700 sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-3">Player</th>
              <th scope="col" className="px-4 py-3">Team</th>
              <th scope="col" className="px-4 py-3">Market</th>
              <th scope="col" className="px-4 py-3">Side</th>
              <th scope="col" className="px-4 py-3 text-right">Line</th>
              <th scope="col" className="px-4 py-3 text-right">Book O</th>
              <th scope="col" className="px-4 py-3 text-right">Book U</th>
              <th scope="col" className="px-4 py-3 text-right">Fair P</th>
              <th scope="col" className="px-4 py-3 text-right">Edge</th>
            </tr>
          </thead>
          <tbody>
            {scored.map((r) => (
              <tr key={r.id} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700">
                <td className="px-4 py-3 font-medium text-gray-200 whitespace-nowrap">{r.player}</td>
                <td className="px-4 py-3">{r.team}</td>
                <td className="px-4 py-3">{r.market}</td>
                <td className="px-4 py-3">{r.side}</td>
                <td className="px-4 py-3 text-right">{r.line}</td>
                <td className="px-4 py-3 text-right">{r.bookOverOdds ?? "—"}</td>
                <td className="px-4 py-3 text-right">{r.bookUnderOdds ?? "—"}</td>
                <td className="px-4 py-3 text-right font-semibold">{pct(r.pFair)}</td>
                <td className={`px-4 py-3 text-right font-semibold ${r.edge > 0 ? 'text-green-400' : 'text-red-400'}`}>{(r.edge*100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
