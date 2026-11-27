import { useState } from 'react';
import { scaleLinear } from 'd3-scale';
import { ScreenHeader } from '../components/ScreenHeader';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { ads } from '../data/mockData';
import type { Ad } from '../data/types';
import { useAppStore } from '../store/useAppStore';

const actionStyles: Record<Ad['action'], string> = {
  Scale: 'bg-positive-light text-positive border-positive/40',
  'Fix claim': 'bg-warning-light text-ink border-warning/50',
  'Re-shoot': 'bg-accent-light text-accent-dark border-accent/40',
  Hold: 'bg-paper-warm text-ink-light border-rule',
  Pause: 'bg-accent-light text-accent border-accent',
};

export default function Screen03() {
  const assumptions = useAppStore((s) => s.assumptions);
  const setAssumption = useAppStore((s) => s.setAssumption);
  const [shiftLakhs, setShiftLakhs] = useState(2.5);

  // Lag completeness factor: at 7 days, only ~45% of returns are visible; at 14d ~82%; at 21d 100%
  const lagFactor =
    assumptions.returnLagDays === 7 ? 0.45 : assumptions.returnLagDays === 14 ? 0.85 : 1.0;

  // Dynamic Net ROAS calculation per ad based on editable assumptions & return lag
  const computedAds = ads.map((ad) => {
    const spendRs = ad.spend * 100000;
    const grossRev = spendRs * ad.reportedROAS;
    const orders = grossRev / assumptions.avgOrderValue;
    const observedReturnRate = ad.customerReturnRate * lagFactor;
    const netRetainedRev = grossRev * (1 - observedReturnRate - ad.rtoRate);

    const returnedOrders = orders * observedReturnRate;
    const rtoOrders = orders * ad.rtoRate;
    const handlingCost =
      returnedOrders *
        (assumptions.reversePickupCost +
          45 + // QC + repack + poly bag
          assumptions.unsellableShare * assumptions.avgOrderValue * assumptions.unsellableDiscount) +
      rtoOrders * assumptions.forwardShippingCost;

    const dynamicNetROAS = Math.max(0.1, (netRetainedRev - handlingCost) / spendRs);
    return {
      ...ad,
      observedReturnRate,
      dynamicNetROAS: Number(dynamicNetROAS.toFixed(2)),
    };
  });

  // Sort table by net ROAS descending
  const sortedByNet = [...computedAds].sort((a, b) => b.dynamicNetROAS - a.dynamicNetROAS);
  // Sort dumbbell by largest gap
  const sortedByGap = [...computedAds].sort(
    (a, b) => b.reportedROAS - b.dynamicNetROAS - (a.reportedROAS - a.dynamicNetROAS),
  );

  // Dumbbell chart geometry
  const dbW = 680;
  const dbRowH = 40;
  const dbH = sortedByGap.length * dbRowH + 40;
  const dbLeft = 240;
  const dbRight = 40;
  const xScale = scaleLinear().domain([0, 6]).range([dbLeft, dbW - dbRight]);

  // Budget reallocation calculation ("reallocate, do not cut") — excludes projected hypothesis row from real ad totals
  const realAds = computedAds.filter((a) => a.type !== 'Proposed');
  const totalSpend = realAds.reduce((acc, a) => acc + a.spend, 0);
  const currentBlendedNet =
    realAds.reduce((acc, a) => acc + a.spend * a.dynamicNetROAS, 0) / totalSpend;

  const lowAds = realAds.filter((a) => a.action === 'Re-shoot' || a.action === 'Fix claim');
  const highAds = computedAds.filter((a) => a.action === 'Scale');
  const lowAvgNet = lowAds.reduce((acc, a) => acc + a.dynamicNetROAS, 0) / Math.max(1, lowAds.length);
  const highAvgNet = highAds.reduce((acc, a) => acc + a.dynamicNetROAS, 0) / Math.max(1, highAds.length);

  const projectedNetRevenue =
    realAds.reduce((acc, a) => acc + a.spend * a.dynamicNetROAS, 0) +
    shiftLakhs * (highAvgNet - lowAvgNet);
  const projectedBlendedNet = projectedNetRevenue / totalSpend;

  return (
    <div>
      <ScreenHeader
        screenId="03"
        title="Ads After Returns"
        subtitle="Adjust return-lag and cost assumptions below to see how reported ROAS collapses when returns reach the ad decision."
      />

      {/* Net ROAS Table */}
      <section className="pb-10 border-b border-rule">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <h2 className="font-serif text-xl text-ink">
            The ads scaled hardest under the “above 3×” rule return the most
          </h2>
          <ProvenanceTag
            provenance={{
              type: 'ILLUSTRATIVE',
              evidence: 'Sample ad-level dataset modelling Riya UGC, 16-inch carousel, and Ananya reel.',
            }}
          />
        </div>

        <div className="overflow-x-auto bg-surface border border-rule">
          <table className="w-full text-left border-collapse min-w-[920px] text-sm">
            <thead>
              <tr className="border-b border-rule bg-paper-warm/70 text-[11px] font-mono uppercase text-ink-light">
                <th className="sticky left-0 z-10 bg-paper-warm px-3 py-3">Ad name</th>
                <th className="px-3 py-3">Type</th>
                <th className="px-3 py-3">SKU</th>
                <th className="px-3 py-3 text-right">Spend (₹L)</th>
                <th className="px-3 py-3 text-right">Reported ROAS</th>
                <th className="px-3 py-3 text-right">Cust. Return</th>
                <th className="px-3 py-3 text-right">RTO</th>
                <th className="px-3 py-3 text-right">Net ROAS</th>
                <th className="px-3 py-3">Claims / creative flag</th>
                <th className="px-3 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedByNet.map((ad) => {
                const isProjected = ad.type === 'Proposed';
                const netColor =
                  ad.dynamicNetROAS >= 2.5
                    ? 'bg-positive-light text-positive font-semibold'
                    : ad.dynamicNetROAS >= 2.1
                      ? 'bg-warning-light text-ink font-medium'
                      : 'bg-accent-light text-accent-dark font-semibold';

                return (
                  <tr
                    key={ad.id}
                    className={
                      isProjected
                        ? 'border-y-2 border-dashed border-ink-faint bg-paper-warm/60 italic'
                        : 'border-b border-rule-light last:border-b-0 hover:bg-paper/40'
                    }
                  >
                    <td
                      className={`sticky left-0 z-10 px-3 py-3 font-medium text-ink border-r border-rule-light ${
                        isProjected ? 'bg-paper-warm' : 'bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span>{ad.name}</span>
                        {isProjected && (
                          <span className="not-italic font-mono text-[10px] px-1.5 py-0.5 border border-dashed border-ink-faint bg-surface text-ink-light rounded-sm">
                            PROJECTED
                          </span>
                        )}
                      </div>
                      {ad.creator && (
                        <div className="font-mono text-[10px] text-ink-light not-italic">Creator: {ad.creator}</div>
                      )}
                    </td>
                    <td className="px-3 py-3 font-mono text-xs text-ink-light whitespace-nowrap">
                      {isProjected ? 'PROJECTED' : ad.type}
                    </td>
                    <td className="px-3 py-3 text-xs text-ink whitespace-nowrap">
                      {ad.sku}
                      {ad.colour ? ` · ${ad.colour}` : ''}
                    </td>
                    <td className="px-3 py-3 text-right font-mono">{ad.spend.toFixed(1)}</td>
                    <td className="px-3 py-3 text-right font-mono text-ink-light">
                      {ad.reportedROAS.toFixed(1)}×
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-accent">
                      {Math.round(ad.observedReturnRate * 100)}%
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-ink-light">
                      {Math.round(ad.rtoRate * 100)}%
                    </td>
                    <td className="px-3 py-3 text-right font-mono">
                      <span className={`px-2 py-0.5 rounded-sm ${netColor}`}>
                        {ad.dynamicNetROAS.toFixed(2)}×
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs text-ink-light max-w-xs">
                      {ad.flag ? (
                        <span className="text-ink">
                          <span className="text-accent font-mono mr-1">!</span>
                          {ad.flag}
                        </span>
                      ) : (
                        <span className="text-ink-faint font-mono">—</span>
                      )}
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 text-[11px] font-mono border rounded-sm ${actionStyles[ad.action]}`}
                      >
                        {ad.action}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dumbbell Chart + Assumptions Formula Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 pb-10 border-b border-rule">
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-serif text-xl text-ink">
              Reported ROAS overstates by up to ~2 points (5.0× reported vs 2.6× net)
            </h2>
            <ProvenanceTag
              provenance={{
                type: 'ILLUSTRATIVE',
                evidence: 'Gap between Meta 7d-click reported ROAS and return-adjusted Net ROAS.',
              }}
            />
          </div>

          <div className="bg-surface border border-rule p-4">
            <svg
              viewBox={`0 0 ${dbW} ${dbH}`}
              className="w-full h-auto"
              role="img"
              aria-label="Dumbbell chart showing the gap between Reported ROAS and Net ROAS per ad"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
                <g key={tick} transform={`translate(${xScale(tick)},0)`}>
                  <line y1={10} y2={dbH - 25} stroke="#E8E4DC" strokeDasharray="2 2" />
                  <text
                    y={dbH - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#6B6B63"
                  >
                    {tick}×
                  </text>
                </g>
              ))}

              {/* Scale threshold line 3.0x */}
              <line
                x1={xScale(3)}
                x2={xScale(3)}
                y1={10}
                y2={dbH - 25}
                stroke="#1B1B18"
                strokeDasharray="3 3"
                strokeOpacity={0.35}
              />
              <text
                x={xScale(3) + 4}
                y={18}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fill="#6B6B63"
              >
                Meta scale rule (3×)
              </text>

              {sortedByGap.map((ad, idx) => {
                const y = 32 + idx * dbRowH;
                const xRep = xScale(ad.reportedROAS);
                const xNet = xScale(ad.dynamicNetROAS);
                const isBigGap = ad.reportedROAS - ad.dynamicNetROAS > 1.2;
                const isProjected = ad.type === 'Proposed';

                return (
                  <g key={ad.id}>
                    <text
                      x={dbLeft - 12}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fontFamily="DM Sans, sans-serif"
                      fontStyle={isProjected ? 'italic' : 'normal'}
                      fill="#1B1B18"
                    >
                      {isProjected
                        ? 'Projected fit-check [PROJECTED]'
                        : ad.name.length > 32
                          ? ad.name.slice(0, 31) + '…'
                          : ad.name}
                    </text>

                    <line
                      x1={xNet}
                      x2={xRep}
                      y1={y}
                      y2={y}
                      stroke={isBigGap ? '#C4471A' : '#8B9E82'}
                      strokeWidth={2.5}
                      strokeDasharray={isProjected ? '4 3' : undefined}
                    />

                    <circle
                      cx={xNet}
                      cy={y}
                      r={5}
                      fill={ad.dynamicNetROAS >= 2.5 ? '#3D7A47' : '#C4471A'}
                    />
                    <text
                      x={xNet - 8}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill={ad.dynamicNetROAS >= 2.5 ? '#3D7A47' : '#C4471A'}
                      fontWeight="600"
                    >
                      {ad.dynamicNetROAS.toFixed(1)}×
                    </text>

                    <circle cx={xRep} cy={y} r={4.5} fill="#6B6B63" />
                    <text
                      x={xRep + 8}
                      y={y + 3}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#6B6B63"
                    >
                      {ad.reportedROAS.toFixed(1)}×
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Formula & Assumptions */}
        <div className="lg:col-span-5 bg-surface border border-rule p-5 space-y-5">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-ink-light mb-2">
              Transparent Net ROAS formula
            </div>
            <div className="p-3 bg-paper border border-rule-light font-mono text-xs leading-relaxed text-ink">
              Net Revenue = Reported Rev × (1 − Return% − RTO%) − Handling Costs
            </div>
          </div>

          {/* Return Lag Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-ink">Return-lag window</span>
              <ProvenanceTag
                provenance={{
                  type: 'CALL',
                  callTimestamp: '07:27',
                  evidence: 'Reverse transit takes 8-10 days; week-one ROAS misses most returns.',
                }}
              />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[7, 14, 21].map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setAssumption('returnLagDays', days)}
                  className={`py-1.5 text-xs font-mono border rounded-sm cursor-pointer ${
                    assumptions.returnLagDays === days
                      ? 'bg-ink text-surface border-ink'
                      : 'bg-paper text-ink-light border-rule'
                  }`}
                >
                  {days} days
                </button>
              ))}
            </div>
            <div className="text-[11px] text-ink-light mt-1.5 flex items-center gap-1.5 flex-wrap">
              <span>
                {assumptions.returnLagDays === 7
                  ? 'Week-one view sees only ~45% maturity of eventual returns — making bad ads look profitable.'
                  : assumptions.returnLagDays === 14
                    ? 'At 14 days (~85% maturity), fit and colour mismatches surface.'
                    : 'Full 21-day maturity (100%) captures reverse transit (8–10 days after delivery).'}
              </span>
              <ProvenanceTag
                provenance={{
                  type: 'ASSUMPTION',
                  evidence: 'Assumed return-reporting maturity curve (45% at 7d, ~85% at 14d, 100% at 21d).',
                }}
              />
            </div>
          </div>

          {/* Editable sliders */}
          <div className="space-y-3.5 pt-2 border-t border-rule-light">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-ink">
                  Reverse pickup cost{' '}
                  <ProvenanceTag
                    provenance={{
                      type: 'CALL',
                      callTimestamp: '07:27',
                      evidence: 'Reverse pickup costs Rs 140-180 depending on pincode.',
                    }}
                  />
                </span>
                <span className="font-mono font-medium">₹{assumptions.reversePickupCost}</span>
              </div>
              <input
                type="range"
                min={140}
                max={180}
                step={5}
                value={assumptions.reversePickupCost}
                onChange={(e) => setAssumption('reversePickupCost', Number(e.target.value))}
                aria-label="Reverse pickup cost in rupees"
                className="w-full accent-accent cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between text-xs py-1 border-y border-rule-light">
              <span className="text-ink-light">
                Unsellable share &amp; markdown{' '}
                <ProvenanceTag
                  provenance={{
                    type: 'CALL',
                    callTimestamp: '07:27',
                    evidence: 'About 12% of returned units go to a seconds sale at ~40% off.',
                  }}
                />
              </span>
              <span className="font-mono text-ink">12% @ 40% off</span>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-ink">
                  Average order value{' '}
                  <ProvenanceTag
                    provenance={{
                      type: 'ASSUMPTION',
                      evidence: 'Not stated on the discovery call — user-set assumption.',
                    }}
                  />
                </span>
                <span className="font-mono font-medium">₹{assumptions.avgOrderValue}</span>
              </div>
              <input
                type="range"
                min={2000}
                max={4500}
                step={100}
                value={assumptions.avgOrderValue}
                onChange={(e) => setAssumption('avgOrderValue', Number(e.target.value))}
                aria-label="Assumed average order value"
                className="w-full accent-accent cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-ink">
                  Forward shipping cost{' '}
                  <ProvenanceTag
                    provenance={{
                      type: 'ASSUMPTION',
                      evidence: 'Not stated on the discovery call — user-set assumption.',
                    }}
                  />
                </span>
                <span className="font-mono font-medium">₹{assumptions.forwardShippingCost}</span>
              </div>
              <input
                type="range"
                min={50}
                max={140}
                step={10}
                value={assumptions.forwardShippingCost}
                onChange={(e) => setAssumption('forwardShippingCost', Number(e.target.value))}
                aria-label="Assumed forward shipping cost"
                className="w-full accent-accent cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Budget Reallocation Simulator */}
      <section className="mt-10 bg-surface border border-rule p-6">
        <div className="flex items-start justify-between flex-wrap gap-4 pb-4 border-b border-rule">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-accent mb-1">
              Reallocate, do not cut
            </div>
            <h2 className="font-serif text-2xl text-ink">
              Move ₹{shiftLakhs.toFixed(1)}L from high-return ads into fit-checked creatives — total real ad spend stays ₹{totalSpend.toFixed(1)}L
            </h2>
          </div>
          <ProvenanceTag
            provenance={{
              type: 'ILLUSTRATIVE',
              evidence: 'Budget shift simulation holding total sample spend constant.',
            }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
          <div className="md:col-span-5">
            <label htmlFor="reallocate-slider" className="block text-xs font-mono text-ink-light mb-2">
              Shift from Re-shoot / Fix-claim ads → Scale ads: <strong className="text-ink">₹{shiftLakhs.toFixed(1)}L</strong>
            </label>
            <input
              id="reallocate-slider"
              type="range"
              min={0}
              max={5}
              step={0.5}
              value={shiftLakhs}
              onChange={(e) => setShiftLakhs(Number(e.target.value))}
              className="w-full accent-positive cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-ink-light mt-1">
              <span>₹0L (status quo)</span>
              <span>₹5.0L shifted</span>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-accent-light/50 border border-accent/25 rounded-sm">
              <div className="font-mono text-[10px] uppercase text-accent-dark mb-1">Reduce</div>
              <div className="text-ink font-medium">Riya UGC, 16&quot; Carousel, Ananya Reel</div>
            </div>
            <div className="p-3 bg-positive-light/60 border border-positive/30 rounded-sm">
              <div className="font-mono text-[10px] uppercase text-positive mb-1">Increase</div>
              <div className="text-ink font-medium">Fit-check demo, Voyager 40L video</div>
            </div>
          </div>

          <div className="md:col-span-3 md:text-right border-t md:border-t-0 md:border-l border-rule pt-4 md:pt-0 md:pl-6">
            <div className="font-mono text-[11px] text-ink-light uppercase">
              Projected blended Net ROAS
            </div>
            <div className="font-serif text-3xl text-positive font-semibold mt-1">
              {projectedBlendedNet.toFixed(2)}×
            </div>
            <div className="font-mono text-xs text-ink-light mt-0.5">
              vs {currentBlendedNet.toFixed(2)}× current
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
