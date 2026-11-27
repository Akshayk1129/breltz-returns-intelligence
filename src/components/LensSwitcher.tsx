import { lenses } from '../data/mockData';
import type { LensId } from '../data/types';
import { useAppStore } from '../store/useAppStore';

export function LensSwitcher() {
  const activeLens = useAppStore((s) => s.activeLens);
  const setLens = useAppStore((s) => s.setLens);

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="lens-select" className="text-xs font-mono text-ink-light hidden sm:inline">
        Lens:
      </label>
      <select
        id="lens-select"
        value={activeLens}
        onChange={(e) => setLens(e.target.value as LensId)}
        className="text-xs sm:text-sm font-sans bg-surface border border-rule rounded px-2.5 py-1.5 text-ink hover:border-ink transition-colors cursor-pointer"
      >
        {lenses.map((lens) => (
          <option key={lens.id} value={lens.id}>
            {lens.name} ({lens.role})
          </option>
        ))}
      </select>
    </div>
  );
}
