import { useState } from 'react';
import { scaleBand, scaleLinear } from 'd3-scale';
import { line as d3Line } from 'd3-shape';
import { ScreenHeader } from '../components/ScreenHeader';
import { MetricCard } from '../components/MetricCard';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { HatchedPanel } from '../components/HatchedPanel';
import { kpis, channelReturns, trajectoryData } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export default function Screen01() {
  const activeLens = useAppStore((s) => s.activeLens);
  const [includeRto, setIncludeRto] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState<string>('Full loop');

  // Reorder KPIs so lens-relevant ones lead
  const sortedKpis = [...kpis].sort((a, b) => {
    const aRel = a.lensRelevance.includes(activeLens) ? 0 : 1;
    const bRel = b.lensRelevance.includes(activeLens) ? 0 : 1;
    return aRel - bRel;
  });

  // Channel bar chart setup
  const barWidth = 620;
  const barHeight = 200;
  const margin = { top: 12, right: 136, bottom: 28, left: 82 };
  const innerW = barWidth - margin.left - margin.right;
  const innerH = barHeight - margin.top - margin.bottom;

  const yBand = scaleBand()
    .domain(channelReturns.map((d) => d.channel))
    .range([0, innerH])
    .padding(0.32);

  const xLinear = scaleLinear().domain([0, 36]).range([0, innerW]);

  // Trajectory line chart setup
  const trajW = 620;
  const trajH = 230;
  const tMargin = { top: 18, right: 192, bottom: 30, left: 42 };
  const tInnerW = trajW - tMargin.left - tMargin.right;
  const tInnerH = trajH - tMargin.top - tMargin.bottom;

  const quarters = ['Now', 'Q1', 'Q2'];
  const xQuarter = (q: string) => (quarters.indexOf(q) / 2) * tInnerW;
  const yReturn = scaleLinear().domain([0, 26]).range([tInnerH, 0]);

  const scenarios = [
    { name: 'Do nothing', color: '#C4471A' },
    { name: 'Fix listings + copy', color: '#8B9E82' },
    { name: 'Full loop', color: '#3D7A47' },
  ];

  const pathGen = d3Line<{ quarter: string; returnRate: number }>()
    .x((d) => xQuarter(d.quarter))
    .y((d) => yReturn(d.returnRate));

  return (
    <div>
      <ScreenHeader
        screenId="01"
        title="Control Room"
        subtitle="Monday-meeting baseline across website, Myntra, and Amazon. Relevant metrics for the active lens appear first."
      />

      {/* KPI Strip */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-10">
        {sortedKpis.map((kpi) => (
          <MetricCard key={kpi.id} kpi={kpi} />
        ))}
      </section>

      {/* Channel Returns + Reconcile Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-rule">
        <div className="lg:col-span-7">
          <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
            <div>
              <h2 className="font-serif text-xl text-ink">
                Myntra returns lead at 31%, while website mixes 21.5% returns with ~6% RTO
              </h2>
              <p className="text-xs text-ink-light mt-1">
                Customer-initiated post-delivery returns vs undelivered COD refusals (RTO).
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-mono bg-surface border border-rule px-2.5 py-1.5 rounded-sm cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeRto}
                onChange={(e) => setIncludeRto(e.target.checked)}
                className="accent-accent cursor-pointer"
              />
              <span>Include RTO in Website bar</span>
            </label>
          </div>

          <div className="bg-surface border border-rule p-4">
            <svg
              viewBox={`0 0 ${barWidth} ${barHeight}`}
              className="w-full h-auto"
              role="img"
              aria-label="Horizontal bar chart comparing return rates across Website, Myntra, and Amazon"
            >
              <defs>
                <pattern
                  id="rto-hatch"
                  width="6"
                  height="6"
                  patternTransform="rotate(45 0 0)"
                  patternUnits="userSpaceOnUse"
                >
                  <rect width="6" height="6" fill="#FBE9E0" />
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#C4471A" strokeWidth="1.8" />
                </pattern>
              </defs>

              <g transform={`translate(${margin.left},${margin.top})`}>
                {[0, 10, 20, 30].map((tick) => (
                  <g key={tick} transform={`translate(${xLinear(tick)},0)`}>
                    <line y1={0} y2={innerH} stroke="#E8E4DC" strokeDasharray="2 2" />
                    <text
                      y={innerH + 16}
                      textAnchor="middle"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#6B6B63"
                    >
                      {tick}%
                    </text>
                  </g>
                ))}

                {channelReturns.map((row) => {
                  const y = yBand(row.channel) ?? 0;
                  const h = yBand.bandwidth();
                  const baseW = xLinear(row.returnRate);
                  const rtoW = includeRto && row.rtoRate > 0 ? xLinear(row.rtoRate) : 0;
                  const totalPct = includeRto ? row.returnRate + row.rtoRate : row.returnRate;

                  const fill =
                    row.channel === 'Website'
                      ? '#8B9E82'
                      : row.channel === 'Myntra'
                        ? '#C4918A'
                        : '#6B6B63';

                  return (
                    <g key={row.channel} transform={`translate(0,${y})`}>
                      <text
                        x={-10}
                        y={h / 2 + 4}
                        textAnchor="end"
                        fontSize="12"
                        fontFamily="DM Sans, sans-serif"
                        fill="#1B1B18"
                      >
                        {row.channel}
                      </text>

                      <rect
                        x={0}
                        y={0}
                        width={baseW}
                        height={h}
                        fill={fill}
                        rx={2}
                      />

                      {rtoW > 0 && (
                        <rect
                          x={baseW}
                          y={0}
                          width={rtoW}
                          height={h}
                          fill="url(#rto-hatch)"
                          stroke="#C4471A"
                          strokeWidth="1"
                          rx={2}
                        />
                      )}

                      <text
                        x={baseW + rtoW + 8}
                        y={h / 2 + 4}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                        fill={rtoW > 0 ? '#C4471A' : '#1B1B18'}
                        fontWeight="600"
                      >
                        {totalPct.toFixed(1)}%
                        {rtoW > 0 ? ' (incl. ~6% RTO)' : ''}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            <div className="mt-3 pt-3 border-t border-rule-light flex items-center justify-between flex-wrap gap-2 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <ProvenanceTag provenance={channelReturns[0].provenance} />
                <ProvenanceTag provenance={channelReturns[1].provenance} />
                <ProvenanceTag provenance={channelReturns[2].provenance} />
              </div>
              {includeRto && (
                <span className="font-mono text-accent">
                  This is how the ~30% dashboard number is composed
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Reconcile the 30% panel */}
        <div className="lg:col-span-5 bg-surface border border-rule p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-rule">
              <h3 className="font-serif text-lg text-ink">Reconcile the ~30%</h3>
              <ProvenanceTag
                provenance={{
                  type: 'DERIVED',
                  formula: '(17.5% COD RTO × 35% COD share) + 21.5% customer returns = 27.6% (rounded to ~30% in dashboard)',
                }}
              />
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div className="flex items-baseline justify-between border-b border-rule-light pb-2">
                <span className="text-ink-light">
                  COD share of website orders{' '}
                  <ProvenanceTag
                    provenance={{
                      type: 'CALL',
                      callTimestamp: '02:15',
                      evidence: 'COD is ~35% of website orders; RTO is ~17-18% of COD orders.',
                    }}
                  />
                </span>
                <span className="font-mono font-medium text-ink">~35%</span>
              </div>

              <div className="flex items-baseline justify-between border-b border-rule-light pb-2">
                <span className="text-ink-light">RTO rate on COD orders</span>
                <span className="font-mono font-medium text-ink">17–18%</span>
              </div>

              <div className="flex items-baseline justify-between border-b border-rule-light pb-2">
                <span className="text-ink">
                  Derived RTO (% of all website orders)
                </span>
                <span className="font-mono font-semibold text-accent">~6.1%</span>
              </div>

              <div className="flex items-baseline justify-between border-b border-rule-light pb-2">
                <span className="text-ink">
                  Customer-initiated returns (post-delivery){' '}
                  <ProvenanceTag provenance={channelReturns[0].provenance} />
                </span>
                <span className="font-mono font-semibold text-ink">21.5%</span>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <span className="font-medium text-ink">Blended dashboard total</span>
                <span className="font-mono font-semibold text-ink">~27.6% (reported ~30%)</span>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-rule text-xs text-ink-light leading-relaxed">
            Fixing RTO (COD verification, pincodes) is an ops lever; fixing post-delivery returns requires closing the ad-to-product promise gap.
          </p>
        </div>
      </div>

      {/* Trajectory Chart */}
      <section className="mt-10 pb-10 border-b border-rule">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="font-serif text-xl text-ink">
                Target scenarios (assumed, not a forecast)
              </h2>
              <ProvenanceTag
                provenance={{
                  type: 'ASSUMPTION',
                  evidence: 'Target paths across two quarters, not a predictive forecast.',
                }}
              />
            </div>
            <p className="text-xs text-ink-light">
              Select a scenario to inspect its target path across Q1 and Q2.
            </p>
          </div>

          <div role="radiogroup" aria-label="Trajectory scenario" className="flex flex-wrap gap-1.5">
            {scenarios.map((s) => (
              <button
                key={s.name}
                type="button"
                role="radio"
                aria-checked={selectedScenario === s.name}
                onClick={() => setSelectedScenario(s.name)}
                className={`px-3 py-1.5 text-xs font-mono border rounded-sm transition-colors cursor-pointer ${
                  selectedScenario === s.name
                    ? 'border-ink bg-ink text-surface'
                    : 'border-rule bg-surface text-ink-light hover:text-ink'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-rule p-4">
          <svg
            viewBox={`0 0 ${trajW} ${trajH}`}
            className="w-full h-auto max-h-[300px]"
            role="img"
            aria-label="Line chart of illustrative website return rate trajectories across two quarters"
          >
            <g transform={`translate(${tMargin.left},${tMargin.top})`}>
              {[0, 6, 12, 18, 24].map((tick) => (
                <g key={tick} transform={`translate(0,${yReturn(tick)})`}>
                  <line x1={0} x2={tInnerW} stroke="#E8E4DC" />
                  <text
                    x={-8}
                    y={3}
                    textAnchor="end"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#6B6B63"
                  >
                    {tick}%
                  </text>
                </g>
              ))}

              {/* Target 12% dashed line */}
              <line
                x1={0}
                x2={tInnerW}
                y1={yReturn(12)}
                y2={yReturn(12)}
                stroke="#3D7A47"
                strokeWidth={1.25}
                strokeDasharray="4 4"
              />
              <text
                x={6}
                y={yReturn(12) - 6}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill="#3D7A47"
              >
                CEO target: &lt;12%
              </text>

              {/* X labels */}
              {quarters.map((q) => (
                <text
                  key={q}
                  x={xQuarter(q)}
                  y={tInnerH + 20}
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#1B1B18"
                >
                  {q}
                </text>
              ))}

              {/* Scenario Lines */}
              {scenarios.map((s) => {
                const pts = trajectoryData.filter((d) => d.scenario === s.name);
                const d = pathGen(pts) ?? '';
                const last = pts[pts.length - 1];
                const isSelected = selectedScenario === s.name;
                return (
                  <g key={s.name} opacity={isSelected ? 1 : 0.28}>
                    <path
                      d={d}
                      fill="none"
                      stroke={s.color}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    {pts.map((pt) => (
                      <circle
                        key={pt.quarter}
                        cx={xQuarter(pt.quarter)}
                        cy={yReturn(pt.returnRate)}
                        r={isSelected ? 4 : 2.5}
                        fill={s.color}
                      />
                    ))}
                    {last && (
                      <text
                        x={xQuarter(last.quarter) + 8}
                        y={yReturn(last.returnRate) + 4}
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fill={s.color}
                        fontWeight={isSelected ? '600' : '400'}
                      >
                        {s.name} ({last.returnRate}%)
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
          <p className="mt-3 pt-3 border-t border-rule-light text-xs text-ink-light leading-relaxed">
            <strong className="font-mono text-ink font-medium">Assumptions note:</strong> reaching 12% from 21.5% means preventing ~44% of returns; fit, size, colour and compartment reasons are ~66% of returns in the <span className="font-mono">ILLUSTRATIVE</span> classification, so the full loop needs to prevent about two-thirds of those.
          </p>
        </div>
      </section>

      {/* Hatched Data Gaps */}
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <HatchedPanel
          title="Repeat vs first-time customer return rate"
          description="Needs: new-vs-repeat customer flag joined to each Shopify order ID so bracketing and school-bag repeat behaviour are separated from first-time ad buyers."
        />
        <HatchedPanel
          title="Return rate by vendor batch"
          description="Needs: Ludhiana vs legacy vendor batch ID mapped to Unicommerce dispatches to isolate manufacturing from February v2 design changes."
        />
      </section>
    </div>
  );
}
