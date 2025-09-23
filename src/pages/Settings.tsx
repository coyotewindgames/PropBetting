import { Card } from "../components/Card";
import { SectionTitle } from "../components/SectionTitle";
import { Settings as SettingsIcon } from "lucide-react";

type SettingsProps = {
  multipliers: any;
  setMultipliers: (value: any) => void;
};

export function Settings({ multipliers, setMultipliers }: SettingsProps) {
  return (
    <Card>
      <SectionTitle icon={SettingsIcon} title="Multipliers (edit)" />
      <div className="text-xs text-gray-400 mb-1">JSON</div>
      <textarea
        className="w-full h-64 text-sm p-3 border border-gray-600 rounded-lg bg-gray-800 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
        value={JSON.stringify(multipliers, null, 2)}
        onChange={(e) => {
          try {
            setMultipliers(JSON.parse(e.target.value));
          } catch {}
        }}
      />
    </Card>
  );
}
