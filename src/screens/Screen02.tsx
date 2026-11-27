import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScreenHeader } from '../components/ScreenHeader';
import { FilterBar } from '../components/FilterBar';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { dropdownReasons, classifiedReasons, sankeyFlows, heatmapData } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

const reasonColors: Record<string, string> = {
  'Laptop does not fit': '#C4471A',
  'Smaller than expected': '#D9734E',
  'Smaller than expected / "looked bigger in the video"': '#D9734E',
  'Colour mismatch': '#C4918A',
  'Bracketing': '#8B9E82',
  'Bracketing (two colours, return one)': '#8B9E82',
  'Misunderstanding compartment': '#6B6B63',
  'Misunderstanding padded compartment': '#6B6B63',
  'Damaged or wrong item': '#9E9E93',
  'Unclear / other': '#D4D0C8',
};

const shortClassifiedMap: Record<string, string> = {
  'Laptop does not fit': 'Laptop does not fit',
  'Smaller than expected / "looked bigger in the video"': 'Smaller than expected',
  'Colour mismatch': 'Colour mismatch',
  'Bracketing (two colours, return one)': 'Bracketing',
  'Misunderstanding padded compartment': 'Misunderstanding compartment',
  'Damaged or wrong item': 'Damaged or wrong item',
  'Unclear / other': 'Unclear / other',
};

const heatmapCols = [
  'Laptop fit',
  'Smaller than expected',
  'Colour mismatch',
  'Bracketing',
  'Compartment',
  'Damaged',
  'Unclear',
] as const;

export default function Screen02() {
  const [selectedDropdown, setSelectedDropdown] = useState<string>("Didn't like the product");
  const openTicketDrawer = useAppStore((s) => s.openTicketDrawer);
  const channelFilter = useAppStore((s) => s.channelFilter);
  const skuFilter = useAppStore((s) => s.skuFilter);
  const colourFilter = useAppStore((s) => s.colourFilter);

  const filteredHeatmap = heatmapData.filter((row) => {
    if (skuFilter !== 'All' && !row.sku.includes(skuFilter)) return false;
    if (colourFilter !== 'All') {
      const shortCol = colourFilter === 'Sage Green' ? 'Sage' : colourFilter;
      if (!row.sku.includes(shortCol) && row.sku.startsWith('Commuter')) return false;
    }
    return true;
  });

  // Compute Sankey vertical positions inside 760x320 SVG
  const leftNodes = dropdownReasons.map((d, idx) => ({
    label: d.reason,
    pct: d.pct,
    y: 22 + idx * 58,
  }));

  const rightNodes = classifiedReasons.map((c, idx) => ({
    label: c.classified,
    short: shortClassifiedMap[c.classified] ?? c.classified,
    pct: c.percentage,
    y: 16 + idx * 44,
    provenance: c.provenance,
  }));

  return (
    <div>
      <ScreenHeader
        screenId="02"
        title="Why They Return"
        subtitle="Click any dropdown bucket on the left to trace how vague labels split into actual ticket reasons."
      />

      <FilterBar />

      {channelFilter === 'Myntra' && (
        <div className="mt-4 p-3 bg-surface border border-rule border-l-2 border-l-dusty-rose text-xs text-ink flex items-center justify-between flex-wrap gap-2">
          <span>
            <strong>Myntra channel note:</strong> Myntra sends only a coarse monthly report after month close (size/fit, quality, not as described) — Freshdesk ticket text below is website-only until category sync is enabled.
          </span>
          <ProvenanceTag
            provenance={{
              type: 'CALL',
              callTimestamp: '12:41',
              evidence: 'Myntra sends only a monthly return report with coarse reason codes after month close.',
            }}
          />
        </div>
      )}

      {channelFilter === 'Amazon' && (
        <div className="mt-4 p-3 bg-surface border border-rule border-l-2 border-l-sage text-xs text-ink flex items-center justify-between flex-wrap gap-2">
          <span>
            <strong>Amazon channel note:</strong> Return rate is lower (~13–14%) because ~2,400 reviews, customer photos, and a person-for-scale dimension image already set expectations.
          </span>
          <ProvenanceTag
            provenance={{
              type: 'CALL',
              callTimestamp: '13:11',
              evidence: 'Amazon has ~2,400 Commuter reviews, customer photos, and a dimension image showing a person with the bag.',
            }}
          />
        </div>
      )}

      {/* Dropdown vs Reclassified + SVG Sankey */}
      <section className="mt-8 pb-10 border-b border-rule">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <h2 className="font-serif text-xl text-ink">
            Over half pick “Didn’t like the product” — Freshdesk tickets reveal fit, size, and colour mismatch
          </h2>
          <div className="flex items-center gap-2">
            <ProvenanceTag
              provenance={{
                type: 'CALL',
                callTimestamp: '05:14',
                evidence: 'Dropdown has only 5 options; "Didn\'t like the product" is chosen for over half of returns.',
              }}
            />
            <ProvenanceTag
              provenance={{
                type: 'ILLUSTRATIVE',
                evidence: 'Illustrative reclassification of Commuter 28L tickets and call notes.',
              }}
            />
          </div>
        </div>

        {/* Desktop interactive alluvial diagram */}
        <div className="hidden md:block bg-surface border border-rule p-5">
          <div className="grid grid-cols-12 text-[11px] font-mono uppercase tracking-wider text-ink-light pb-3 border-b border-rule-light">
            <div className="col-span-4">Today’s Shopify dropdown (click to trace)</div>
            <div className="col-span-3 text-center">Reclassification flow</div>
            <div className="col-span-5">Classified reasons (Freshdesk + notes)</div>
          </div>

          <svg
            viewBox="0 0 920 330"
            className="w-full h-auto mt-2"
            role="img"
            aria-label="Interactive Sankey diagram mapping vague dropdown return reasons to classified ticket reasons"
          >
            {/* Left bars */}
            {leftNodes.map((node) => {
              const isSelected = selectedDropdown === node.label;
              const barW = Math.max(12, (node.pct / 54) * 140);
              return (
                <g
                  key={node.label}
                  onClick={() => setSelectedDropdown(node.label)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedDropdown(node.label);
                    }
                  }}
                >
                  <rect
                    x={4}
                    y={node.y - 4}
                    width={296}
                    height={36}
                    rx={3}
                    fill={isSelected ? '#FBE9E0' : 'transparent'}
                    stroke={isSelected ? '#C4471A' : '#E8E4DC'}
                    strokeWidth={1}
                  />
                  <text
                    x={12}
                    y={node.y + 12}
                    fontSize="12"
                    fontWeight={isSelected ? '600' : '400'}
                    fontFamily="DM Sans, sans-serif"
                    fill="#1B1B18"
                  >
                    {node.label}
                  </text>
                  <rect
                    x={12}
                    y={node.y + 18}
                    width={barW}
                    height={7}
                    rx={1.5}
                    fill={isSelected ? '#C4471A' : '#6B6B63'}
                  />
                  <text
                    x={16 + barW}
                    y={node.y + 25}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#6B6B63"
                  >
                    {node.pct}%
                  </text>
                </g>
              );
            })}

            {/* Connecting ribbons */}
            {sankeyFlows.map((flow, i) => {
              const src = leftNodes.find((n) => n.label === flow.from);
              const dst = rightNodes.find((n) => n.short === flow.to);
              if (!src || !dst) return null;

              const isHighlighted = selectedDropdown === flow.from;
              const x1 = 300;
              const y1 = src.y + 14;
              const x2 = 580;
              const y2 = dst.y + 14;
              const c1 = x1 + 120;
              const c2 = x2 - 120;
              const d = `M ${x1} ${y1} C ${c1} ${y1}, ${c2} ${y2}, ${x2} ${y2}`;
              const strokeColor = reasonColors[flow.to] ?? '#6B6B63';

              return (
                <motion.path
                  key={`${flow.from}-${flow.to}-${i}`}
                  d={d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isHighlighted ? Math.max(3, flow.value * 0.55) : 1.25}
                  strokeOpacity={isHighlighted ? 0.78 : 0.14}
                  initial={false}
                  animate={{
                    pathLength: 1,
                    strokeOpacity: isHighlighted ? 0.78 : 0.14,
                    strokeWidth: isHighlighted ? Math.max(3, flow.value * 0.55) : 1.25,
                  }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
              );
            })}

            {/* Right bars */}
            {rightNodes.map((node) => {
              const connected = sankeyFlows.some(
                (f) => f.from === selectedDropdown && f.to === node.short,
              );
              const barW = Math.max(10, (node.pct / 24) * 110);
              const fill = reasonColors[node.short] ?? '#6B6B63';

              return (
                <g
                  key={node.label}
                  opacity={connected ? 1 : 0.35}
                  className="cursor-pointer"
                  onClick={() => openTicketDrawer(node.short)}
                >
                  <rect
                    x={580}
                    y={node.y - 2}
                    width={334}
                    height={32}
                    rx={3}
                    fill="#FDFBF7"
                    stroke={connected ? '#1B1B18' : '#E8E4DC'}
                    strokeWidth={connected ? 1 : 0.75}
                  />
                  <text
                    x={590}
                    y={node.y + 12}
                    fontSize="11.5"
                    fontWeight="500"
                    fontFamily="DM Sans, sans-serif"
                    fill="#1B1B18"
                  >
                    {node.label.length > 36 ? node.label.slice(0, 35) + '…' : node.label}
                  </text>
                  <rect
                    x={590}
                    y={node.y + 17}
                    width={barW}
                    height={6}
                    rx={1.5}
                    fill={fill}
                  />
                  <text
                    x={595 + barW}
                    y={node.y + 23}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#6B6B63"
                  >
                    {node.pct}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Mobile stacked breakdown */}
        <div className="md:hidden space-y-6">
          <div className="bg-surface border border-rule p-4 space-y-2">
            <div className="font-mono text-xs uppercase text-ink-light mb-2">
              Tap dropdown bucket
            </div>
            {dropdownReasons.map((d) => {
              const active = selectedDropdown === d.reason;
              return (
                <button
                  key={d.reason}
                  type="button"
                  onClick={() => setSelectedDropdown(d.reason)}
                  className={`w-full text-left p-2.5 border rounded-sm cursor-pointer ${
                    active ? 'border-accent bg-accent-light/50' : 'border-rule-light bg-paper'
                  }`}
                >
                  <div className="flex justify-between text-xs font-medium">
                    <span>{d.reason}</span>
                    <span className="font-mono">{d.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-rule-light mt-1.5 rounded-sm overflow-hidden">
                    <div
                      className={`h-full ${active ? 'bg-accent' : 'bg-ink-light'}`}
                      style={{ width: `${(d.pct / 54) * 100}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-surface border border-rule p-4 space-y-2">
            <div className="font-mono text-xs uppercase text-ink-light mb-2">
              Splits into real reasons ({selectedDropdown})
            </div>
            {sankeyFlows
              .filter((f) => f.from === selectedDropdown)
              .map((f, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => openTicketDrawer(f.to)}
                  className="w-full text-left p-2.5 border border-rule-light bg-paper rounded-sm flex items-center justify-between cursor-pointer"
                >
                  <span className="text-xs font-medium text-ink">{f.to}</span>
                  <span className="font-mono text-xs text-accent">{f.value}% →</span>
                </button>
              ))}
          </div>
        </div>
      </section>

      {/* SKU × Reason Heatmap */}
      <section className="mt-10">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div>
            <h2 className="font-serif text-xl text-ink">
              Colour mismatch makes up the largest share of Sage and Dusty Rose returns; laptop fit dominates Black.
            </h2>
            <p className="text-xs text-ink-light mt-1">
              Share (%) of each SKU’s returns by classified reason. Click any non-zero cell to read sample Freshdesk tickets.
            </p>
          </div>
          <ProvenanceTag
            provenance={{
              type: 'ILLUSTRATIVE',
              evidence: 'Illustrative SKU-by-reason distribution aligned with discovery call observations.',
            }}
          />
        </div>

        <div className="overflow-x-auto bg-surface border border-rule">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-rule bg-paper-warm/70">
                <th className="sticky left-0 z-10 bg-paper-warm px-4 py-3 text-xs font-mono uppercase text-ink-light">
                  SKU / Colour
                </th>
                {heatmapCols.map((col) => (
                  <th key={col} className="px-3 py-3 text-xs font-mono text-ink-light text-center">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredHeatmap.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-sm text-ink-light font-mono">
                    No SKUs match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredHeatmap.map((row) => {
                  const isLowData = 'lowData' in row && Boolean(row.lowData);
                  return (
                    <tr key={row.sku} className="border-b border-rule-light last:border-b-0">
                      <td className="sticky left-0 z-10 bg-surface px-4 py-3 text-sm font-medium text-ink border-r border-rule-light whitespace-nowrap">
                        {row.sku}
                      </td>
                      {isLowData ? (
                        <td colSpan={7} className="p-1.5">
                          <div className="hatched-bg border border-dashed border-rule px-3 py-2 rounded-sm text-xs font-mono text-ink-light text-center">
                            Low return volume (~2–3% overall) — repeat parent buyers via WhatsApp; too few returns to classify by reason
                          </div>
                        </td>
                      ) : (
                        heatmapCols.map((col) => {
                          const val = row[col];
                          const bgClass =
                            val >= 28
                              ? 'bg-accent text-surface font-semibold'
                              : val >= 14
                                ? 'bg-accent-light text-accent-dark font-medium'
                                : val > 0
                                  ? 'bg-paper text-ink'
                                  : 'bg-surface text-ink-faint';

                          return (
                            <td key={col} className="p-1.5 text-center">
                              <button
                                type="button"
                                disabled={val === 0}
                                onClick={() => val > 0 && openTicketDrawer(col)}
                                className={`w-full py-2 rounded-sm font-mono text-xs transition-colors ${bgClass} ${
                                  val > 0 ? 'hover:ring-1 hover:ring-ink cursor-pointer' : 'cursor-default'
                                }`}
                              >
                                {val}%
                              </button>
                            </td>
                          );
                        })
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
