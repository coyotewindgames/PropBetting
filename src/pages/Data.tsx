import { DataInput } from "../components/DataInput";
import type { PropRow } from "../lib/types";

type DataProps = {
  rawInput: string;
  setRawInput: (value: string) => void;
  handleLoad: () => void;
  setRows: (rows: PropRow[]) => void;
};

export function Data({ rawInput, setRawInput, handleLoad, setRows }: DataProps) {
  return <DataInput rawInput={rawInput} setRawInput={setRawInput} handleLoad={handleLoad} setRows={setRows} />;
}
