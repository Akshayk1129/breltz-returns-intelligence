import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';

export function EvidenceDrawer() {
  const open = useAppStore((s) => s.evidenceDrawerOpen);
  const content = useAppStore((s) => s.evidenceContent);
  const close = useAppStore((s) => s.closeEvidence);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && content && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Discovery call evidence">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 bg-ink/25"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 w-full max-w-md bg-surface border-l border-rule h-full p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-rule">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
                    Discovery Call Evidence
                  </span>
                  <div className="font-mono text-sm text-accent mt-0.5">
                    Timestamp {content.timestamp}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close evidence drawer"
                  className="w-8 h-8 flex items-center justify-center border border-rule rounded text-ink hover:bg-paper transition-colors cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="mt-6">
                <p className="font-serif text-xl leading-relaxed text-ink">
                  {content.text}
                </p>
                <p className="mt-4 text-xs font-mono text-ink-light leading-relaxed">
                  Paraphrased from the discovery call recording with Aditya (CEO), Sneha (Growth), Farhan (Ops), and Pooja (CX).
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-rule flex items-center justify-between text-xs text-ink-light font-mono">
              <span>Source: Breltz Discovery Call</span>
              <button
                type="button"
                onClick={close}
                className="underline hover:text-ink cursor-pointer"
              >
                Close [Esc]
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
