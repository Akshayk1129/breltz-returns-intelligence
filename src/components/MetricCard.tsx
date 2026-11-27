import { useEffect, useState } from 'react';
import type { KPI } from '../data/types';
import { useAppStore } from '../store/useAppStore';
import { ProvenanceTag } from './ProvenanceTag';

interface MetricCardProps {
  kpi: KPI;
}

export function MetricCard({ kpi }: MetricCardProps) {
  const activeLens = useAppStore((s) => s.activeLens);
  const isRelevant = kpi.lensRelevance.includes(activeLens);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [animatedValue, setAnimatedValue] = useState(prefersReduced ? kpi.value : 0);

  useEffect(() => {
    if (prefersReduced) return;

    let frameId = 0;
    const duration = 450;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(kpi.value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setAnimatedValue(kpi.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [kpi.value, prefersReduced]);

  const displayValue = prefersReduced ? kpi.value : animatedValue;

  const formatted =
    kpi.format === 'multiplier'
      ? displayValue.toFixed(1)
      : Number.isInteger(kpi.value)
        ? Math.round(displayValue).toString()
        : displayValue.toFixed(1);

  const isBad =
    kpi.target !== undefined
      ? kpi.id === 'contribution-margin'
        ? kpi.value < kpi.target
        : kpi.value > kpi.target
      : kpi.id === 'net-roas';

  return (
    <div
      className={`py-4 border-b border-rule transition-smooth ${
        isRelevant ? 'border-t-2 border-t-ink bg-surface/60 px-3 -mx-1 rounded-sm' : 'opacity-80'
      }`}
    >
      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <div
          className={`font-serif text-3xl leading-none font-semibold tracking-tight ${
            isBad ? 'text-accent' : 'text-ink'
          }`}
        >
          {kpi.id === 'website-rto-rate' || kpi.id === 'net-roas' ? '~' : ''}
          {formatted}
          <span className="text-xl font-normal ml-0.5">{kpi.unit}</span>
        </div>
        <ProvenanceTag provenance={kpi.provenance} />
      </div>

      <div className="text-sm text-ink mt-2 leading-snug">{kpi.label}</div>

      {kpi.targetLabel && (
        <div className="text-xs font-mono text-ink-light mt-1">
          Target: {kpi.targetLabel}
        </div>
      )}
    </div>
  );
}
