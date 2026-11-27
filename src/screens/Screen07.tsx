import { ScreenHeader } from '../components/ScreenHeader';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { evidenceTable } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

const optionsRejected = [
  {
    option: 'Analytics-only dashboard',
    reason:
      'Diagnosing return drivers without changing the return flow, PDP visuals, or Meta feedback loop leaves unit economics unchanged.',
  },
  {
    option: 'Fix product pages only',
    reason:
      'Helps direct organic visitors, but ads keep driving mismatched expectations and high-return creatives keep scaling.',
  },
  {
    option: 'Tighten return policy',
    reason:
      'Conversion rose about 18% after returns went free, but the effect on returns was never analysed (12:11-12:30). The Rs 49 COD fee hurt conversion, so removing free returns risks top-line growth.',
  },
  {
    option: 'Cut ad spend',
    reason:
      'Explicit CEO constraint: "spend less on ads is not an answer". The issue is creative and claim selection, not budget volume.',
  },
];

export default function Screen07() {
  const openEvidence = useAppStore((s) => s.openEvidence);

  return (
    <div className="space-y-10">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <ScreenHeader
            screenId="07"
            title="Method"
            subtitle="Assignment write-up: call evidence, rejected options, metric hierarchy, confounders, and minimum data for the pilot."
          />
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print px-3 py-1.5 text-xs font-mono border border-rule bg-surface rounded hover:border-ink cursor-pointer"
        >
          Print Method Spec
        </button>
      </div>

      {/* 1. Evidence Table */}
      <section>
        <h2 className="font-serif text-2xl text-ink mb-4">
          1. Discovery call evidence log
        </h2>
        <div className="bg-surface border border-rule overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule bg-paper-warm/70 text-xs font-mono uppercase text-ink-light">
                <th className="px-4 py-2.5 w-28">Call time</th>
                <th className="px-4 py-2.5">Observed fact</th>
              </tr>
            </thead>
            <tbody>
              {evidenceTable.map((row) => (
                <tr key={row.timestamp} className="border-b border-rule-light last:border-b-0">
                  <td className="px-4 py-2.5 align-top">
                    <button
                      type="button"
                      onClick={() => openEvidence(row.timestamp, row.summary)}
                      className="font-mono text-xs px-1.5 py-0.5 border border-rule bg-paper rounded-sm text-ink hover:border-ink cursor-pointer"
                    >
                      {row.timestamp}
                    </button>
                  </td>
                  <td className="px-4 py-2.5 text-ink leading-relaxed">{row.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Options Considered */}
      <section className="print-break pt-6 border-t border-rule">
        <h2 className="font-serif text-2xl text-ink mb-4">
          2. Options considered and why rejected
        </h2>
        <div className="bg-surface border border-rule overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-rule bg-paper-warm/70 text-xs font-mono uppercase text-ink-light">
                <th className="px-4 py-2.5 w-64">Option</th>
                <th className="px-4 py-2.5">Why rejected</th>
              </tr>
            </thead>
            <tbody>
              {optionsRejected.map((row) => (
                <tr key={row.option} className="border-b border-rule-light last:border-b-0">
                  <td className="px-4 py-3 font-medium text-ink align-top">{row.option}</td>
                  <td className="px-4 py-3 text-ink-light leading-relaxed">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink leading-relaxed">
          <strong className="font-medium">Why the closed-loop solution was chosen:</strong> The problem is not manufacturing defects, ops inefficiency, or return policy alone — it is that return reasons and costs never reach ad buying or product-claim sign-off. Closing that loop lowers returns while keeping ad volume intact.
        </p>
      </section>

      {/* 3. Metrics Framework */}
      <section className="print-break pt-6 border-t border-rule">
        <h2 className="font-serif text-2xl text-ink mb-5">3. Metrics framework</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-l-2 border-positive pl-4 space-y-2">
            <div className="font-mono text-xs uppercase text-positive">Outcome metrics</div>
            <ul className="text-sm text-ink space-y-1.5 list-disc pl-4">
              <li>
                Website customer-initiated return rate: 21–22% → under 12% in two quarters{' '}
                <ProvenanceTag
                  provenance={{
                    type: 'CALL',
                    callTimestamp: '02:56',
                    evidence: 'CEO target: website customer-initiated returns under 12% within two quarters.',
                  }}
                />
              </li>
              <li>
                Contribution margin: 9% → at least 18%{' '}
                <ProvenanceTag
                  provenance={{
                    type: 'CALL',
                    callTimestamp: '01:39',
                    evidence: 'Contribution margin target is back to at least 18%.',
                  }}
                />
              </li>
            </ul>
          </div>

          <div className="border-l-2 border-sage pl-4 space-y-2">
            <div className="font-mono text-xs uppercase text-sage-dark">Leading indicators</div>
            <ul className="text-sm text-ink space-y-1.5 list-disc pl-4">
              <li>Share of returns with a structured classified reason (&gt;80%)</li>
              <li>
                Gap between reported ROAS and net ROAS by ad{' '}
                <ProvenanceTag
                  provenance={{
                    type: 'ILLUSTRATIVE',
                    evidence: 'Tracked weekly at 14-day and 21-day maturity.',
                  }}
                />
              </li>
              <li>Commuter 28L return rate by creative ID and creator code</li>
              <li>Save rate of the pre-return laptop-fit nudge</li>
              <li>Days to detect a listing or ad-copy spec mismatch</li>
            </ul>
          </div>

          <div className="border-l-2 border-warning pl-4 space-y-2">
            <div className="font-mono text-xs uppercase text-ink">Guardrails</div>
            <p className="text-sm text-ink leading-relaxed">
              Website conversion rate, revenue growth (~40% YoY baseline), and CSAT must not degrade while reducing returns.
            </p>
          </div>

          <div className="border-l-2 border-ink-light pl-4 space-y-2">
            <div className="font-mono text-xs uppercase text-ink-light">Causal proof</div>
            <p className="text-sm text-ink leading-relaxed">
              Matched-SKU or split-traffic test (e.g., new PDP scale/colour block on 50% of Commuter 28L sessions, or creator cohort comparison) to isolate changes from confounders.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Risks & 5. Minimum Data */}
      <section className="print-break pt-6 border-t border-rule grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-serif text-2xl text-ink mb-3">4. Risks &amp; confounders</h2>
          <ul className="text-sm text-ink space-y-2.5 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Overlapping changes:</strong> Feb v2 launch, Ludhiana vendor addition, March 16-inch copy change, and April ad scaling overlap. Cut returns by vendor batch, v1 vs v2, and ad exposure.
            </li>
            <li>
              <strong>Partial attribution (~40% UTMs):</strong> Combine UTMs, creator discount codes (e.g. RIYA15, ANANYA15), and mandatory WhatsApp order sources, then extrapolate carefully.
            </li>
            <li>
              <strong>Meta refund-event support:</strong> Verify what Meta Conversions API supports for refund / value-adjusted conversions before promising automated bid suppression.
            </li>
            <li>
              <strong>Margin confounders:</strong> Reaching 18% contribution margin also depends on RTO, sale discount depth, and blended ad efficiency — not returns alone.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-2xl text-ink mb-3">5. Minimum data for the pilot</h2>
          <ul className="text-sm text-ink space-y-2.5 list-disc pl-5 leading-relaxed">
            <li>
              <strong>Shopify order export:</strong> order ID, SKU, colour, payment mode, discount code, UTM parameters, pincode, new vs repeat flag.
            </li>
            <li>
              <strong>Weekly returns sheet + Unicommerce:</strong> order ID, QC grade, return received date, reverse status.
            </li>
            <li>
              <strong>Freshdesk export:</strong> ticket text linked by order ID or customer phone/email.
            </li>
            <li>
              <strong>Meta ad-level report:</strong> spend, reported conversions, reported ROAS by ad/creative ID.
            </li>
            <li>
              <strong>Marketplace reports:</strong> Amazon and Myntra monthly return and reason extracts.
            </li>
          </ul>
        </div>
      </section>

      {/* 6. What we would tell them bluntly */}
      <section className="print-break bg-surface border border-rule border-l-4 border-l-accent p-6">
        <h2 className="font-serif text-2xl text-ink mb-3">
          What we would tell them bluntly
        </h2>
        <ul className="space-y-2 text-sm text-ink leading-relaxed list-disc pl-5">
          <li>
            You are scaling ads on reported ROAS that ignores returns; your 5× top-of-funnel hero ads may be destroying margin.
          </li>
          <li>
            Ad copy is approved on a WhatsApp group with no product-team sign-off — the “16-inch” claim stayed live since March.
          </li>
          <li>
            The Myntra Commuter listing still shows v1 photos and says 30 litres because nobody owned updating it.
          </li>
          <li>
            Conversion rose about 18% after returns went free, but the effect on returns was never analysed (12:11–12:30).
          </li>
          <li>
            A dropdown where over half of customers pick “Didn’t like the product” does not capture reasons — it hides them.
          </li>
        </ul>
      </section>
    </div>
  );
}
