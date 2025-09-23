import { PropBoard } from "../components/PropBoard";
import { SlipBuilder } from "../components/SlipBuilder";
import type { ScoredRow } from "../lib/types";

type DashboardProps = {
  scored: ScoredRow[];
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

export function Dashboard({
  scored,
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
}: DashboardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 ">
      <PropBoard scored={scored} />
      <SlipBuilder
        slipSize={slipSize}
        setSlipSize={setSlipSize}
        stake={stake}
        setStake={setStake}
        mode={mode}
        setMode={setMode}
        avoidTeammates={avoidTeammates}
        setAvoidTeammates={setAvoidTeammates}
        avoidSameTeamOvers={avoidSameTeamOvers}
        setAvoidSameTeamOvers={setAvoidSameTeamOvers}
        chosen={chosen}
        evSummary={evSummary}
        multipliers={multipliers}
        setMultipliers={setMultipliers}
      />
    </div>
  );
}
