export function SectionTitle({ icon: Icon, title }: { icon: any; title: string }) {
  return (
    <div className="flex items-center gap-3 pb-3 mb-4 border-b border-gray-700">
      <Icon className="w-6 h-6 text-green-400" />
      <h2 className="text-xl font-semibold text-gray-200">{title}</h2>
    </div>
  );
}
