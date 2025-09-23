import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

type LayoutProps = {
  exportCSV: () => void;
};

export function Layout({ exportCSV }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Header exportCSV={exportCSV} />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
