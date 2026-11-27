import { lenses } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

interface ScreenHeaderProps {
  screenId: string;
  title: string;
  subtitle?: string;
}

export function ScreenHeader({ screenId, title, subtitle }: ScreenHeaderProps) {
  const activeLens = useAppStore((s) => s.activeLens);
  const lens = lenses.find((l) => l.id === activeLens) ?? lenses[0];
  const lensQuestion = lens.headline[screenId] ?? '';

  return (
    <header className="pb-6 border-b border-rule mb-8">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-light uppercase tracking-wider">
          <span className="text-accent font-medium">{screenId}</span>
          <span>/</span>
          <span>{title}</span>
        </div>
        <span className="font-mono text-[11px] px-2 py-0.5 bg-paper-warm border border-rule rounded-sm text-ink-light">
          Viewing as {lens.name} · {lens.role}
        </span>
      </div>

      <h1 className="font-serif text-3xl md:text-4xl text-ink leading-tight">
        {lensQuestion}
      </h1>
      {subtitle && (
        <p className="text-sm text-ink-light mt-2 max-w-2xl leading-relaxed">{subtitle}</p>
      )}
    </header>
  );
}
