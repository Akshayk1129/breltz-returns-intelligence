import type {
  KPI, Lens, ReturnReason, SKUReturn, Ad, SampleOrder,
  ActionItem, ProductSpec, Evidence, Assumptions, ChannelReturn,
  TrajectoryPoint
} from './types';

// ─── Lenses ───────────────────────────────────────────────────
export const lenses: Lens[] = [
  {
    id: 'aditya',
    name: 'Aditya',
    role: 'CEO',
    headline: {
      '00': 'What is actually causing our margin to shrink?',
      '01': 'Where are we this Monday, and what changed?',
      '02': 'Why do people really return the Commuter?',
      '03': 'Which ads are actually profitable after returns?',
      '04': 'Can I trace one order from ad to QC grade?',
      '05': 'What would the customer see differently?',
      '06': 'What do we need to fix this quarter?',
      '07': 'How do we know this analysis is sound?',
    },
  },
  {
    id: 'sneha',
    name: 'Sneha',
    role: 'Growth',
    headline: {
      '00': 'Are our best-performing ads also our biggest return drivers?',
      '01': 'What does net ROAS look like across our campaigns?',
      '02': 'Which return reasons trace back to ad promises?',
      '03': 'Which creatives should I scale and which should I pause?',
      '04': 'Can I see attribution for a returned order?',
      '05': 'How do we stop making promises the product can\'t keep?',
      '06': 'What\'s my action list for this sprint?',
      '07': 'What data do we need to close the feedback loop?',
    },
  },
  {
    id: 'farhan',
    name: 'Farhan',
    role: 'Ops',
    headline: {
      '00': 'How much of my week goes to returns that shouldn\'t happen?',
      '01': 'What\'s the actual cost of returns to us?',
      '02': 'Are most returns defects, or expectation mismatches?',
      '03': 'Which ad-driven orders create the most reverse logistics work?',
      '04': 'Can I see the full journey of a returned order in one place?',
      '05': 'Can we intercept returns before the pickup is booked?',
      '06': 'Which operational fixes should we prioritise?',
      '07': 'What systems need to be connected?',
    },
  },
  {
    id: 'pooja',
    name: 'Pooja',
    role: 'CX',
    headline: {
      '00': 'Why do customers say they return, vs why they actually return?',
      '01': 'How many returns could have been prevented with better info?',
      '02': 'What do the tickets really say?',
      '03': 'Which creators cause the most customer confusion?',
      '04': 'Can I see a customer\'s experience end to end?',
      '05': 'What would a better return experience look like?',
      '06': 'What can CX own to reduce returns?',
      '07': 'How do we measure whether customer confusion is falling?',
    },
  },
];

// ─── KPIs ─────────────────────────────────────────────────────
export const kpis: KPI[] = [
  {
    id: 'website-return-rate',
    label: 'Website customer-initiated return rate',
    value: 21.5,
    unit: '%',
    format: 'percent',
    target: 12,
    targetLabel: 'Under 12% in 2 quarters',
    provenance: { type: 'CALL', callTimestamp: '02:56', evidence: 'CEO stated website customer-initiated returns are 21-22%.' },
    lensRelevance: ['aditya', 'sneha', 'farhan', 'pooja'],
  },
  {
    id: 'website-rto-rate',
    label: 'RTO rate (website orders)',
    value: 6,
    unit: '%',
    format: 'percent',
    provenance: { type: 'DERIVED', formula: 'RTO ~17-18% of COD orders × COD ~35% of website orders ≈ 6% of website orders', evidence: 'Derived from call figures at 02:15.' },
    lensRelevance: ['aditya', 'farhan'],
  },
  {
    id: 'contribution-margin',
    label: 'Contribution margin',
    value: 9,
    unit: '%',
    format: 'percent',
    target: 18,
    targetLabel: 'Back to 18%+',
    provenance: { type: 'CALL', callTimestamp: '01:39', evidence: 'Contribution margin fell from ~22% two years ago to ~9% now.' },
    lensRelevance: ['aditya'],
  },
  {
    id: 'reported-roas',
    label: 'Reported blended ROAS',
    value: 3.2,
    unit: 'x',
    format: 'multiplier',
    provenance: { type: 'CALL', callTimestamp: '09:28', evidence: 'Dashboard shows 3.2x blended ROAS; CEO\'s P&L disagrees.' },
    lensRelevance: ['aditya', 'sneha'],
  },
  {
    id: 'net-roas',
    label: 'Net ROAS (after returns)',
    value: 2.4,
    unit: 'x',
    format: 'multiplier',
    provenance: { type: 'ILLUSTRATIVE', evidence: 'Sample calculation adjusting for returns and handling costs.' },
    lensRelevance: ['aditya', 'sneha'],
  },
];

// ─── Channel returns ─────────────────────────────────────────
export const channelReturns: ChannelReturn[] = [
  { channel: 'Website', returnRate: 21.5, rtoRate: 6, provenance: { type: 'CALL', callTimestamp: '02:56', evidence: 'Website customer-initiated return rate 21-22%.' } },
  { channel: 'Myntra', returnRate: 31, rtoRate: 0, provenance: { type: 'CALL', callTimestamp: '12:41', evidence: 'Myntra return rate ~31%.' } },
  { channel: 'Amazon', returnRate: 13.5, rtoRate: 0, provenance: { type: 'CALL', callTimestamp: '13:11', evidence: 'Amazon return rate ~13-14%.' } },
];

// ─── Trajectory ───────────────────────────────────────────────
export const trajectoryData: TrajectoryPoint[] = [
  // Do nothing
  { quarter: 'Now', scenario: 'Do nothing', returnRate: 21.5 },
  { quarter: 'Q1', scenario: 'Do nothing', returnRate: 22.5 },
  { quarter: 'Q2', scenario: 'Do nothing', returnRate: 23.0 },
  // Fix listings and copy
  { quarter: 'Now', scenario: 'Fix listings + copy', returnRate: 21.5 },
  { quarter: 'Q1', scenario: 'Fix listings + copy', returnRate: 17.0 },
  { quarter: 'Q2', scenario: 'Fix listings + copy', returnRate: 14.5 },
  // Full loop
  { quarter: 'Now', scenario: 'Full loop', returnRate: 21.5 },
  { quarter: 'Q1', scenario: 'Full loop', returnRate: 15.0 },
  { quarter: 'Q2', scenario: 'Full loop', returnRate: 11.0 },
];

// ─── Return reasons ──────────────────────────────────────────
export const dropdownReasons: { reason: string; pct: number }[] = [
  { reason: "Didn't like the product", pct: 54 },
  { reason: 'Size issue', pct: 22 },
  { reason: 'Received damaged', pct: 10 },
  { reason: 'Wrong item received', pct: 5 },
  { reason: 'Other', pct: 9 },
];

export const classifiedReasons: ReturnReason[] = [
  { dropdown: "Didn't like the product", classified: 'Laptop does not fit', percentage: 24, provenance: { type: 'ILLUSTRATIVE', evidence: 'Reclassified from Freshdesk tickets mentioning laptop fit.' } },
  { dropdown: "Didn't like the product", classified: 'Smaller than expected / "looked bigger in the video"', percentage: 20, provenance: { type: 'ILLUSTRATIVE', evidence: 'Tickets referencing size expectation vs reality.' } },
  { dropdown: "Didn't like the product", classified: 'Colour mismatch', percentage: 14, provenance: { type: 'ILLUSTRATIVE', evidence: 'Tickets mentioning colour difference from ads or reels.' } },
  { dropdown: "Didn't like the product", classified: 'Bracketing (two colours, return one)', percentage: 13, provenance: { type: 'ILLUSTRATIVE', evidence: 'Orders with same SKU in multiple colours, one returned.' } },
  { dropdown: 'Size issue', classified: 'Misunderstanding padded compartment', percentage: 8, provenance: { type: 'ILLUSTRATIVE', evidence: 'Tickets about the zip-in sleeve vs built-in compartment change.' } },
  { dropdown: 'Received damaged', classified: 'Damaged or wrong item', percentage: 5, provenance: { type: 'CALL', callTimestamp: '06:56', evidence: 'Damaged in transit only ~4-5% of Commuter returns.' } },
  { dropdown: 'Other', classified: 'Unclear / other', percentage: 16, provenance: { type: 'ILLUSTRATIVE', evidence: 'Remaining returns with insufficient reason data.' } },
];

// ─── Sankey mappings (dropdown → classified) ─────────────────
export const sankeyFlows = [
  { from: "Didn't like the product", to: 'Laptop does not fit', value: 24 },
  { from: "Didn't like the product", to: 'Smaller than expected', value: 20 },
  { from: "Didn't like the product", to: 'Colour mismatch', value: 14 },
  { from: "Didn't like the product", to: 'Bracketing', value: 13 },
  { from: 'Size issue', to: 'Laptop does not fit', value: 6 },
  { from: 'Size issue', to: 'Misunderstanding compartment', value: 8 },
  { from: 'Size issue', to: 'Smaller than expected', value: 8 },
  { from: 'Received damaged', to: 'Damaged or wrong item', value: 5 },
  { from: 'Received damaged', to: 'Unclear / other', value: 5 },
  { from: 'Wrong item received', to: 'Damaged or wrong item', value: 5 },
  { from: 'Other', to: 'Unclear / other', value: 9 },
];

// ─── SKU returns ─────────────────────────────────────────────
export const skuReturns: SKUReturn[] = [
  {
    sku: 'Commuter 28L', colour: 'Black',
    absoluteReturns: 340, returnRate: 20,
    topReasons: [{ reason: 'Laptop does not fit', pct: 28 }, { reason: 'Smaller than expected', pct: 22 }],
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    sku: 'Commuter 28L', colour: 'Sage Green',
    absoluteReturns: 180, returnRate: 32,
    topReasons: [{ reason: 'Colour mismatch', pct: 35 }, { reason: 'Laptop does not fit', pct: 18 }],
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    sku: 'Commuter 28L', colour: 'Dusty Rose',
    absoluteReturns: 160, returnRate: 34,
    topReasons: [{ reason: 'Colour mismatch', pct: 38 }, { reason: 'Smaller than expected', pct: 16 }],
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    sku: 'Voyager 40L', colour: 'All',
    absoluteReturns: 120, returnRate: 18,
    topReasons: [{ reason: 'Smaller than expected', pct: 30 }, { reason: 'Laptop does not fit', pct: 15 }],
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    sku: 'School Bag', colour: 'All',
    absoluteReturns: 15, returnRate: 3,
    topReasons: [{ reason: 'Damaged or wrong item', pct: 40 }, { reason: 'Unclear / other', pct: 60 }],
    provenance: { type: 'ILLUSTRATIVE' },
  },
];

// ─── Ads ─────────────────────────────────────────────────────
export const ads: Ad[] = [
  {
    id: 'ad-001', name: 'Riya "What\'s in my bag" UGC', type: 'UGC video',
    sku: 'Commuter 28L', colour: 'Black', creator: 'Riya',
    spend: 4.2, reportedROAS: 5.0, customerReturnRate: 0.40, rtoRate: 0.10, netROAS: 2.5,
    flag: 'Shows a small laptop (likely 13") and a petite creator on a wide shot — bag looks larger than it is',
    action: 'Re-shoot',
    provenance: { type: 'ILLUSTRATIVE', evidence: 'Sample ad data based on call discussion at 09:53 and 10:50.' },
  },
  {
    id: 'ad-002', name: 'Agency carousel "Fits up to 16-inch"', type: 'Carousel',
    sku: 'Commuter 28L', colour: 'Black',
    spend: 3.1, reportedROAS: 4.5, customerReturnRate: 0.38, rtoRate: 0.09, netROAS: 2.4,
    flag: 'Claim says "16-inch" but spec is 15.6-inch — a 16" MacBook fits tight and strains the zip',
    action: 'Fix claim',
    provenance: { type: 'ILLUSTRATIVE', evidence: 'Based on call discussion at 10:20-10:31 about the 16-inch claim.' },
  },
  {
    id: 'ad-003', name: 'Ananya Dusty Rose reel (partnership)', type: 'Partnership ad',
    sku: 'Commuter 28L', colour: 'Dusty Rose', creator: 'Ananya',
    spend: 2.4, reportedROAS: 4.2, customerReturnRate: 0.43, rtoRate: 0.08, netROAS: 2.1,
    flag: 'Filtered golden-hour colour — Dusty Rose looks pink in the reel, more brown in reality',
    action: 'Re-shoot',
    provenance: { type: 'ILLUSTRATIVE', evidence: 'Based on call discussion at 11:06 and 11:33 about colour and reels.' },
  },
  {
    id: 'ad-004', name: 'Commuter static catalogue ad', type: 'Static',
    sku: 'Commuter 28L', colour: 'Black',
    spend: 2.0, reportedROAS: 2.6, customerReturnRate: 0.17, rtoRate: 0.06, netROAS: 2.0,
    action: 'Hold',
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    id: 'ad-005', name: 'Voyager 40L size-comparison video', type: 'Video',
    sku: 'Voyager 40L',
    spend: 1.5, reportedROAS: 3.1, customerReturnRate: 0.15, rtoRate: 0.06, netROAS: 2.45,
    action: 'Scale',
    provenance: { type: 'ILLUSTRATIVE' },
  },
  {
    id: 'ad-006', name: 'Proposed "fit check" demo video', type: 'Proposed',
    sku: 'Commuter 28L', colour: 'Black',
    spend: 1.0, reportedROAS: 3.4, customerReturnRate: 0.14, rtoRate: 0.06, netROAS: 2.7,
    action: 'Scale',
    provenance: { type: 'ILLUSTRATIVE', evidence: 'Projected performance for a 15.6" laptop, real-colour, person-for-scale video.' },
  },
];

// ─── Sample orders ───────────────────────────────────────────
export const sampleOrders: SampleOrder[] = [
  {
    id: 'BRZ-7742',
    sku: 'Commuter 28L', colour: 'Dusty Rose', channel: 'Website',
    paymentMode: 'Prepaid', discountCode: 'ANANYA15', utmSource: 'meta', utmAdId: 'ad-003',
    isRepeat: false, pincode: '560034',
    orderDate: '18 May', deliveryDate: '23 May', returnDate: '26 May',
    returnReason: { dropdown: "Didn't like the product", classified: 'Colour mismatch' },
    ticketSnippet: '"The colour is nothing like the reel. It looks more brown than rose. I expected the pink shade from Ananya\'s video."',
    qcGrade: 'A', status: 'Returned',
    flags: ['Colour mismatch', 'Creator code ANANYA15'],
    joinKeys: ['Order ID', 'Creator code ANANYA15', 'UTM ad-003'],
  },
  {
    id: 'BRZ-8891',
    sku: 'Commuter 28L', colour: 'Black + Sage Green', channel: 'Website',
    paymentMode: 'Prepaid',
    isRepeat: false, pincode: '110016',
    orderDate: '2 Jun', deliveryDate: '7 Jun', returnDate: '10 Jun',
    returnReason: { dropdown: "Didn't like the product", classified: 'Bracketing' },
    ticketSnippet: '"Returning the Sage. Keeping the Black. The green looked different from the website."',
    qcGrade: 'A', status: 'Returned',
    flags: ['Bracketing — same SKU, two colours', 'Free prepaid return'],
    joinKeys: ['Order ID', 'Multi-item match'],
  },
  {
    id: 'BRZ-9103',
    sku: 'Commuter 28L', colour: 'Black', channel: 'Website',
    paymentMode: 'COD',
    isRepeat: false, pincode: '400072',
    orderDate: '10 Jun',
    status: 'RTO',
    flags: ['RTO — refused at door', 'Source unknown — no UTM', 'WhatsApp-assisted COD'],
    joinKeys: ['Order ID'],
  },
];

// ─── Action items ────────────────────────────────────────────
export const actionItems: ActionItem[] = [
  {
    id: 'act-01', title: 'Fix Myntra Commuter listing',
    description: 'Update old photos (still showing zip-in sleeve) and correct title from 30L to 28L. Requires a ticket to Myntra category team.',
    owner: 'Sneha', effort: 'Low', impact: 'High', bucket: 'Do first', category: 'Listings',
  },
  {
    id: 'act-02', title: 'Correct "16-inch" ad copy to 15.6-inch',
    description: 'The agency carousel says "Fits up to 16-inch". Actual spec is 15.6-inch. 16" MacBook fits but tight and zip strains.',
    owner: 'Sneha', effort: 'Low', impact: 'High', bucket: 'Do first', category: 'Ads',
  },
  {
    id: 'act-04', title: 'Pass ad ID and creative ID in UTM parameters',
    description: 'Currently only ~40% of orders have UTMs. Every ad link must carry utm_source, utm_medium, utm_campaign, and a creative/ad ID.',
    owner: 'Sneha', effort: 'Low', impact: 'High', bucket: 'Do first', category: 'Data',
  },
  {
    id: 'act-03', title: 'Add height and reference-object rules to creator brief',
    description: 'Creators should show a standard 15.6" laptop, not a 13" Air. Add height/build disclosure or reference object for scale.',
    owner: 'Sneha', effort: 'Medium', impact: 'High', bucket: 'Next', category: 'Ads',
  },
  {
    id: 'act-07', title: 'Replace the return reason dropdown',
    description: 'Current dropdown has 5 vague options. Replace with a visual smart reason picker with sub-categories and guided flows.',
    owner: 'Pooja', effort: 'Medium', impact: 'High', bucket: 'Next', category: 'CX',
  },
  {
    id: 'act-09', title: 'Add owner and sign-off step for product claims',
    description: 'Ad copy currently approved on a WhatsApp group with no product team check. Add a named owner and sign-off step for claims in ads and listings.',
    owner: 'Aditya', effort: 'Medium', impact: 'High', bucket: 'Next', category: 'Process',
  },
  {
    id: 'act-06', title: 'Add mandatory source field to WhatsApp-assisted orders',
    description: 'WhatsApp-assisted COD orders have no UTM. Add a required "how did you hear about us?" field when the ops team places the order.',
    owner: 'Farhan', effort: 'Low', impact: 'Medium', bucket: 'Next', category: 'Data',
  },
  {
    id: 'act-08', title: 'Fix post-purchase survey options and add creator question',
    description: 'Survey options overlap (Instagram, Facebook, Google, YouTube, etc.). Restructure and add "which creator or video influenced you?".',
    owner: 'Pooja', effort: 'Low', impact: 'Medium', bucket: 'Next', category: 'CX',
  },
  {
    id: 'act-05', title: 'Send returns or value-adjusted conversions to Meta',
    description: 'Send order ID with the purchase event and test sending returns or value-adjusted conversions back to Meta via CAPI. Flag: confirm what Meta Conversions API supports for refunds.',
    owner: 'Hawky FDE', effort: 'High', impact: 'High', bucket: 'Later', category: 'Data',
  },
];

// ─── Product spec ────────────────────────────────────────────
export const commuterSpec: ProductSpec = {
  sku: 'Commuter 28L',
  name: 'Breltz Commuter 28L (v2)',
  laptopFit: '15.6-inch (official). 16-inch fits but tight — zip may strain.',
  litres: 28,
  colours: ['Black', 'Sage Green', 'Dusty Rose'],
  dimensions: { h: 46, w: 31, d: 19 },
  note: 'Replace with real product spec before deployment.',
};

// ─── Claims checker examples ─────────────────────────────────
export const claimsExamples = [
  {
    id: 'claim-01',
    text: 'Fits up to 16-inch laptop with ease. The spacious 30L compartment holds everything you need.',
    violations: [
      { phrase: '16-inch', rule: 'Spec says 15.6-inch. 16" MacBook fits tight, zip strains.', fix: 'Change to "Fits up to 15.6-inch laptop"' },
      { phrase: '30L', rule: 'V2 is 28L, not 30L.', fix: 'Change to "28L"' },
      { phrase: 'with ease', rule: '16" fit is tight, not easy.', fix: 'Remove or say "15.6-inch fits comfortably"' },
    ],
  },
  {
    id: 'claim-02',
    text: 'Breltz Commuter Laptop Backpack 30 Litres - Sage Green | Fits 16" Laptop',
    violations: [
      { phrase: '30 Litres', rule: 'V2 is 28L.', fix: 'Change to "28 Litres"' },
      { phrase: '16"', rule: 'Spec says 15.6-inch.', fix: 'Change to "15.6\\" Laptop"' },
    ],
  },
];

// ─── Evidence table ──────────────────────────────────────────
export const evidenceTable: Evidence[] = [
  { timestamp: '01:39', summary: 'Contribution margin fell from ~22% two years ago to ~9% now.' },
  { timestamp: '02:15', summary: 'RTO mixed into reported "30%" return rate — the number includes COD refusals and customer-initiated returns together.' },
  { timestamp: '02:56', summary: 'Customer-initiated return rate is ~21–22% on the website, ~31% on Myntra, and ~13–14% on Amazon.' },
  { timestamp: '04:11', summary: 'Scale rule: above 3x Meta-reported ROAS scale, below 1.8x for a week kill.' },
  { timestamp: '05:14', summary: 'Return reason dropdown has only 5 options ("Didn\'t like the product" picked over half the time); typical ticket text says "smaller than I expected", "my laptop doesn\'t fit properly", "it looked bigger in the video".' },
  { timestamp: '06:56', summary: '75–80% of Commuter returns are QC grade A (unused, tags intact). Damaged in transit is only 4–5%. Stricter vendor QC had no effect.' },
  { timestamp: '07:27', summary: 'Reverse pickup costs Rs 140–180 depending on pincode; ~12% of returned units go to a seconds sale at ~40% off; reverse transit takes 8–10 days.' },
  { timestamp: '07:55', summary: 'Four tabs open to follow one order: Shopify, Unicommerce, Freshdesk, Google Sheet. No returns by ad, creative, or customer type.' },
  { timestamp: '09:12', summary: 'Meta only receives the purchase event at order time and never hears about returns.' },
  { timestamp: '09:28', summary: 'Blended ROAS dashboard shows 3.2x, but the CEO\'s P&L disagrees. Attribution is 7-day click, 1-day view.' },
  { timestamp: '09:53', summary: 'Top ad is Riya\'s "what\'s in my bag" UGC — she is petite, shot wide on a phone, appears to use a small laptop (likely 13" Air).' },
  { timestamp: '10:20', summary: 'Second top ad: agency carousel with overlay "Fits up to 16-inch". This was changed in March.' },
  { timestamp: '10:31', summary: 'Official laptop fit is 15.6-inch. A 16-inch MacBook goes in but tight and the zip strains.' },
  { timestamp: '10:50', summary: 'Ticket excerpt: "I saw the girl put her laptop and lunch box, mine doesn\'t fit like that."' },
  { timestamp: '11:06', summary: 'Sage Green looks "more grey than green", Dusty Rose "more brown". Studio photos are accurate; influencer reels are filtered.' },
  { timestamp: '11:33', summary: 'Ananya\'s sunset-in-Goa Dusty Rose reel uses golden-hour lighting. This reel also runs as a partnership ad.' },
  { timestamp: '12:11–12:30', summary: 'Conversion rose about 18% after returns went free, but the effect on returns was never analysed.' },
  { timestamp: '12:41', summary: 'Myntra listing still shows OLD photos (with zip-in sleeve) and title probably still says 30 litres. Nobody owned the update.' },
  { timestamp: '13:11', summary: 'Amazon listing has ~2,400 reviews, customer photos, and a dimension image with a person. The website only has dimensions in a Specifications tab.' },
];

// ─── Default assumptions ─────────────────────────────────────
export const defaultAssumptions: Assumptions = {
  reversePickupCost: 160,
  unsellableShare: 0.12,
  unsellableDiscount: 0.40,
  avgOrderValue: 2800,
  forwardShippingCost: 80,
  returnLagDays: 14,
};

// ─── Ticket snippets for the drawer ──────────────────────────
export const ticketSnippets: Record<string, string[]> = {
  'Laptop does not fit': [
    '"My 15.6 HP just about fits but the zip feels like it will break. Definitely won\'t fit my work laptop."',
    '"I have a 16-inch MacBook Pro. The ad said it fits. It does not."',
    '"The laptop compartment is too narrow. My Dell XPS 15 goes in crooked."',
    '"Bought this for my son\'s college laptop. His Lenovo 15.6 barely fits with a sleeve on."',
  ],
  'Smaller than expected': [
    '"It looked much bigger in the video. I expected to fit my gym clothes and laptop together."',
    '"The girl in the ad put her laptop, water bottle, and lunch box. I can\'t fit all three."',
    '"Honestly smaller than my old backpack. The 28L feels like 20L."',
  ],
  'Colour mismatch': [
    '"The Sage Green is basically grey. Nothing like the photos on Instagram."',
    '"Dusty Rose? More like Dusty Brown. Returning."',
    '"Colour is way off from what Ananya showed in her Goa reel. Disappointing."',
  ],
  'Bracketing': [
    '"Ordered both colours to see which one I like. Returning the Sage."',
    '"Wanted to compare Black and Dusty Rose in person. Keeping Black."',
  ],
  'Misunderstanding compartment': [
    '"Where is the separate laptop sleeve? The old version had one."',
    '"I expected a zip-in sleeve like in the photos. This just has a padded section."',
  ],
};

// ─── Heatmap data (SKU × reason) ────────────────────────────
export const heatmapData = [
  { sku: 'Commuter 28L Black', 'Laptop fit': 28, 'Smaller than expected': 22, 'Colour mismatch': 5, 'Bracketing': 10, 'Compartment': 8, 'Damaged': 5, 'Unclear': 12 },
  { sku: 'Commuter 28L Sage', 'Laptop fit': 18, 'Smaller than expected': 12, 'Colour mismatch': 35, 'Bracketing': 15, 'Compartment': 4, 'Damaged': 3, 'Unclear': 8 },
  { sku: 'Commuter 28L Dusty Rose', 'Laptop fit': 15, 'Smaller than expected': 16, 'Colour mismatch': 38, 'Bracketing': 14, 'Compartment': 3, 'Damaged': 2, 'Unclear': 7 },
  { sku: 'Voyager 40L', 'Laptop fit': 15, 'Smaller than expected': 30, 'Colour mismatch': 5, 'Bracketing': 8, 'Compartment': 2, 'Damaged': 8, 'Unclear': 15 },
  { sku: 'School Bag', 'Laptop fit': 0, 'Smaller than expected': 0, 'Colour mismatch': 0, 'Bracketing': 0, 'Compartment': 0, 'Damaged': 0, 'Unclear': 0, lowData: true },
];
