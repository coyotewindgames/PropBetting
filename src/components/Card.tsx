export function Card({ children, className = "" }: any) {
  return (
    <div className={`bg-gray-800 rounded-xl shadow-lg border border-gray-700 p-6 ${className}`}>
      {children}
    </div>
  );
}
