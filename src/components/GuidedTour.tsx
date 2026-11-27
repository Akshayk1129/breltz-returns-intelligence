import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

const tourSteps = [
  {
    route: '/00-brief',
    num: '00',
    title: 'The real problem',
    body: 'Most Commuter returns are Grade A unused bags, not defects. Ads and listings promise size, laptop fit, and colour that the v2 bag does not deliver, and Meta never hears about returns.',
  },
  {
    route: '/01-control-room',
    num: '01',
    title: 'Split RTO from returns',
    body: 'The Monday meeting view separates the ~6% RTO from the 21.5% customer-initiated return rate so the ~30% dashboard number stops hiding channel-level issues.',
  },
  {
    route: '/02-why-they-return',
    num: '02',
    title: 'Reclassify "Didn\'t like it"',
    body: 'Click any dropdown bar to see how vague Shopify return reasons fracture into laptop fit, size expectations, colour mismatch, and bracketing inside Freshdesk tickets.',
  },
  {
    route: '/03-ads-after-returns',
    num: '03',
    title: 'Net ROAS after returns',
    body: 'A 5.0x reported ROAS creator video drops to ~2.6x once a 40% return rate, 10% RTO, and reverse logistics are counted. Reallocate budget instead of cutting spend.',
  },
  {
    route: '/04-one-order',
    num: '04',
    title: 'One order, one story',
    body: 'Compare today\'s four unjoined tabs against a unified timeline joined by order ID, creator codes, and ad-ID UTMs.',
  },
  {
    route: '/05-stop-it',
    num: '05',
    title: 'Stop it before it ships back',
    body: 'Test the pre-return laptop fit nudge inside the phone frame and the height-scale, fit check, and studio-vs-reel colour toggles on the product page.',
  },
  {
    route: '/06-actions',
    num: '06',
    title: 'Actions and rule-based claims check',
    body: 'Assign owners to fix the stale Myntra 30L listing and 16-inch carousel claim, and test copy against the single-source-of-truth product spec.',
  },
  {
    route: '/07-method',
    num: '07',
    title: 'Method, evidence, and risks',
    body: 'Every discovery call timestamp, rejected alternative, metric hierarchy, and overlapping confounder documented cleanly in a print-ready spec.',
  },
];

export function GuidedTour() {
  const tourActive = useAppStore((s) => s.tourActive);
  const tourStep = useAppStore((s) => s.tourStep);
  const nextTourStep = useAppStore((s) => s.nextTourStep);
  const prevTourStep = useAppStore((s) => s.prevTourStep);
  const endTour = useAppStore((s) => s.endTour);
  const navigate = useNavigate();

  const current = tourSteps[tourStep] ?? tourSteps[0];
  const isLast = tourStep >= tourSteps.length - 1;

  useEffect(() => {
    if (tourActive && current) {
      navigate(current.route);
    }
  }, [tourActive, tourStep, current, navigate]);

  useEffect(() => {
    if (!tourActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') endTour();
      if (e.key === 'ArrowRight' && !isLast) nextTourStep();
      if (e.key === 'ArrowLeft' && tourStep > 0) prevTourStep();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tourActive, tourStep, isLast, nextTourStep, prevTourStep, endTour]);

  return (
    <AnimatePresence>
      {tourActive && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-label="60-second guided tour"
          className="fixed bottom-4 right-4 left-4 md:left-auto md:w-[420px] z-50 bg-surface border border-ink p-5 shadow-sm"
        >
          <div className="flex items-center justify-between pb-2 border-b border-rule">
            <span className="font-mono text-xs text-accent">
              TOUR · {current.num} · STEP {tourStep + 1} OF {tourSteps.length}
            </span>
            <button
              type="button"
              onClick={endTour}
              aria-label="Exit tour"
              className="font-mono text-xs text-ink-light hover:text-ink cursor-pointer"
            >
              Close [Esc]
            </button>
          </div>

          <h3 className="font-serif text-xl text-ink mt-3">{current.title}</h3>
          <p className="text-sm text-ink-light leading-relaxed mt-1.5">{current.body}</p>

          <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between">
            <div className="flex items-center gap-1">
              {tourSteps.map((s, idx) => (
                <span
                  key={s.num}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === tourStep ? 'w-5 bg-accent' : 'w-1.5 bg-rule'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={tourStep === 0}
                onClick={prevTourStep}
                className="px-2.5 py-1 text-xs font-mono border border-rule rounded text-ink disabled:opacity-40 hover:border-ink cursor-pointer disabled:cursor-not-allowed"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => (isLast ? endTour() : nextTourStep())}
                className="px-3 py-1 text-xs font-mono bg-ink text-surface rounded hover:bg-accent transition-colors cursor-pointer"
              >
                {isLast ? 'Finish' : 'Next'}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
