import { Download } from "lucide-react";
import { NavLink } from "react-router-dom";

type HeaderProps = {
  exportCSV: () => void;
};

const activeLink = {
  color: '#e5e7eb',
  fontWeight: 'bold',
}

export function Header({ exportCSV }: HeaderProps) {
  return (
    <header className="mb-8 pb-6 border-b border-gray-700 flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-white">
          PropEdge <span className="text-green-400">(MVP)</span>
        </h1>
        <p className="mt-1 text-md text-gray-400">
          Your advantage in sports betting. Analyze odds, find your edge.
        </p>
      </div>
      <nav className="mt-4 sm:mt-0 flex items-center gap-4">
        <NavLink to="/" style={({ isActive }) => isActive ? activeLink : undefined} className="text-gray-400 hover:text-white">Dashboard</NavLink>
        <NavLink to="/data" style={({ isActive }) => isActive ? activeLink : undefined} className="text-gray-400 hover:text-white">Data</NavLink>
        <NavLink to="/how-to" style={({ isActive }) => isActive ? activeLink : undefined} className="text-gray-400 hover:text-white">How To</NavLink>
        <NavLink to="/settings" style={({ isActive }) => isActive ? activeLink : undefined} className="text-gray-400 hover:text-white">Settings</NavLink>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Download className="w-5 h-5" />
          Export Chosen
        </button>
      </nav>
    </header>
  );
}
