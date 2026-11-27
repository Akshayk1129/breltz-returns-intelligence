import { create } from 'zustand';
import type { LensId, Assumptions } from '../data/types';
import { defaultAssumptions } from '../data/mockData';

interface AppState {
  // Lens
  activeLens: LensId;
  setLens: (lens: LensId) => void;

  // Tour
  tourActive: boolean;
  tourStep: number;
  startTour: () => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
  endTour: () => void;

  // Filters
  channelFilter: string;
  skuFilter: string;
  colourFilter: string;
  customerTypeFilter: string;
  setFilter: (key: string, value: string) => void;

  // Assumptions (screen 03)
  assumptions: Assumptions;
  setAssumption: (key: keyof Assumptions, value: number) => void;

  // Evidence drawer
  evidenceDrawerOpen: boolean;
  evidenceContent: { timestamp: string; text: string } | null;
  openEvidence: (timestamp: string, text: string) => void;
  closeEvidence: () => void;

  // Ticket drawer
  ticketDrawerOpen: boolean;
  ticketReason: string | null;
  openTicketDrawer: (reason: string) => void;
  closeTicketDrawer: () => void;

  // Mobile nav
  mobileNavOpen: boolean;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;

  // Screen 05 counters
  saveCount: number;
  incrementSaves: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeLens: 'aditya',
  setLens: (lens) => set({ activeLens: lens }),

  tourActive: false,
  tourStep: 0,
  startTour: () => set({ tourActive: true, tourStep: 0 }),
  nextTourStep: () => set((s) => ({ tourStep: s.tourStep + 1 })),
  prevTourStep: () => set((s) => ({ tourStep: Math.max(0, s.tourStep - 1) })),
  endTour: () => set({ tourActive: false, tourStep: 0 }),

  channelFilter: 'All',
  skuFilter: 'All',
  colourFilter: 'All',
  customerTypeFilter: 'All',
  setFilter: (key, value) => set({ [key]: value } as Partial<AppState>),

  assumptions: { ...defaultAssumptions },
  setAssumption: (key, value) =>
    set((s) => ({ assumptions: { ...s.assumptions, [key]: value } })),

  evidenceDrawerOpen: false,
  evidenceContent: null,
  openEvidence: (timestamp, text) =>
    set({ evidenceDrawerOpen: true, evidenceContent: { timestamp, text } }),
  closeEvidence: () => set({ evidenceDrawerOpen: false, evidenceContent: null }),

  ticketDrawerOpen: false,
  ticketReason: null,
  openTicketDrawer: (reason) => set({ ticketDrawerOpen: true, ticketReason: reason }),
  closeTicketDrawer: () => set({ ticketDrawerOpen: false, ticketReason: null }),

  mobileNavOpen: false,
  toggleMobileNav: () => set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
  closeMobileNav: () => set({ mobileNavOpen: false }),

  saveCount: 0,
  incrementSaves: () => set((s) => ({ saveCount: s.saveCount + 1 })),
}));
