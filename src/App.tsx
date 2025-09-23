import React, { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Data } from "./pages/Data";
import { HowTo } from "./pages/HowTo";
import { Settings } from "./pages/Settings";
import { DEMO } from "./data/demo";
import { DEFAULT_MULTIPLIERS } from "./data/multipliers";
import { scoreRows, buildSlip, expectedValuePower, expectedValueFlex } from "./lib/slips";
import { exportCSV, handleLoad } from "./lib/fileUtils";
import type { PropRow } from "./lib/types";

export default function App() {
  const [rows, setRows] = useState<PropRow[]>(DEMO);
  const [rawInput, setRawInput] = useState("");
  const [slipSize, setSlipSize] = useState(6);
  const [stake, setStake] = useState(20);
  const [avoidTeammates, setAvoidTeammates] = useState(true);
  const [avoidSameTeamOvers, setAvoidSameTeamOvers] = useState(true);
  const [mode, setMode] = useState<"power" | "flex">("power");
  const [multipliers, setMultipliers] = useState(DEFAULT_MULTIPLIERS);

  const scored = useMemo(() => scoreRows(rows), [rows]);
  const chosen = useMemo(() => buildSlip(scored, slipSize, { avoidTeammates, avoidSameTeamOvers }), [scored, slipSize, avoidTeammates, avoidSameTeamOvers]);
  const probs = useMemo(() => chosen.map(c => c.pFair ?? 0.5), [chosen]);

  const evSummary = useMemo(() => {
    if (mode === "power") {
      const mult = multipliers.power[slipSize as 2|3|4|5|6] ?? 1;
      return expectedValuePower(probs, stake, mult);
    } else {
      return expectedValueFlex(probs, stake, multipliers.flex);
    }
  }, [mode, probs, stake, multipliers, slipSize]);

  return (
    <Routes>
      <Route path="/" element={<Layout exportCSV={() => exportCSV(chosen)} />}>
        <Route index element={<Dashboard 
          scored={scored}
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
        />} />
        <Route path="data" element={<Data 
          rawInput={rawInput}
          setRawInput={setRawInput}
          handleLoad={() => handleLoad(rawInput)}
          setRows={setRows}
        />} />
        <Route path="how-to" element={<HowTo />} />
        <Route path="settings" element={<Settings multipliers={multipliers} setMultipliers={setMultipliers} />} />
      </Route>
    </Routes>
  );
}
