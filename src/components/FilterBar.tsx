import { useAppStore } from '../store/useAppStore';

export function FilterBar() {
  const channelFilter = useAppStore((s) => s.channelFilter);
  const skuFilter = useAppStore((s) => s.skuFilter);
  const colourFilter = useAppStore((s) => s.colourFilter);
  const setFilter = useAppStore((s) => s.setFilter);

  return (
    <div className="flex flex-wrap items-center gap-3 py-3 border-y border-rule text-xs">
      <div className="flex items-center gap-1.5">
        <label htmlFor="filter-channel" className="font-mono text-ink-light uppercase">
          Channel
        </label>
        <select
          id="filter-channel"
          value={channelFilter}
          onChange={(e) => setFilter('channelFilter', e.target.value)}
          className="bg-surface border border-rule rounded px-2 py-1 text-ink cursor-pointer"
        >
          <option value="All">All</option>
          <option value="Website">Website</option>
          <option value="Myntra">Myntra</option>
          <option value="Amazon">Amazon</option>
        </select>
      </div>

      <div className="flex items-center gap-1.5">
        <label htmlFor="filter-sku" className="font-mono text-ink-light uppercase">
          SKU
        </label>
        <select
          id="filter-sku"
          value={skuFilter}
          onChange={(e) => setFilter('skuFilter', e.target.value)}
          className="bg-surface border border-rule rounded px-2 py-1 text-ink cursor-pointer"
        >
          <option value="All">All</option>
          <option value="Commuter 28L">Commuter 28L</option>
          <option value="Voyager 40L">Voyager 40L</option>
          <option value="School Bag">School Bag</option>
        </select>
      </div>

      <div className="flex items-center gap-1.5">
        <label htmlFor="filter-colour" className="font-mono text-ink-light uppercase">
          Colour
        </label>
        <select
          id="filter-colour"
          value={colourFilter}
          onChange={(e) => setFilter('colourFilter', e.target.value)}
          className="bg-surface border border-rule rounded px-2 py-1 text-ink cursor-pointer"
        >
          <option value="All">All</option>
          <option value="Black">Black</option>
          <option value="Sage Green">Sage Green</option>
          <option value="Dusty Rose">Dusty Rose</option>
        </select>
      </div>

      <div
        className="flex items-center gap-1.5 hatched-bg border border-dashed border-rule px-2.5 py-1 rounded"
        title="No new vs repeat customer join yet — requires Shopify customer order count export"
      >
        <span className="font-mono text-ink-light uppercase">New vs Repeat:</span>
        <span className="font-mono text-ink-faint">No data yet</span>
      </div>
    </div>
  );
}
