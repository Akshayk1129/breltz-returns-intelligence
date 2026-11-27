import { useState } from 'react';
import { ScreenHeader } from '../components/ScreenHeader';
import { ProvenanceTag } from '../components/ProvenanceTag';
import { actionItems as initialActions, commuterSpec, claimsExamples } from '../data/mockData';
import type { ActionItem } from '../data/types';

interface Violation {
  phrase: string;
  rule: string;
  fix: string;
}

function checkClaims(text: string): Violation[] {
  const violations: Violation[] = [];
  const m16 = text.match(/16[\s-]?inch|16"/i);
  if (m16) {
    violations.push({
      phrase: m16[0],
      rule: 'Spec says 15.6-inch. A 16" laptop fits tight and strains the zip.',
      fix: 'Change to "Fits up to 15.6-inch laptop"',
    });
  }
  const m30 = text.match(/30\s*L\b|30\s*litres?/i);
  if (m30) {
    violations.push({
      phrase: m30[0],
      rule: 'Commuter v2 is 28L (v1 was 30L).',
      fix: 'Change to "28L"',
    });
  }
  const mEase = text.match(/with ease|easily/i);
  if (mEase) {
    violations.push({
      phrase: mEase[0],
      rule: 'Overstates compartment clearance for 15.6"–16" laptops.',
      fix: 'Remove "with ease" or specify "15.6-inch fits comfortably"',
    });
  }
  const mSleeve = text.match(/\bzip-in sleeve\b|\bseparate sleeve\b|\bsleeve\b/i);
  if (mSleeve) {
    violations.push({
      phrase: mSleeve[0],
      rule: 'Commuter v2 has a built-in padded compartment, not a separate zip-in sleeve.',
      fix: 'Change to "built-in padded laptop compartment"',
    });
  }
  const mColour = text.match(/\bneon pink\b|\bbaby pink\b|\bmint green\b/i);
  if (mColour) {
    violations.push({
      phrase: mColour[0],
      rule: 'Official colour names are Black, Sage Green, and Dusty Rose.',
      fix: 'Use exact SKU colour name and studio-colour disclaimer',
    });
  }
  return violations;
}

const ownerColors: Record<string, string> = {
  Sneha: 'bg-sage-light text-sage-dark border-sage/40',
  Farhan: 'bg-accent-light text-accent-dark border-accent/30',
  Pooja: 'bg-rose-light text-rose-dark border-dusty-rose/40',
  Aditya: 'bg-warning-light text-ink border-warning/40',
  Agency: 'bg-paper-warm text-ink-light border-rule',
  'Hawky FDE': 'bg-positive-light text-positive border-positive/30',
};

const buckets: { key: ActionItem['bucket']; hint: string }[] = [
  { key: 'Do first', hint: 'High impact · Low effort' },
  { key: 'Next', hint: 'Medium effort or medium impact' },
  { key: 'Later', hint: 'High effort · Verify Meta CAPI' },
];

export default function Screen06() {
  const [items, setItems] = useState<ActionItem[]>(initialActions);
  const [ownerFilter, setOwnerFilter] = useState<string>('All');
  const [effortFilter, setEffortFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [copyText, setCopyText] = useState<string>(claimsExamples[0].text);

  const owners = ['All', 'Sneha', 'Farhan', 'Pooja', 'Aditya', 'Agency', 'Hawky FDE'];
  const efforts = ['All', 'Low', 'Medium', 'High'];

  const filteredItems = items.filter((item) => {
    if (ownerFilter !== 'All' && item.owner !== ownerFilter) return false;
    if (effortFilter !== 'All' && item.effort !== effortFilter) return false;
    return true;
  });

  const moveBucket = (id: string, nextBucket: ActionItem['bucket']) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, bucket: nextBucket } : it)));
  };

  const toggleDone = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  };

  const violations = checkClaims(copyText);

  return (
    <div>
      <ScreenHeader
        screenId="06"
        title="Actions & Claims Check"
        subtitle="Nine concrete fixes with named owners, paired with a deterministic claims-vs-spec linter for ads and marketplace listings."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left: Action Queue */}
        <section className="xl:col-span-7 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="font-serif text-xl text-ink">Action queue</h2>
            <span className="font-mono text-xs text-ink-light">
              {filteredItems.length} of {items.length} items shown
            </span>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 py-3 border-y border-rule text-xs">
            <div className="flex items-center gap-1.5">
              <label htmlFor="owner-filter" className="font-mono text-ink-light uppercase">
                Owner
              </label>
              <select
                id="owner-filter"
                value={ownerFilter}
                onChange={(e) => setOwnerFilter(e.target.value)}
                className="bg-surface border border-rule rounded px-2 py-1 text-ink cursor-pointer"
              >
                {owners.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label htmlFor="effort-filter" className="font-mono text-ink-light uppercase">
                Effort
              </label>
              <select
                id="effort-filter"
                value={effortFilter}
                onChange={(e) => setEffortFilter(e.target.value)}
                className="bg-surface border border-rule rounded px-2 py-1 text-ink cursor-pointer"
              >
                {efforts.map((ef) => (
                  <option key={ef} value={ef}>
                    {ef}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3-Column Prioritized Queue */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {buckets.map((col) => {
              const colItems = filteredItems.filter((it) => it.bucket === col.key);
              return (
                <div key={col.key} className="bg-paper-warm/50 border border-rule p-3 rounded-sm">
                  <div className="pb-2 mb-3 border-b border-rule">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase font-semibold text-ink">
                        {col.key}
                      </span>
                      <span className="font-mono text-xs text-ink-light">{colItems.length}</span>
                    </div>
                    <div className="font-mono text-[10px] text-ink-light mt-0.5">{col.hint}</div>
                  </div>

                  <div className="space-y-2.5">
                    {colItems.length === 0 ? (
                      <p className="text-xs font-mono text-ink-faint py-4 text-center">Empty</p>
                    ) : (
                      colItems.map((item) => {
                        const expanded = expandedId === item.id;
                        return (
                          <div
                            key={item.id}
                            className={`bg-surface border border-rule p-3 rounded-sm space-y-2 ${
                              item.done ? 'opacity-65' : ''
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <input
                                type="checkbox"
                                checked={Boolean(item.done)}
                                onChange={() => toggleDone(item.id)}
                                aria-label={`Mark ${item.title} complete`}
                                className="mt-1 accent-positive cursor-pointer shrink-0"
                              />
                              <button
                                type="button"
                                onClick={() => setExpandedId(expanded ? null : item.id)}
                                className="flex-1 text-left cursor-pointer"
                              >
                                <div
                                  className={`text-sm font-medium text-ink leading-snug ${
                                    item.done ? 'line-through' : ''
                                  }`}
                                >
                                  {item.title}
                                </div>
                                <p
                                  className={`text-xs text-ink-light mt-1 leading-relaxed ${
                                    expanded ? '' : 'line-clamp-2'
                                  }`}
                                >
                                  {item.description}
                                </p>
                              </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span
                                className={`font-mono text-[10px] px-1.5 py-0.5 border rounded-sm ${
                                  ownerColors[item.owner] ?? 'bg-paper border-rule text-ink'
                                }`}
                              >
                                {item.owner}
                              </span>
                              <span className="font-mono text-[10px] px-1.5 py-0.5 bg-paper border border-rule-light text-ink-light rounded-sm">
                                Eff: {item.effort}
                              </span>
                              <span className="font-mono text-[10px] px-1.5 py-0.5 bg-paper border border-rule-light text-ink-light rounded-sm">
                                Imp: {item.impact}
                              </span>
                            </div>

                            {/* Priority bucket mover */}
                            <div className="pt-2 border-t border-rule-light flex items-center gap-1">
                              {buckets.map((b) => (
                                <button
                                  key={b.key}
                                  type="button"
                                  disabled={item.bucket === b.key}
                                  onClick={() => moveBucket(item.id, b.key)}
                                  className={`flex-1 py-0.5 text-[10px] font-mono rounded-sm border cursor-pointer ${
                                    item.bucket === b.key
                                      ? 'bg-ink text-surface border-ink cursor-default'
                                      : 'bg-paper text-ink-light border-rule-light hover:border-ink'
                                  }`}
                                >
                                  {b.key}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Claims vs Spec Checker */}
        <section className="xl:col-span-5 bg-surface border border-rule p-5 space-y-5">
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-rule">
            <div>
              <h2 className="font-serif text-xl text-ink">Claims vs spec checker</h2>
              <p className="text-xs font-mono text-ink-light mt-0.5">
                Rule-based spec matcher (not AI) · Single source of truth
              </p>
            </div>
            <ProvenanceTag
              provenance={{
                type: 'CALL',
                callTimestamp: '10:20',
                evidence: 'Agency changed carousel copy to 16-inch in March while product team did not review ad copy.',
              }}
            />
          </div>

          {/* Preset Examples */}
          <div>
            <div className="font-mono text-[11px] uppercase text-ink-light mb-2">
              Load live copy example
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCopyText(claimsExamples[0].text)}
                className="px-2.5 py-1 text-xs font-mono border border-rule bg-paper rounded-sm hover:border-ink cursor-pointer"
              >
                Agency carousel (“16-inch”)
              </button>
              <button
                type="button"
                onClick={() => setCopyText(claimsExamples[1].text)}
                className="px-2.5 py-1 text-xs font-mono border border-rule bg-paper rounded-sm hover:border-ink cursor-pointer"
              >
                Myntra listing (“30 Litres”)
              </button>
            </div>
          </div>

          {/* Editable text area */}
          <div>
            <label htmlFor="claims-input" className="block font-mono text-[11px] uppercase text-ink-light mb-1.5">
              Ad or listing copy to check
            </label>
            <textarea
              id="claims-input"
              rows={3}
              value={copyText}
              onChange={(e) => setCopyText(e.target.value)}
              className="w-full p-3 bg-paper border border-rule rounded-sm text-sm text-ink font-sans leading-relaxed"
            />
          </div>

          {/* Violations output */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="uppercase text-ink-light">Spec check result</span>
              <span className={violations.length > 0 ? 'text-accent font-semibold' : 'text-positive font-semibold'}>
                {violations.length} {violations.length === 1 ? 'mismatch' : 'mismatches'} found
              </span>
            </div>

            {violations.length === 0 ? (
              <div className="p-3 bg-positive-light/60 border border-positive/30 text-xs text-positive font-mono">
                No spec contradictions detected against Commuter 28L v2 table.
              </div>
            ) : (
              violations.map((v, i) => (
                <div key={i} className="p-3 bg-accent-light/40 border-l-2 border-accent space-y-1 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-accent-dark underline decoration-accent decoration-2">
                      “{v.phrase}”
                    </span>
                  </div>
                  <div className="text-ink">{v.rule}</div>
                  <div className="text-positive font-mono">Fix: {v.fix}</div>
                </div>
              ))
            )}
          </div>

          {/* Spec Table */}
          <div className="pt-4 border-t border-rule">
            <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
              <span className="font-mono text-[11px] uppercase text-ink-light">
                Commuter 28L (v2) Spec Table
              </span>
              <span className="font-mono text-[10px] text-accent">Placeholder dimensions, not from the call. Replace with the real spec.</span>
            </div>
            <table className="w-full text-xs border border-rule-light">
              <tbody>
                <tr className="border-b border-rule-light">
                  <td className="px-2.5 py-1.5 font-mono text-ink-light bg-paper">Laptop fit</td>
                  <td className="px-2.5 py-1.5 text-ink">
                    {commuterSpec.laptopFit}{' '}
                    <ProvenanceTag
                      provenance={{
                        type: 'CALL',
                        callTimestamp: '10:31',
                        evidence: 'Official fit is 15.6-inch; 16-inch MacBook goes in tight and strains the zip.',
                      }}
                    />
                  </td>
                </tr>
                <tr className="border-b border-rule-light">
                  <td className="px-2.5 py-1.5 font-mono text-ink-light bg-paper">Volume</td>
                  <td className="px-2.5 py-1.5 text-ink">{commuterSpec.litres}L (v2)</td>
                </tr>
                <tr className="border-b border-rule-light">
                  <td className="px-2.5 py-1.5 font-mono text-ink-light bg-paper">Colours</td>
                  <td className="px-2.5 py-1.5 text-ink">{commuterSpec.colours.join(', ')}</td>
                </tr>
                <tr>
                  <td className="px-2.5 py-1.5 font-mono text-ink-light bg-paper">Dimensions*</td>
                  <td className="px-2.5 py-1.5 font-mono text-ink">
                    {commuterSpec.dimensions.h} × {commuterSpec.dimensions.w} × {commuterSpec.dimensions.d} cm
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
