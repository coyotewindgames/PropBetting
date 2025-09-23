import { Calculator, Filter, Settings } from "lucide-react";
import { pct } from "../lib/helpers";
import { Card } from "./Card";
import { SectionTitle } from "./SectionTitle";
import type { ScoredRow } from "../lib/types";

type SlipBuilderProps = {
  slipSize: number;
  setSlipSize: (value: number) => void;
  stake: number;
  setStake: (value: number) => void;
  mode: "power" | "flex";
  setMode: (value: "power" | "flex") => void;
  avoidTeammates: boolean;
  setAvoidTeammates: (value: boolean) => void;
  avoidSameTeamOvers: boolean;
  setAvoidSameTeamOvers: (value: boolean) => void;
  chosen: ScoredRow[];
  evSummary: any;
  multipliers: any;
  setMultipliers: (value: any) => void;
};

export function SlipBuilder({
  slipSize,
  setSlipSize,
  stake,
  setStake,
  mode,
  setMode,
  avoidTeammates,
  setAvoidTeammates,
  avoidSameTeamOvers,
  setAvoidSameTeamOvers,
  chosen,
  evSummary,
  multipliers,
  setMultipliers,
}: SlipBuilderProps) {
  return (
    <Card className="lg:col-span-2">
      <SectionTitle icon={Calculator} title="Slip Builder & EV" />

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-400">Slip Size</label>
          <select value={slipSize} onChange={(e)=>setSlipSize(Number(e.target.value))} className="border border-gray-600 bg-gray-700 text-gray-200 rounded-md px-3 py-1.5 text-sm focus:ring-green-500 focus:border-green-500">
            {[2,3,4,5,6].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-400">Stake ($)</label>
          <input value={stake} onChange={(e)=>setStake(Number(e.target.value))} type="number" className="border border-gray-600 bg-gray-700 text-gray-200 rounded-md px-3 py-1.5 w-28 text-sm focus:ring-green-500 focus:border-green-500" />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-400">Mode</label>
          <select value={mode} onChange={(e)=>setMode(e.target.value as any)} className="border border-gray-600 bg-gray-700 text-gray-200 rounded-md px-3 py-1.5 text-sm focus:ring-green-500 focus:border-green-500">
            <option value="power">Power</option>
            <option value="flex">Flex</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2"><input type="checkbox" checked={avoidTeammates} onChange={(e)=>setAvoidTeammates(e.target.checked)} className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-green-600 focus:ring-green-500" /> Avoid teammates</label>
          <label className="text-sm font-medium text-gray-400 flex items-center gap-2"><input type="checkbox" checked={avoidSameTeamOvers} onChange={(e)=>setAvoidSameTeamOvers(e.target.checked)} className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-green-600 focus:ring-green-500" /> Avoid same-team Overs</label>
        </div>
      </div>

      <div className="border border-gray-700 rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left text-gray-400">
          <thead className="text-xs text-gray-300 uppercase bg-gray-700">
            <tr>
              <th scope="col" className="px-4 py-3">Chosen</th>
              <th scope="col" className="px-4 py-3">Player</th>
              <th scope="col" className="px-4 py-3">Market</th>
              <th scope="col" className="px-4 py-3">Side</th>
              <th scope="col" className="px-4 py-3 text-right">Fair P</th>
            </tr>
          </thead>
          <tbody>
            {chosen.map((c) => (
              <tr key={c.id} className="bg-gray-800 border-b border-gray-700 hover:bg-gray-700">
                <td className="px-4 py-3 font-medium text-gray-200">{c.team}</td>
                <td className="px-4 py-3">{c.player}</td>
                <td className="px-4 py-3">{c.market}</td>
                <td className="px-4 py-3">{c.side}</td>
                <td className="px-4 py-3 text-right font-semibold">{pct(c.pFair)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <Card>
          <div className="text-sm text-gray-500">Assuming independence & no-vig probabilities</div>
          {mode === "power" ? (
            <div className="mt-2">
              <div className="text-3xl font-bold text-gray-200">P(all hit): {evSummary.pAll ? pct(evSummary.pAll) : "—"}</div>
              <div className="text-md text-gray-400 mt-1">Payout: ${evSummary.payout?.toFixed(2)}</div>
              <div className={`text-lg font-semibold mt-2 ${evSummary.ev >= 0 ? 'text-green-400' : 'text-red-400'}`}>EV: ${evSummary.ev?.toFixed(2)}</div>
            </div>
          ) : (
            <div className="mt-2">
              <div className="text-3xl font-bold">EV: ${evSummary.ev?.toFixed(2)}</div>
              <div className="text-sm text-gray-500 mt-1">(flex schedule configurable in Settings)</div>
            </div>
          )}
        </Card>

        <Card>
          <SectionTitle icon={Filter} title="Guidance" />
          <ul className="text-sm list-disc ml-5 space-y-2 text-gray-400">
            <li>Feed in book odds for both sides for best accuracy.</li>
            <li>Avoid stacking teammates on Overs in highly correlated markets.</li>
            <li>Edit multipliers if PrizePicks changes payouts.</li>
          </ul>
        </Card>

        <Card>
          <SectionTitle icon={Settings} title="Multipliers (edit)" />
          <div className="text-xs text-gray-500 mb-1">JSON</div>
          <textarea className="w-full h-32 text-xs p-2 border rounded-lg bg-gray-900 text-gray-300 focus:ring-green-500 focus:border-green-500" value={JSON.stringify(multipliers, null, 2)} onChange={(e)=>{
            try { setMultipliers(JSON.parse(e.target.value)); } catch {}
          }}/>
        </Card>
      </div>
    </Card>
  );
}
