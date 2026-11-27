import { useState } from 'react';
import { ScreenHeader } from '../components/ScreenHeader';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { sampleOrders } from '../data/mockData';

type TabKey = 'shopify' | 'unicommerce' | 'freshdesk' | 'sheet';

const tabMeta: { key: TabKey; label: string; offset: number }[] = [
  { key: 'shopify', label: '1. Shopify Admin', offset: 0 },
  { key: 'unicommerce', label: '2. Unicommerce', offset: 1 },
  { key: 'freshdesk', label: '3. Freshdesk', offset: 2 },
  { key: 'sheet', label: '4. Weekly Returns Sheet', offset: 3 },
];

export default function Screen04() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(sampleOrders[0].id);
  const [activeTab, setActiveTab] = useState<TabKey>('shopify');

  const filteredOrders = sampleOrders.filter((o) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      o.id.toLowerCase().includes(q) ||
      o.colour.toLowerCase().includes(q) ||
      o.flags.some((f) => f.toLowerCase().includes(q))
    );
  });

  const order = sampleOrders.find((o) => o.id === selectedId) ?? sampleOrders[0];

  const orderedTabs = [
    ...tabMeta.filter((t) => t.key !== activeTab),
    ...tabMeta.filter((t) => t.key === activeTab),
  ];

  return (
    <div>
      <ScreenHeader
        screenId="04"
        title="One Order, One Story"
        subtitle="Today ops opens four disconnected tabs to trace a single return. Joining by order ID, creator code, and ad-ID UTM builds one timeline."
      />

      {/* Search & Sample Order Pills */}
      <section className="pb-6 border-b border-rule space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="relative w-full sm:max-w-sm">
            <label htmlFor="order-search" className="sr-only">
              Search order ID
            </label>
            <input
              id="order-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order ID, colour, or flag…"
              className="w-full bg-surface border border-rule rounded px-3 py-2 text-sm font-mono text-ink placeholder:text-ink-faint"
            />
          </div>
          <div className="flex items-center gap-2">
            <ProvenanceTag
              provenance={{
                type: 'CALL',
                callTimestamp: '07:55',
                evidence: 'Ops keeps four tabs open (Shopify, Unicommerce, Freshdesk, Google Sheet) to follow one order.',
              }}
            />
            <ProvenanceTag
              provenance={{
                type: 'ILLUSTRATIVE',
                evidence: 'Three illustrative sample orders representing colour mismatch, bracketing, and unattributed COD RTO.',
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {filteredOrders.map((o) => {
            const active = o.id === order.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedId(o.id)}
                className={`text-left px-3 py-2 border rounded-sm transition-colors cursor-pointer ${
                  active
                    ? 'border-ink bg-surface shadow-xs'
                    : 'border-rule bg-paper-warm/40 hover:bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-ink">{o.id}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm ${
                      o.status === 'RTO'
                        ? 'bg-accent-light text-accent-dark'
                        : 'bg-paper-warm text-ink-light border border-rule'
                    }`}
                  >
                    {o.status}
                  </span>
                </div>
                <div className="text-xs text-ink-light mt-0.5">
                  {o.sku} · {o.colour} · {o.paymentMode}
                </div>
              </button>
            );
          })}
          {filteredOrders.length === 0 && (
            <span className="text-xs font-mono text-ink-light py-2">
              No matching sample order ID. Try clearing the search box.
            </span>
          )}
        </div>
      </section>

      {/* Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left: Today: four tabs */}
        <section className="lg:col-span-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif text-xl text-ink">Today: four tabs</h2>
            <span className="font-mono text-[11px] text-ink-light">
              Click any window to bring to front
            </span>
          </div>

          {/* Tab selector strip for easy keyboard & mobile switching */}
          <div className="flex flex-wrap gap-1 mb-4">
            {tabMeta.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-2 py-1 text-[11px] font-mono border rounded-sm cursor-pointer transition-colors ${
                  activeTab === tab.key
                    ? 'bg-ink text-surface border-ink'
                    : 'bg-surface text-ink-light border-rule hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative min-h-[395px] sm:min-h-[370px]">
            {orderedTabs.map((tab, stackIndex) => {
              const isFront = tab.key === activeTab;
              const offsetPx = stackIndex * 14;
              return (
                <div
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveTab(tab.key);
                    }
                  }}
                  style={{
                    transform: `translate(${offsetPx * 0.45}px, ${offsetPx}px)`,
                    zIndex: stackIndex + 1,
                  }}
                  className={`absolute inset-x-0 top-0 mr-5 bg-surface border rounded-sm transition-all duration-200 cursor-pointer ${
                    isFront ? 'border-ink' : 'border-rule opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Fake browser title bar */}
                  <div className="flex items-center justify-between px-3 py-2 bg-paper-warm border-b border-rule">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-ink-faint" />
                      <span className="w-2 h-2 rounded-full bg-ink-faint" />
                      <span className="w-2 h-2 rounded-full bg-ink-faint" />
                      <span className="ml-2 font-mono text-xs text-ink font-medium">
                        {tab.label}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-ink-light">
                      {isFront ? 'ACTIVE' : 'CLICK TO VIEW'}
                    </span>
                  </div>

                  {/* Mock tab content */}
                  <div className="p-4 text-xs space-y-2.5 min-h-[230px]">
                    {tab.key === 'shopify' && (
                      <>
                        <div className="flex justify-between border-b border-rule-light pb-2">
                          <span className="font-mono text-ink-light">Order</span>
                          <span className="font-mono font-semibold text-ink">{order.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Product</span>
                          <span className="text-ink font-medium">{order.sku} — {order.colour}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Payment</span>
                          <span className="font-mono text-ink">{order.paymentMode}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Discount code</span>
                          <span className="font-mono text-ink">
                            {order.discountCode ?? (order.id.includes('8891') ? 'SALE20 (20% off)' : 'None')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">UTM parameters</span>
                          <span className={`font-mono ${order.utmSource ? 'text-ink' : 'text-accent'}`}>
                            {order.utmSource ? `${order.utmSource} / ${order.utmAdId}` : '— missing (none captured) —'}
                          </span>
                        </div>
                        <div className="pt-2 border-t border-rule-light font-mono text-[11px] text-ink-light">
                          Return reason dropdown:{' '}
                          <span className="text-ink">
                            {order.returnReason?.dropdown ?? 'N/A (courier RTO)'}
                          </span>
                        </div>
                      </>
                    )}

                    {tab.key === 'unicommerce' && (
                      <>
                        <div className="flex justify-between border-b border-rule-light pb-2">
                          <span className="font-mono text-ink-light">Dispatch / QC</span>
                          <span className="font-mono font-semibold text-ink">{order.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Fulfillment warehouse</span>
                          <span className="font-mono">BLR-01 · Bengaluru</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Pincode</span>
                          <span className="font-mono">{order.pincode}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">Reverse status</span>
                          <span className="font-mono text-accent">{order.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-ink-light">QC Grade</span>
                          <span className="font-mono font-semibold">
                            {order.qcGrade ? `Grade ${order.qcGrade} (unused, tags intact)` : 'Undelivered RTO'}
                          </span>
                        </div>
                        <p className="pt-2 border-t border-rule-light text-ink-light">
                          No ad ID, creator code, or Freshdesk text visible in Unicommerce.
                        </p>
                      </>
                    )}

                    {tab.key === 'freshdesk' && (
                      <>
                        <div className="flex justify-between border-b border-rule-light pb-2">
                          <span className="font-mono text-ink-light">Ticket #FD-4821</span>
                          <span className="font-mono text-ink-light">{order.orderDate}</span>
                        </div>
                        {order.ticketSnippet ? (
                          <div className="p-3 bg-paper border-l-2 border-accent font-serif italic text-sm text-ink">
                            {order.ticketSnippet}
                          </div>
                        ) : (
                          <div className="p-3 bg-paper border border-dashed border-rule font-mono text-ink-light">
                            No Freshdesk ticket — order was refused at doorstep (COD RTO).
                          </div>
                        )}
                        <p className="text-ink-light pt-1">
                          Agent must manually search Shopify order ID inside ticket body; reason is never written back to Unicommerce.
                        </p>
                      </>
                    )}

                    {tab.key === 'sheet' && (
                      <>
                        <div className="font-mono text-[11px] text-ink-light pb-2 border-b border-rule-light">
                          Weekly_Returns_Tracker.xlsx (no channel, no ad ID)
                        </div>
                        <div className="overflow-x-auto border border-rule">
                          <table className="w-full text-[11px] font-mono">
                            <thead>
                              <tr className="bg-paper-warm border-b border-rule text-ink-light">
                                <th className="p-1.5 text-left">Order ID</th>
                                <th className="p-1.5 text-left">SKU</th>
                                <th className="p-1.5 text-left">Colour</th>
                                <th className="p-1.5 text-left">Dropdown</th>
                                <th className="p-1.5 text-left">QC</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="p-1.5">{order.id}</td>
                                <td className="p-1.5">{order.sku}</td>
                                <td className="p-1.5">{order.colour}</td>
                                <td className="p-1.5">{order.returnReason?.dropdown ?? 'RTO'}</td>
                                <td className="p-1.5">{order.qcGrade ?? '—'}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Unified timeline */}
        <section className="lg:col-span-6">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h2 className="font-serif text-xl text-ink">Unified timeline</h2>
            <div className="flex flex-wrap gap-1.5">
              {order.joinKeys.map((key) => (
                <span
                  key={key}
                  className="font-mono text-[10px] px-2 py-0.5 bg-sage-light text-sage-dark border border-sage/40 rounded-sm"
                >
                  Join: {key}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-rule p-5">
            <ol className="relative border-l border-rule ml-3 space-y-5 pl-6">
              {/* Step 1: Attribution */}
              <li className="relative">
                <span
                  className={`absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full ${
                    order.utmAdId || order.discountCode ? 'bg-positive' : 'bg-accent'
                  }`}
                />
                <div className="font-mono text-[11px] text-ink-light">AD CLICK / ATTRIBUTION</div>
                {order.utmAdId ? (
                  <div className="text-sm text-ink mt-0.5">
                    Matched to <strong className="font-medium">Ananya Dusty Rose reel (partnership)</strong> via{' '}
                    <code className="text-xs bg-paper px-1 py-0.5 border border-rule-light">
                      {order.utmAdId}
                    </code>{' '}
                    and creator code{' '}
                    <code className="text-xs bg-paper px-1 py-0.5 border border-rule-light">
                      {order.discountCode}
                    </code>
                    .
                  </div>
                ) : order.id.includes('8891') ? (
                  <div className="text-sm text-ink mt-0.5">
                    No UTM on order, matched to <strong className="font-medium">20% sale campaign</strong> via two-item multi-colour basket rule.
                  </div>
                ) : (
                  <div className="text-sm text-accent mt-0.5">
                    Source unknown — WhatsApp-assisted COD order has no UTM.
                    <div className="mt-1.5 p-2 bg-accent-light/60 border border-accent/30 text-xs text-ink font-mono">
                      Prompt: add mandatory “source” field in ops WhatsApp order form.
                    </div>
                  </div>
                )}
              </li>

              {/* Step 2: Order placed */}
              <li className="relative">
                <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-ink" />
                <div className="font-mono text-[11px] text-ink-light">{order.orderDate} · SHOPIFY ORDER</div>
                <div className="text-sm text-ink mt-0.5">
                  {order.sku} ({order.colour}) · {order.paymentMode} · Pincode {order.pincode}
                </div>
              </li>

              {/* Step 3: Delivery or RTO */}
              {order.status === 'RTO' ? (
                <li className="relative">
                  <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />
                  <div className="font-mono text-[11px] text-accent">SHIPROCKET · RTO</div>
                  <div className="text-sm text-ink mt-0.5">
                    Refused at door — classified separately as <strong className="font-medium">COD RTO</strong>, never counted as product dissatisfaction.
                  </div>
                </li>
              ) : (
                <>
                  <li className="relative">
                    <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-ink" />
                    <div className="font-mono text-[11px] text-ink-light">{order.deliveryDate} · DELIVERED</div>
                    <div className="text-sm text-ink mt-0.5">Delivered via Shiprocket.</div>
                  </li>

                  <li className="relative">
                    <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-accent" />
                    <div className="font-mono text-[11px] text-accent">
                      {order.returnDate} · RETURN INITIATED
                    </div>
                    <div className="text-sm text-ink mt-0.5">
                      Shopify dropdown said{' '}
                      <span className="line-through text-ink-light">
                        “{order.returnReason?.dropdown}”
                      </span>
                      {' → '}
                      reclassified to{' '}
                      <strong className="text-accent font-semibold">
                        {order.returnReason?.classified}
                      </strong>
                    </div>
                    {order.ticketSnippet && (
                      <div className="mt-1.5 text-xs font-serif italic text-ink-light bg-paper p-2.5 border-l-2 border-accent">
                        {order.ticketSnippet}
                      </div>
                    )}
                  </li>

                  <li className="relative">
                    <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-full bg-positive" />
                    <div className="font-mono text-[11px] text-ink-light">
                      UNICOMMERCE QC + FEEDBACK LOOP
                    </div>
                    <div className="text-sm text-ink mt-0.5">
                      QC Grade <strong className="font-mono">{order.qcGrade}</strong> (not a defect). Reverse pickup + return flag pushed back to ad{' '}
                      <code className="text-xs font-mono bg-paper px-1">
                        {order.utmAdId ?? 'channel report'}
                      </code>
                      .
                    </div>
                  </li>
                </>
              )}
            </ol>

            {/* Flags */}
            <div className="mt-5 pt-4 border-t border-rule-light flex flex-wrap gap-1.5">
              {order.flags.map((flag) => (
                <span
                  key={flag}
                  className="font-mono text-[11px] px-2 py-0.5 bg-accent-light text-accent-dark rounded-sm"
                >
                  {flag}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
