export type CarrierCode = 'BNH' | 'JAS' | 'FLW' | 'UPS' | 'GAN' | 'SMC';

export interface Carrier {
  code: CarrierCode;
  name: string;
  role: string;
  service: string;
}

export type InvoiceStatus = 'review' | 'approved' | 'rejected';
export type AiSuggestion = 'auto-match' | 'review' | 'flag';

export interface InvoiceLine {
  jobNumber: string;
  description: string;
  amount: number;
  currency: string;
  matched: boolean;
  variance?: number;
}

export interface Invoice {
  id: string;
  carrierCode: CarrierCode;
  invoiceNumber: string;
  invoiceDate: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  aiSuggestion: AiSuggestion;
  aiNote: string;
  matchedCount: number;
  totalLines: number;
  origin?: string;
  destination?: string;
  serviceType?: string;
  lines: InvoiceLine[];
  pdfFileName: string;
}

export interface DriveFile {
  name: string;
  sizeKb: number;
  uploadedAt: string;
}
