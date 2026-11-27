// === Types for the Breltz Returns Intelligence prototype ===

export type Provenance = 'CALL' | 'DERIVED' | 'ILLUSTRATIVE' | 'ASSUMPTION';

export interface ProvenanceInfo {
  type: Provenance;
  callTimestamp?: string;
  formula?: string;
  evidence?: string;
}

export interface KPI {
  id: string;
  label: string;
  value: number;
  unit: string;
  format?: 'percent' | 'currency' | 'multiplier' | 'number';
  target?: number;
  targetLabel?: string;
  provenance: ProvenanceInfo;
  lensRelevance: LensId[];
}

export type LensId = 'aditya' | 'sneha' | 'farhan' | 'pooja';

export interface Lens {
  id: LensId;
  name: string;
  role: string;
  headline: Record<string, string>; // screenId -> headline question
}

export interface ReturnReason {
  dropdown: string;
  classified: string;
  percentage: number;
  provenance: ProvenanceInfo;
}

export interface SKUReturn {
  sku: string;
  colour: string;
  absoluteReturns: number;
  returnRate: number;
  topReasons: { reason: string; pct: number }[];
  provenance: ProvenanceInfo;
}

export interface Ad {
  id: string;
  name: string;
  type: 'UGC video' | 'Carousel' | 'Partnership ad' | 'Static' | 'Video' | 'Proposed';
  sku: string;
  colour?: string;
  creator?: string;
  spend: number; // in lakhs
  reportedROAS: number;
  customerReturnRate: number;
  rtoRate: number;
  netROAS: number;
  flag?: string;
  action: 'Scale' | 'Fix claim' | 'Re-shoot' | 'Hold' | 'Pause';
  provenance: ProvenanceInfo;
}

export interface SampleOrder {
  id: string;
  sku: string;
  colour: string;
  channel: string;
  paymentMode: 'Prepaid' | 'COD';
  discountCode?: string;
  utmSource?: string;
  utmAdId?: string;
  isRepeat: boolean;
  pincode: string;
  orderDate: string;
  deliveryDate?: string;
  returnDate?: string;
  returnReason?: { dropdown: string; classified: string };
  ticketSnippet?: string;
  qcGrade?: string;
  status: 'Delivered' | 'Returned' | 'RTO' | 'In Transit';
  flags: string[];
  joinKeys: string[];
}

export interface ActionItem {
  id: string;
  title: string;
  description: string;
  owner: string;
  effort: 'Low' | 'Medium' | 'High';
  impact: 'Low' | 'Medium' | 'High';
  bucket: 'Do first' | 'Next' | 'Later';
  done?: boolean;
  category: 'Listings' | 'Ads' | 'Data' | 'CX' | 'Process';
}

export interface ProductSpec {
  sku: string;
  name: string;
  laptopFit: string;
  litres: number;
  colours: string[];
  dimensions: { h: number; w: number; d: number };
  note: string;
}

export interface Evidence {
  timestamp: string;
  summary: string;
  detail?: string;
}

export interface Assumptions {
  reversePickupCost: number; // Rs 140-180
  unsellableShare: number;   // 12%
  unsellableDiscount: number; // 40%
  avgOrderValue: number;     // user-set
  forwardShippingCost: number; // user-set
  returnLagDays: number;     // 7, 14, 21
}

export interface ChannelReturn {
  channel: string;
  returnRate: number;
  rtoRate: number;
  provenance: ProvenanceInfo;
}

export interface TrajectoryPoint {
  quarter: string;
  scenario: string;
  returnRate: number;
}
