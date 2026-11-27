import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ScreenHeader } from '../components/ScreenHeader';
import { commuterSpec } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

type ReturnStep = 'pick' | 'laptop-size' | 'fit-result' | 'other-reason' | 'saved' | 'continued';
type LaptopSize = '13"' | '14"' | '15.6"' | '16"';

const reasonOptions = [
  { id: 'laptop', label: "My laptop doesn't fit", sub: 'Check sleeve & zip clearance' },
  { id: 'smaller', label: "It's smaller than I expected", sub: 'Compare 28L volume & carry' },
  { id: 'colour', label: 'Colour looks different', sub: 'Studio vs reel lighting' },
  { id: 'damaged', label: 'Damaged or wrong item', sub: 'Immediate replacement' },
  { id: 'mind', label: 'Changed my mind', sub: 'Standard return' },
];

export default function Screen05() {
  // Phone frame state
  const [step, setStep] = useState<ReturnStep>('pick');
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [laptopSize, setLaptopSize] = useState<LaptopSize>('15.6"');
  const saveCount = useAppStore((s) => s.saveCount);
  const incrementSaves = useAppStore((s) => s.incrementSaves);

  // Desktop PDP state
  const [heightCm, setHeightCm] = useState(170);
  const [pdpLaptop, setPdpLaptop] = useState<LaptopSize>('15.6"');
  const [lightingMode, setLightingMode] = useState<'studio' | 'reel'>('studio');

  const handleReasonSelect = (id: string, label: string) => {
    setSelectedReason(label);
    if (id === 'laptop') {
      setStep('laptop-size');
    } else {
      setStep('other-reason');
    }
  };

  const handleSizeSelect = (size: LaptopSize) => {
    setLaptopSize(size);
    setStep('fit-result');
  };

  const handleKeepIt = () => {
    incrementSaves();
    setStep('saved');
  };

  // Scale person SVG height linearly between 150cm and 190cm while bag stays fixed
  const personScale = 0.86 + ((heightCm - 150) / 40) * 0.28; // ~0.86 to 1.14
  const figureHeightPx = Math.round(168 * personScale);
  const figureTopY = 215 - figureHeightPx;

  const getFitCopy = (size: LaptopSize) => {
    if (size === '13"' || size === '14"') {
      return {
        tone: 'positive',
        title: `Fits comfortably (${size} laptop)`,
        body: 'The Commuter 28L built-in padded compartment holds 13" and 14" laptops with extra clearance for a charger pouch.',
      };
    }
    if (size === '15.6"') {
      return {
        tone: 'positive',
        title: 'Fits — designed spec size (15.6")',
        body: '15.6-inch is the official Commuter 28L laptop spec. Slide directly into the rear padded section, not the main pocket.',
      };
    }
    return {
      tone: 'warning',
      title: 'Tight fit — zip may strain (16")',
      body: 'A 16-inch MacBook goes in, but clearance is tight and the top zip strains on thicker 16-inch chassis. If you carry a bulky 16" workstation, exchange for Voyager 40L.',
    };
  };

  const phoneFit = getFitCopy(laptopSize);
  const pdpFit = getFitCopy(pdpLaptop);

  return (
    <div>
      <ScreenHeader
        screenId="05"
        title="Stop It Before It Ships Back"
        subtitle="Two customer-facing interventions: a pre-return fit check inside the return portal, and clear scale, laptop, and true-colour cues on the product page."
      />

      <div className="mb-6 p-3 bg-warning-light/60 border border-warning/40 text-xs font-mono text-ink flex items-center justify-between flex-wrap gap-2">
        <span>
          Placeholder dimensions, not from the call. Replace with the real spec. ({commuterSpec.dimensions.h} × {commuterSpec.dimensions.w} × {commuterSpec.dimensions.d} cm)
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
        {/* Section A: Phone Frame — Smart Return Flow */}
        <section className="xl:col-span-5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-3">
            <h2 className="font-serif text-xl text-ink">A. Pre-return nudge</h2>
            <span className="font-mono text-xs px-2 py-0.5 bg-positive-light text-positive border border-positive/30 rounded-sm">
              Saves in demo: {saveCount}
            </span>
          </div>

          {/* Phone Frame */}
          <div className="w-full max-w-[336px] rounded-[28px] border-2 border-ink bg-surface p-3 shadow-xs">
            {/* Notch */}
            <div className="w-24 h-4 bg-ink rounded-full mx-auto mb-3" />

            <div className="bg-paper rounded-[18px] border border-rule min-h-[520px] flex flex-col justify-between p-4 overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-rule text-[11px] font-mono text-ink-light">
                  <span>BRELTZ RETURNS</span>
                  {step !== 'pick' && (
                    <button
                      type="button"
                      onClick={() => setStep('pick')}
                      className="underline hover:text-ink cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="mt-3 pb-2 border-b border-rule-light">
                  <div className="text-xs font-medium text-ink">Commuter 28L · Black</div>
                  <div className="text-[11px] font-mono text-ink-light">Order #BRZ-8821</div>
                </div>

                <AnimatePresence mode="wait">
                  {step === 'pick' && (
                    <motion.div
                      key="pick"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 space-y-2"
                    >
                      <p className="font-serif text-base text-ink mb-2">
                        Why are you returning this bag?
                      </p>
                      {reasonOptions.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleReasonSelect(opt.id, opt.label)}
                          className="w-full text-left p-2.5 bg-surface border border-rule rounded hover:border-ink transition-colors flex items-center gap-3 cursor-pointer"
                        >
                          <span className="w-7 h-7 shrink-0 rounded-sm bg-paper-warm border border-rule flex items-center justify-center text-ink">
                            {opt.id === 'laptop' && (
                              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                                <rect x="2" y="3" width="12" height="8" rx="1" />
                                <path d="M1 13h14" />
                              </svg>
                            )}
                            {opt.id === 'smaller' && (
                              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                                <path d="M3 13L13 3M9 3h4v4M7 13H3V9" />
                              </svg>
                            )}
                            {opt.id === 'colour' && (
                              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                                <circle cx="6.5" cy="8" r="3.5" fill="#8B9E82" />
                                <circle cx="10.5" cy="8" r="3.5" fill="#C4918A" />
                              </svg>
                            )}
                            {opt.id === 'damaged' && (
                              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                                <path d="M8 2L14 13H2L8 2zM8 6.5v3M8 11.2v.3" />
                              </svg>
                            )}
                            {opt.id === 'mind' && (
                              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                                <circle cx="8" cy="8" r="5.5" />
                                <path d="M5.5 8h5" />
                              </svg>
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-medium text-ink">{opt.label}</span>
                            <span className="block text-[10px] text-ink-light">{opt.sub}</span>
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {step === 'laptop-size' && (
                    <motion.div
                      key="laptop-size"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 space-y-3"
                    >
                      <h3 className="font-serif text-lg text-ink">Let’s check the fit</h3>
                      <p className="text-xs text-ink-light">
                        What screen size is your laptop?
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {(['13"', '14"', '15.6"', '16"'] as LaptopSize[]).map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => handleSizeSelect(sz)}
                            className="py-3 bg-surface border border-rule rounded font-mono text-sm text-ink hover:border-ink hover:bg-paper-warm cursor-pointer"
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 'fit-result' && (
                    <motion.div
                      key="fit-result"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 space-y-3"
                    >
                      <div
                        className={`p-3 rounded border text-xs ${
                          phoneFit.tone === 'positive'
                            ? 'bg-positive-light border-positive/40 text-ink'
                            : 'bg-warning-light border-warning/50 text-ink'
                        }`}
                      >
                        <div className="font-semibold mb-1">{phoneFit.title}</div>
                        <p className="text-ink-light leading-relaxed">{phoneFit.body}</p>
                      </div>

                      {/* Padded compartment custom SVG diagram */}
                      <div className="p-3 bg-surface border border-rule rounded">
                        <div className="font-mono text-[10px] uppercase text-ink-light mb-2">
                          Use the padded compartment like this
                        </div>
                        <svg viewBox="0 0 220 96" className="w-full h-auto" role="img" aria-label="Cross-section diagram showing laptop entering the rear built-in padded compartment rather than the main pocket">
                          {/* Bag outer shell */}
                          <rect x="18" y="10" width="108" height="76" rx="8" fill="#EDE8DC" stroke="#1B1B18" strokeWidth="1.4" />
                          {/* Rear padded divider */}
                          <rect x="26" y="16" width="26" height="64" rx="3" fill="#E8EDE5" stroke="#3D7A47" strokeWidth="1.4" />
                          {/* Laptop inside rear compartment */}
                          <rect x="33" y="22" width="12" height="52" rx="1.5" fill="#1B1B18" />
                          {/* Main space */}
                          <rect x="58" y="18" width="60" height="60" rx="4" fill="#FDFBF7" stroke="#D4D0C8" strokeDasharray="3 2" />
                          <text x="88" y="51" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#6B6B63">
                            Main 28L
                          </text>
                          <text x="140" y="34" fontSize="9.5" fontFamily="DM Sans, sans-serif" fill="#3D7A47" fontWeight="600">
                            Built-in rear sleeve
                          </text>
                          <text x="140" y="48" fontSize="8.5" fontFamily="DM Sans, sans-serif" fill="#6B6B63">
                            (replaces v1 zip-in sleeve)
                          </text>
                        </svg>
                      </div>

                      <div className="space-y-2 pt-1">
                        <button
                          type="button"
                          onClick={handleKeepIt}
                          className="w-full py-2.5 bg-positive text-surface text-xs font-mono rounded hover:opacity-95 cursor-pointer"
                        >
                          That helps, keep it
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep('continued')}
                          className="w-full py-2 bg-surface border border-rule text-xs font-mono text-ink-light rounded hover:text-ink cursor-pointer"
                        >
                          Continue return
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'other-reason' && (
                    <motion.div
                      key="other"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="mt-4 space-y-3"
                    >
                      <div className="font-mono text-[10px] uppercase text-accent">
                        Structured tag captured
                      </div>
                      <h3 className="font-serif text-lg text-ink">{selectedReason}</h3>
                      <p className="text-xs text-ink-light leading-relaxed">
                        This replaces “Didn’t like the product” and writes a structured classification straight to Unicommerce and the creative report.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep('continued')}
                        className="w-full py-2 bg-ink text-surface text-xs font-mono rounded cursor-pointer"
                      >
                        Confirm &amp; schedule pickup
                      </button>
                    </motion.div>
                  )}

                  {step === 'saved' && (
                    <motion.div
                      key="saved"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 p-4 bg-positive-light border border-positive/40 rounded text-center space-y-2"
                    >
                      <div className="font-mono text-xs uppercase text-positive font-semibold">
                        Return prevented · Saved
                      </div>
                      <p className="text-xs text-ink leading-relaxed">
                        Customer kept the bag. Saved reverse pickup (₹160) + QC/repack + potential seconds markdown.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep('pick')}
                        className="mt-2 px-3 py-1 text-xs font-mono border border-positive text-positive rounded cursor-pointer"
                      >
                        Run another check
                      </button>
                    </motion.div>
                  )}

                  {step === 'continued' && (
                    <motion.div
                      key="continued"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-6 p-4 bg-surface border border-rule rounded space-y-2"
                    >
                      <div className="font-mono text-xs uppercase text-ink-light">
                        Pickup booked · Reason logged
                      </div>
                      <p className="text-xs text-ink leading-relaxed">
                        Reason “{selectedReason}” ({laptopSize}) joined to Order #BRZ-8821 and its originating Meta ad ID.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep('pick')}
                        className="mt-2 px-3 py-1 text-xs font-mono border border-rule text-ink rounded cursor-pointer"
                      >
                        Start over
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="pt-3 border-t border-rule-light flex items-center justify-between text-[11px] font-mono text-ink-light">
                <span>Pre-return save counter</span>
                <span className="font-semibold text-positive">{saveCount} saved</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section B: Desktop Frame — Product Page Improvements */}
        <section className="xl:col-span-7">
          <h2 className="font-serif text-xl text-ink mb-3">
            B. Product page clarity (website PDP)
          </h2>

          <div className="bg-surface border border-ink rounded-sm overflow-hidden">
            {/* Fake browser bar */}
            <div className="flex items-center gap-3 px-4 py-2.5 bg-paper-warm border-b border-rule">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-ink-faint" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink-faint" />
                <span className="w-2.5 h-2.5 rounded-full bg-ink-faint" />
              </div>
              <div className="flex-1 bg-surface border border-rule rounded px-3 py-1 font-mono text-xs text-ink-light truncate">
                breltz.in/products/commuter-28l
              </div>
            </div>

            <div className="p-5 md:p-6 space-y-8">
              {/* 1. Height Scaler ("See it on you") */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pb-6 border-b border-rule-light">
                <div className="sm:col-span-6 space-y-3">
                  <div className="font-mono text-[11px] uppercase text-ink-light">
                    1. Scale reference (replaces hidden cm tab)
                  </div>
                  <h3 className="font-serif text-lg text-ink">See it on you</h3>
                  <p className="text-xs text-ink-light leading-relaxed">
                    Wide-angle creator shots make the 28L look larger on petite builds. Drag height to see the fixed bag size on your frame.
                  </p>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span>Person height</span>
                      <span className="font-semibold text-ink">{heightCm} cm</span>
                    </div>
                    <input
                      type="range"
                      min={150}
                      max={190}
                      step={2}
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      aria-label="Person height in centimetres"
                      className="w-full accent-ink cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-ink-faint">
                      <span>150 cm (4&apos;11&quot;)</span>
                      <span>190 cm (6&apos;3&quot;)</span>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-6 bg-paper border border-rule p-3 flex justify-center">
                  <svg
                    viewBox="0 0 220 230"
                    className="w-full max-w-[220px] h-auto"
                    role="img"
                    aria-label={`Scale illustration comparing a fixed Commuter 28L backpack against a ${heightCm} centimetre person`}
                  >
                    {/* Ground line */}
                    <line x1="20" y1="215" x2="200" y2="215" stroke="#D4D0C8" strokeWidth="1" />

                    {/* Scaled person silhouette (side/back carry) */}
                    <g stroke="#1B1B18" strokeWidth="2" fill="none" strokeLinecap="round">
                      {/* Head */}
                      <circle cx="96" cy={figureTopY + 14} r={12 * personScale} fill="#EDE8DC" />
                      {/* Torso */}
                      <line
                        x1="96"
                        y1={figureTopY + 26 * personScale}
                        x2="96"
                        y2={figureTopY + 96 * personScale}
                      />
                      {/* Legs */}
                      <line
                        x1="96"
                        y1={figureTopY + 96 * personScale}
                        x2="84"
                        y2="215"
                      />
                      <line
                        x1="96"
                        y1={figureTopY + 96 * personScale}
                        x2="108"
                        y2="215"
                      />
                      {/* Arm */}
                      <line
                        x1="96"
                        y1={figureTopY + 38 * personScale}
                        x2="78"
                        y2={figureTopY + 78 * personScale}
                      />
                    </g>

                    {/* Fixed-size Commuter 28L bag on back */}
                    <g
                      transform={`translate(103, ${
                        figureTopY + 32 * personScale
                      })`}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="32"
                        height="48"
                        rx="5"
                        fill="#8B9E82"
                        stroke="#1B1B18"
                        strokeWidth="1.5"
                      />
                      <line x1="0" y1="14" x2="32" y2="14" stroke="#1B1B18" strokeWidth="1" />
                      <text
                        x="38"
                        y="26"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#1B1B18"
                      >
                        {commuterSpec.dimensions.h}×{commuterSpec.dimensions.w} cm*
                      </text>
                    </g>

                    <text
                      x="30"
                      y={figureTopY + 18}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fill="#6B6B63"
                    >
                      {heightCm} cm
                    </text>
                  </svg>
                </div>
              </div>

              {/* 2. Inline Laptop Fit Checker */}
              <div className="pb-6 border-b border-rule-light space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-light">
                      2. Honest laptop fit check
                    </div>
                    <h3 className="font-serif text-lg text-ink">Will my laptop fit?</h3>
                  </div>
                  <div className="flex gap-1.5">
                    {(['13"', '14"', '15.6"', '16"'] as LaptopSize[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setPdpLaptop(sz)}
                        className={`px-2.5 py-1 text-xs font-mono border rounded-sm cursor-pointer ${
                          pdpLaptop === sz
                            ? 'bg-ink text-surface border-ink'
                            : 'bg-paper text-ink border-rule hover:border-ink'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  className={`p-3 rounded-sm border text-xs ${
                    pdpFit.tone === 'positive'
                      ? 'bg-positive-light/70 border-positive/30 text-ink'
                      : 'bg-warning-light border-warning/40 text-ink'
                  }`}
                >
                  <strong className="font-medium">{pdpFit.title}:</strong>{' '}
                  <span className="text-ink-light">{pdpFit.body}</span>
                </div>
              </div>

              {/* 3. Studio vs Reel Colour Toggle */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase text-ink-light">
                      3. Colour truth check
                    </div>
                    <h3 className="font-serif text-lg text-ink">
                      Studio lighting vs creator reels
                    </h3>
                  </div>

                  <div className="inline-flex border border-rule rounded-sm p-0.5 bg-paper">
                    <button
                      type="button"
                      onClick={() => setLightingMode('studio')}
                      className={`px-2.5 py-1 text-xs font-mono rounded-sm cursor-pointer ${
                        lightingMode === 'studio'
                          ? 'bg-ink text-surface'
                          : 'text-ink-light hover:text-ink'
                      }`}
                    >
                      Studio (true colour)
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightingMode('reel')}
                      className={`px-2.5 py-1 text-xs font-mono rounded-sm cursor-pointer ${
                        lightingMode === 'reel'
                          ? 'bg-accent text-surface'
                          : 'text-ink-light hover:text-ink'
                      }`}
                    >
                      As seen in creator reel
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-4 p-3 bg-paper border border-rule">
                    <div
                      className="w-16 h-16 shrink-0 rounded-sm border border-ink/20 transition-colors duration-200"
                      style={{
                        backgroundColor: lightingMode === 'studio' ? '#8A9387' : '#65A36E',
                      }}
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-ink">Sage Green</div>
                      <div className="text-ink-light mt-0.5">
                        {lightingMode === 'studio'
                          ? 'True finish: muted grey-green slate.'
                          : 'Filtered reel look: appears brighter mint-green.'}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 bg-paper border border-rule">
                    <div
                      className="w-16 h-16 shrink-0 rounded-sm border border-ink/20 transition-colors duration-200"
                      style={{
                        backgroundColor: lightingMode === 'studio' ? '#A68780' : '#E39D99',
                      }}
                    />
                    <div className="text-xs">
                      <div className="font-semibold text-ink">Dusty Rose</div>
                      <div className="text-ink-light mt-0.5">
                        {lightingMode === 'studio'
                          ? 'True finish: earthy muted rose-brown.'
                          : 'Golden-hour reel look (e.g. Goa sunset): appears warm pink.'}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] font-mono text-ink-light">
                  Note: Creator lighting and phone filters shift warm/green tones. Studio photos show the actual fabric finish.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
