import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { LensSwitcher } from './LensSwitcher';
import { EvidenceDrawer } from './EvidenceDrawer';
import { TicketDrawer } from './TicketDrawer';
import { GuidedTour } from './GuidedTour';

const navItems = [
  { path: '/00-brief', num: '00', label: 'Brief' },
  { path: '/01-control-room', num: '01', label: 'Control Room' },
  { path: '/02-why-they-return', num: '02', label: 'Why They Return' },
  { path: '/03-ads-after-returns', num: '03', label: 'Ads After Returns' },
  { path: '/04-one-order', num: '04', label: 'One Order' },
  { path: '/05-stop-it', num: '05', label: 'Stop It' },
  { path: '/06-actions', num: '06', label: 'Actions' },
  { path: '/07-method', num: '07', label: 'Method' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const startTour = useAppStore((s) => s.startTour);
  const tourActive = useAppStore((s) => s.tourActive);
  const mobileNavOpen = useAppStore((s) => s.mobileNavOpen);
  const toggleMobileNav = useAppStore((s) => s.toggleMobileNav);
  const closeMobileNav = useAppStore((s) => s.closeMobileNav);
  const [tourHintVisible, setTourHintVisible] = useState(true);

  const handleStartTour = () => {
    setTourHintVisible(false);
    startTour();
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-paper/95 backdrop-blur-[2px] border-b border-rule px-4 md:px-6 py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3 flex-wrap">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={toggleMobileNav}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
              className="md:hidden p-1.5 border border-rule rounded bg-surface text-ink cursor-pointer shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 4.5h14M2 9h14M2 13.5h14" />
              </svg>
            </button>

            <div className="min-w-0">
              <Link to="/00-brief" className="font-serif text-base sm:text-lg md:text-xl font-semibold text-ink tracking-tight block truncate">
                Breltz / Returns Intelligence
              </Link>
              <p className="text-[11px] font-mono text-ink-light truncate hidden lg:block">
                Prototype prepared by Akshay for the Hawky.ai PM/FDE assignment. Numbers marked ILLUSTRATIVE are sample data.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto">
            <LensSwitcher />
            <div className="relative">
              <button
                type="button"
                onClick={handleStartTour}
                className="px-2.5 sm:px-3 py-1.5 text-xs font-mono bg-ink text-surface rounded hover:bg-accent transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="sm:hidden">60s tour</span>
                <span className="hidden sm:inline">Take the 60-second tour</span>
              </button>

              <AnimatePresence>
                {tourHintVisible && !tourActive && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, delay: 0.15 }}
                    role="status"
                    aria-label="Tour suggestion"
                    className="absolute right-0 top-full mt-2.5 z-40 w-56 bg-surface border border-accent px-3 py-2 rounded-sm shadow-xs"
                  >
                    {/* Upward pointer */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-[6px] right-6 w-2.5 h-2.5 bg-surface border-l border-t border-accent rotate-45"
                    />
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={handleStartTour}
                        className="text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5" />
                          </svg>
                          <span>Start here</span>
                        </div>
                        <p className="text-xs text-ink mt-0.5 leading-snug group-hover:underline">
                          Walk through all 8 screens in 60 seconds.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTourHintVisible(false)}
                        aria-label="Dismiss tour pointer"
                        className="text-ink-light hover:text-ink font-mono text-xs leading-none px-1 cursor-pointer shrink-0"
                      >
                        ×
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="text-[10px] font-mono text-ink-light mt-1 lg:hidden">
          Prototype prepared by Akshay for Hawky.ai · Numbers marked ILLUSTRATIVE are sample data
        </p>

        {/* Mobile slide-down nav */}
        {mobileNavOpen && (
          <nav aria-label="Mobile sections" className="md:hidden mt-3 pt-3 border-t border-rule grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileNav}
                  className={`flex items-center gap-2 px-2.5 py-2 text-xs rounded-sm border ${
                    active
                      ? 'border-accent bg-accent-light/50 text-accent font-medium'
                      : 'border-rule-light bg-surface text-ink'
                  }`}
                >
                  <span className="font-mono text-[11px]">{item.num}</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      <div className="flex-1 flex">
        {/* Desktop Left Rail */}
        <aside className="no-print hidden md:block w-56 shrink-0 border-r border-rule bg-paper-warm/40">
          <nav aria-label="Main sections" className="sticky top-20 py-6 px-3 space-y-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 text-sm transition-colors border-l-2 ${
                    active
                      ? 'border-accent text-accent font-medium bg-surface'
                      : 'border-transparent text-ink-light hover:text-ink hover:bg-surface/50'
                  }`}
                >
                  <span className="font-mono text-xs w-5">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="pt-6 mt-6 border-t border-rule px-3 text-[11px] font-mono text-ink-light space-y-1.5 leading-relaxed">
              <div className="uppercase tracking-wider text-ink-faint">Pilot Scope</div>
              <div>1. Commuter 28L (Web)</div>
              <div>2. Sage, Rose, Voyager 40L</div>
              <div>3. Myntra & Amazon</div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 md:px-10 py-6 md:py-10">
          <div className="max-w-content mx-auto">
            {children}
          </div>
        </main>
      </div>

      <EvidenceDrawer />
      <TicketDrawer />
      <GuidedTour />
    </div>
  );
}
