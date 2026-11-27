interface HatchedPanelProps {
  title: string;
  description: string;
  badge?: string;
}

export function HatchedPanel({
  title,
  description,
  badge = "We can't see this today",
}: HatchedPanelProps) {
  return (
    <div className="hatched-bg border border-dashed border-rule p-5 rounded-sm">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-paper border border-rule text-ink-light rounded-sm">
          {badge}
        </span>
        <span className="font-mono text-[10px] text-ink-faint">DATA GAP</span>
      </div>
      <h4 className="font-serif text-lg text-ink">{title}</h4>
      <p className="text-sm text-ink-light mt-1 leading-relaxed">{description}</p>
    </div>
  );
}
