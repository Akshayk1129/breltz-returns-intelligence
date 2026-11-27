import { useState } from 'react';
import type { ProvenanceInfo } from '../data/types';
import { useAppStore } from '../store/useAppStore';

interface ProvenanceTagProps {
  provenance: ProvenanceInfo;
  className?: string;
}

export function ProvenanceTag({ provenance, className = '' }: ProvenanceTagProps) {
  const openEvidence = useAppStore((s) => s.openEvidence);
  const [showFormula, setShowFormula] = useState(false);

  if (provenance.type === 'CALL') {
    const ts = provenance.callTimestamp ?? 'CALL';
    const text = provenance.evidence ?? 'Stated on the discovery call.';
    return (
      <button
        type="button"
        onClick={() => openEvidence(ts, text)}
        title="View discovery call note"
        className={`inline-flex items-center gap-1 font-mono text-[10px] leading-none px-1.5 py-0.5 rounded-sm border border-rule bg-surface text-ink-light hover:border-ink hover:text-ink transition-colors cursor-pointer align-middle ${className}`}
      >
        <span>CALL {ts}</span>
      </button>
    );
  }

  if (provenance.type === 'DERIVED') {
    return (
      <span
        className={`relative inline-flex items-center font-mono text-[10px] leading-none px-1.5 py-0.5 rounded-sm border border-dashed border-ink-faint bg-paper-warm text-ink-light cursor-help align-middle ${className}`}
        onMouseEnter={() => setShowFormula(true)}
        onMouseLeave={() => setShowFormula(false)}
        onFocus={() => setShowFormula(true)}
        onBlur={() => setShowFormula(false)}
        tabIndex={0}
        aria-label={provenance.formula ? `Derived: ${provenance.formula}` : 'Derived figure'}
      >
        <span className="border-b border-dotted border-ink-light">DERIVED</span>
        {showFormula && provenance.formula && (
          <span
            role="tooltip"
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-64 p-2.5 text-[11px] font-sans leading-snug text-surface bg-ink rounded shadow-sm pointer-events-none"
          >
            {provenance.formula}
          </span>
        )}
      </span>
    );
  }

  if (provenance.type === 'ASSUMPTION') {
    return (
      <span
        title={provenance.evidence ?? 'User-adjustable assumption'}
        className={`inline-flex items-center font-mono text-[10px] leading-none px-1.5 py-0.5 rounded-sm bg-warning-light text-ink border border-warning/40 align-middle ${className}`}
      >
        ASSUMPTION
      </span>
    );
  }

  return (
    <span
      title={provenance.evidence ?? 'Illustrative sample data'}
      className={`inline-flex items-center font-mono text-[10px] leading-none px-1.5 py-0.5 rounded-sm bg-accent-light text-accent-dark border border-accent/25 align-middle ${className}`}
    >
      ILLUSTRATIVE
    </span>
  );
}
