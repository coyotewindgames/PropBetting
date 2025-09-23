import "./SectionTitle.css"


export function SectionTitle({ icon: Icon, title }: { icon: any; title: string }) {
  return (
      <div className="section-title">
      <Icon className="w-6 h-6 text-green-100" />
      <h2 className="text-xl font-semibold text-gray-200">{title}</h2>
    </div>
  );
}
