import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScreenHeader } from '../components/ScreenHeader';
import { ProvenanceTag } from '../components/ProvenanceTag';

const nodes = [
  { id: 'meta', label: 'Meta Ads', sub: '60-80 active ads · 7d click', y: 24 },
  { id: 'shopify', label: 'Shopify', sub: 'UTM on ~40% of orders', y: 86 },
  { id: 'unicommerce', label: 'Unicommerce', sub: 'Order + return processing', y: 148 },
  { id: 'shiprocket', label: 'Shiprocket', sub: '8-10 day reverse transit', y: 210 },
  { id: 'freshdesk', label: 'Freshdesk', sub: 'Free-text return tickets', y: 272 },
  { id: 'sheet', label: 'Returns Sheet', sub: 'Manual weekly Google Sheet', y: 334 },
];

const brokenLinks = [
  { y1: 60, y2: 86, label: 'UTM missing on ~60%', broken: true },
  { y1: 122, y2: 148, label: 'Order ID passes', broken: false },
  { y1: 184, y2: 210, label: 'Courier status only', broken: false },
  { y1: 246, y2: 272, label: 'no shared order ID', broken: true },
  { y1: 308, y2: 334, label: 'reasons not linked', broken: true },
];

export default function Screen00() {
  const [mode, setMode] = useState<'today' | 'with'>('today');
  const isWith = mode === 'with';

  return (
    <div>
      <ScreenHeader
        screenId="00"
        title="Brief"
        subtitle="Breltz Bags, Bengaluru · ~38 crore revenue, +40% YoY · Contribution margin fell from ~22% to ~9%."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left column (~55%) */}
        <div className="lg:col-span-7 space-y-6">
          <section>
            <div className="font-mono text-xs uppercase tracking-wider text-ink-light mb-2">
              Stated problem
            </div>
            <p className="font-serif text-2xl text-ink leading-snug">
              “Returns are killing margin and nobody knows why.”
            </p>
            <p className="text-sm text-ink-light mt-2 leading-relaxed">
              Website customer-initiated returns sit at{' '}
              <span className="text-ink font-medium">21–22%</span>{' '}
              <ProvenanceTag
                provenance={{
                  type: 'CALL',
                  callTimestamp: '02:56',
                  evidence: 'Website customer-initiated returns are ~21-22%; Myntra ~31%, Amazon ~13-14%.',
                }}
              />
              , while the dashboard blends in COD refusals (RTO) to display a confusing ~30% figure{' '}
              <ProvenanceTag
                provenance={{
                  type: 'CALL',
                  callTimestamp: '02:15',
                  evidence: 'Reported ~30% return rate mixes RTO (never delivered) with customer-initiated returns.',
                }}
              />
              . The CEO wants website returns under 12% and contribution margin back to 18%+ without cutting ad spend.
            </p>
          </section>

          <section className="pt-5 border-t border-rule">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                Working hypothesis
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 border border-rule rounded-sm bg-surface text-ink-light">
                Hypothesis, not proven
              </span>
            </div>
            <p className="text-base text-ink leading-relaxed">
              Ads and marketplace listings promise size, laptop fit, and colour that the Commuter 28L v2 does not deliver. Because Meta only receives purchase events and never hears about returns{' '}
              <ProvenanceTag
                provenance={{
                  type: 'CALL',
                  callTimestamp: '09:12',
                  evidence: 'Meta only receives the purchase event at order time and never hears about returns.',
                }}
              />
              , the ad-optimisation loop rewards the very creatives driving the highest return rates.
            </p>
            <p className="text-sm text-ink-light mt-3 leading-relaxed">
              Manufacturing defects are mostly ruled out: <strong className="text-ink font-medium">75–80%</strong> of Commuter returns are QC Grade A (unused, tags intact), and transit damage is only <strong className="text-ink font-medium">4–5%</strong>{' '}
              <ProvenanceTag
                provenance={{
                  type: 'CALL',
                  callTimestamp: '06:56',
                  evidence: '75-80% of Commuter returns are QC grade A; damaged in transit is only 4-5%. Stricter vendor QC had no effect.',
                }}
              />
              . Earlier fixes—a PDF size guide, post-return WhatsApp prompts, a Rs 49 COD fee, pincode blocks, and stricter vendor QC—treated symptoms.
            </p>
          </section>

          <section className="p-4 bg-surface border border-rule space-y-2">
            <div className="font-mono text-xs uppercase tracking-wider text-ink-light">
              Confounders we must isolate
            </div>
            <p className="text-sm text-ink leading-relaxed">
              Four changes overlap early this year: the February Commuter v2 launch (28L built-in compartment replacing the 30L zip-in sleeve), adding a Ludhiana vendor, the March “Fits up to 16-inch” ad-copy change, and April ad scaling. Analysis must cut by vendor batch, v1 vs v2, and ad exposure.
            </p>
          </section>

          <section className="text-xs font-mono text-ink-light pt-2">
            <span className="text-ink uppercase">Pilot scope:</span> Commuter 28L on the website first → Sage Green, Dusty Rose &amp; Voyager 40L → Myntra &amp; Amazon.
          </section>
        </div>

        {/* Right column (~45%): Animated Flow Diagram */}
        <div className="lg:col-span-5 bg-surface border border-rule p-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-rule flex-wrap">
            <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
              Data &amp; feedback loop
            </span>
            <div
              role="group"
              aria-label="Flow mode toggle"
              className="inline-flex border border-rule rounded-sm p-0.5 bg-paper"
            >
              <button
                type="button"
                onClick={() => setMode('today')}
                className={`px-2.5 py-1 text-xs font-mono rounded-sm transition-colors cursor-pointer ${
                  !isWith ? 'bg-ink text-surface' : 'text-ink-light hover:text-ink'
                }`}
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setMode('with')}
                className={`px-2.5 py-1 text-xs font-mono rounded-sm transition-colors cursor-pointer ${
                  isWith ? 'bg-positive text-surface' : 'text-ink-light hover:text-ink'
                }`}
              >
                With Returns Intelligence
              </button>
            </div>
          </div>

          <div className="mt-4">
            <svg
              viewBox="0 0 420 390"
              className="w-full h-auto"
              role="img"
              aria-label={
                isWith
                  ? 'Connected data flow diagram with order ID joins and a feedback loop returning net ROAS to Meta Ads'
                  : 'Fragmented current data flow showing broken links between Shopify, Freshdesk, Google Sheet, and Meta Ads'
              }
            >
              <defs>
                <marker
                  id="arrow-broken"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="#6B6B63" />
                </marker>
                <marker
                  id="arrow-good"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="#3D7A47" />
                </marker>
                <marker
                  id="arrow-accent"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="#C4471A" />
                </marker>
              </defs>

              {/* Connecting lines between vertical nodes */}
              {brokenLinks.map((link, i) => (
                <g key={i}>
                  <motion.line
                    x1={140}
                    y1={link.y1}
                    x2={140}
                    y2={link.y2}
                    stroke={isWith ? '#3D7A47' : link.broken ? '#C4471A' : '#6B6B63'}
                    strokeWidth={isWith ? 1.8 : 1.5}
                    strokeDasharray={isWith ? '0' : link.broken ? '4 4' : '0'}
                    markerEnd={
                      isWith
                        ? 'url(#arrow-good)'
                        : link.broken
                          ? 'url(#arrow-accent)'
                          : 'url(#arrow-broken)'
                    }
                    initial={false}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  />
                  <text
                    x={152}
                    y={(link.y1 + link.y2) / 2 + 3}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fill={isWith ? '#3D7A47' : link.broken ? '#C4471A' : '#6B6B63'}
                  >
                    {isWith
                      ? i === 0
                        ? 'ad_id UTM + creator code'
                        : i === 3
                          ? 'order ID joins all'
                          : i === 4
                            ? 'classified reasons'
                            : 'synced'
                      : link.label}
                  </text>
                </g>
              ))}

              {/* Nodes */}
              {nodes.map((node) => (
                <g key={node.id}>
                  <rect
                    x={36}
                    y={node.y}
                    width={208}
                    height={36}
                    rx={3}
                    fill="#FDFBF7"
                    stroke={isWith ? '#3D7A47' : '#D4D0C8'}
                    strokeWidth={1.25}
                  />
                  <text
                    x={48}
                    y={node.y + 15}
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="DM Sans, sans-serif"
                    fill="#1B1B18"
                  >
                    {node.label}
                  </text>
                  <text
                    x={48}
                    y={node.y + 28}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#6B6B63"
                  >
                    {node.sub}
                  </text>
                </g>
              ))}

              {/* Feedback loop on right side */}
              <motion.path
                d="M 244 352 L 352 352 L 352 42 L 250 42"
                fill="none"
                stroke={isWith ? '#3D7A47' : '#C4471A'}
                strokeWidth={isWith ? 2 : 1.4}
                strokeDasharray={isWith ? '0' : '4 4'}
                markerEnd={isWith ? 'url(#arrow-good)' : 'url(#arrow-accent)'}
                initial={false}
                animate={{ opacity: isWith ? 1 : 0.7 }}
                transition={{ duration: 0.3 }}
              />

              <text
                x={360}
                y={192}
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill={isWith ? '#3D7A47' : '#C4471A'}
                transform="rotate(-90 360 192)"
                textAnchor="middle"
              >
                {isWith
                  ? 'returns & net ROAS feed back to ads'
                  : 'Meta never hears about returns'}
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom: Three layers separated by thin rules */}
      <section className="mt-12 pt-8 border-t border-rule">
        <div className="font-mono text-xs uppercase tracking-wider text-ink-light mb-6">
          Proposed solution architecture — three layers
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border-t-2 border-ink pt-4">
            <div className="font-mono text-xs text-accent mb-1">01 · JOIN &amp; CLASSIFY</div>
            <h3 className="font-serif text-xl text-ink">Order journey &amp; reason engine</h3>
            <p className="text-sm text-ink-light mt-2 leading-relaxed">
              Join Shopify, Unicommerce, returns sheet, Freshdesk, and Meta data by order ID, creator discount codes, and ad-ID UTMs. Classify free-text tickets into structured reasons, split RTO from customer returns, and replace the vague dropdown.
            </p>
          </div>
          <div className="border-t-2 border-ink pt-4">
            <div className="font-mono text-xs text-accent mb-1">02 · MEASURE &amp; AUDIT</div>
            <h3 className="font-serif text-xl text-ink">Net ROAS &amp; claims-vs-spec audit</h3>
            <p className="text-sm text-ink-light mt-2 leading-relaxed">
              Compute ROAS after returns by campaign, ad, and creator with a 14–21 day lag window. Flag ad and listing claims that contradict the product spec, and reallocate spend rather than cutting it.
            </p>
          </div>
          <div className="border-t-2 border-ink pt-4">
            <div className="font-mono text-xs text-accent mb-1">03 · PREVENT</div>
            <h3 className="font-serif text-xl text-ink">Prevention at PDP &amp; return start</h3>
            <p className="text-sm text-ink-light mt-2 leading-relaxed">
              Add a pre-return “does it fit?” nudge, person-for-scale height visuals, laptop-fit checks, studio-vs-reel colour notes, a named owner for product claims, and bracketing / high-risk order flags.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
