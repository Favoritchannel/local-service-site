export function SectionLabel({ index, label }: { index?: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-eyebrow">
      {index && <span className="tnum">{index}</span>}
      {index && <span className="inline-block w-8 h-px bg-brand" aria-hidden />}
      <span>{label}</span>
    </div>
  );
}
