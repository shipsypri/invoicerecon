import type { Carrier } from '@/types';

// Smartways Freight Partner Network — sourced from Smartways disco notes, section 2.2.
export const CARRIERS: Carrier[] = [
  {
    code: 'BNH',
    name: 'B&H (BNH)',
    role: 'Freight Forwarder + AU Customs Broker',
    service: 'Trans-Tasman Next Flight Out (NFO), all origins',
  },
  {
    code: 'JAS',
    name: 'JAS Worldwide',
    role: 'Freight Forwarder + AU Customs Broker',
    service: 'AU exports ex SYD/MEL/BNE/ADL/PER (Premium); AU Import Customs Clearance',
  },
  {
    code: 'FLW',
    name: 'Fliway NZ',
    role: 'Freight Forwarder + NZ Customs Broker',
    service: 'NZ exports ex AKL/CHC/WLG (Premium); NZ Import Customs Clearance',
  },
  {
    code: 'UPS',
    name: 'UPS',
    role: 'Integrator',
    service: 'International Standards — all AU/NZ origins and overseas locations',
  },
  {
    code: 'GAN',
    name: 'GAN Partners',
    role: 'Global Agent Network',
    service: 'Premium Service ROW Ground Operations, collections and deliveries',
  },
  {
    code: 'SMC',
    name: 'Smartways Medical Couriers',
    role: 'Internal last-mile network',
    service: 'AU/NZ depot last-mile handover, MDT-scanned',
  },
];

export const CARRIER_BY_CODE: Record<string, Carrier> = CARRIERS.reduce(
  (acc, c) => ({ ...acc, [c.code]: c }),
  {}
);
