import { Upload, PlusCircle } from "lucide-react";
import { DEMO } from "../data/demo";
import { Card } from "./Card";
import { SectionTitle } from "./SectionTitle";
import type { PropRow } from "../lib/types";

type DataInputProps = {
  rawInput: string;
  setRawInput: (value: string) => void;
  handleLoad: () => void;
  setRows: (rows: PropRow[]) => void;
};

export function DataInput({ rawInput, setRawInput, handleLoad, setRows }: DataInputProps) {
  return (
    <Card>
      <SectionTitle icon={Upload} title="Paste CSV/JSON" />
      <textarea value={rawInput} onChange={(e)=>setRawInput(e.target.value)} placeholder={"CSV headers: sport,player,team,opponent,market,side,line,bookOverOdds,bookUnderOdds,kickoff"} className="w-full h-48 text-sm p-3 border border-gray-600 rounded-lg bg-gray-800 text-gray-200 focus:ring-green-500 focus:border-green-500 transition"/>
      <div className="mt-3 flex gap-3 jsutify-center">
        <button onClick={handleLoad} className="px-4 py-2 rounded-md bg-green-600 text-white flex items-center gap-2 shadow-sm hover:bg-green-700">
          <PlusCircle className="w-5 h-5"/> Load Data
        </button>
        <button onClick={()=>setRows(DEMO)} className="px-4 py-2 rounded-md bg-gray-700 border border-gray-600 text-gray-200 hover:bg-gray-600">
          Load Demo
        </button>
      </div>
    </Card>
  );
}
