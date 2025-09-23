import { Settings } from "lucide-react";
import { Card } from "./Card";
import { SectionTitle } from "./SectionTitle";

export function HowToUse() {
  return (
    <Card>
      <SectionTitle icon={Settings} title="How to use" />
      <ol className="list-decimal ml-5 text-sm space-y-2 text-gray-400">
        <li>Copy a board from books (or your notes) into CSV/JSON using the headers shown.</li>
        <li>Ensure each row includes both <strong>bookOverOdds</strong> and <strong>bookUnderOdds</strong>.</li>
        <li>Use the Slip Builder to choose size/mode and constraints.</li>
        <li>Review EV. If negative, consider skipping or reducing legs.</li>
      </ol>
      <div className="text-xs text-gray-500 mt-4 p-3 bg-gray-900 rounded-lg">
        <strong>Tip:</strong> The edge metric uses no‑vig probabilities derived from opposing odds.
      </div>
    </Card>
  );
}
