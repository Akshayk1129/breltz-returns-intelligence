import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { ticketSnippets } from '../data/mockData';

const reasonAliasMap: Record<string, string> = {
  'Laptop fit': 'Laptop does not fit',
  'Laptop does not fit': 'Laptop does not fit',
  'Smaller than expected': 'Smaller than expected',
  'Colour mismatch': 'Colour mismatch',
  'Bracketing': 'Bracketing',
  'Compartment': 'Misunderstanding compartment',
  'Misunderstanding compartment': 'Misunderstanding compartment',
};

export function TicketDrawer() {
  const open = useAppStore((s) => s.ticketDrawerOpen);
  const reason = useAppStore((s) => s.ticketReason);
  const close = useAppStore((s) => s.closeTicketDrawer);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const mappedKey = reason ? (reasonAliasMap[reason] ?? reason) : '';
  const snippets = ticketSnippets[mappedKey] ?? [
    '"No specific Freshdesk snippets archived for this category yet — classified from order notes and QC sheet."',
  ];

  return (
    <AnimatePresence>
      {open && reason && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Representative ticket snippets">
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
              <div className="flex items-start justify-between pb-4 border-b border-rule gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
                      Freshdesk Snippets
                    </span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 bg-accent-light text-accent-dark rounded-sm">
                      ILLUSTRATIVE
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-ink mt-1">{mappedKey}</h3>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close ticket drawer"
                  className="w-8 h-8 shrink-0 flex items-center justify-center border border-rule rounded text-ink hover:bg-paper transition-colors cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {snippets.map((snippet, idx) => (
                  <blockquote
                    key={idx}
                    className="p-4 bg-paper border-l-2 border-accent font-serif italic text-base leading-relaxed text-ink"
                  >
                    {snippet}
                    <footer className="mt-2 font-mono not-italic text-[11px] text-ink-light">
                      Anonymised Freshdesk excerpt · Sample #{idx + 1}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-rule flex items-center justify-between text-xs text-ink-light font-mono">
              <span>Today: unlinked in Freshdesk</span>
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
