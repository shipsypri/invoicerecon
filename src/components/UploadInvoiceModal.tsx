'use client';

import { useState } from 'react';
import { X, Upload, Sparkles, FileText } from 'lucide-react';
import { CARRIERS } from '@/data/carriers';
import type { CarrierCode, Invoice } from '@/types';

export function UploadInvoiceModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (inv: Invoice) => void;
}) {
  const [carrierCode, setCarrierCode] = useState<CarrierCode>('BNH');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('AUD');
  const [jobNumber, setJobNumber] = useState('');
  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);

  if (!open) return null;

  function reset() {
    setCarrierCode('BNH');
    setInvoiceNumber('');
    setAmount('');
    setCurrency('AUD');
    setJobNumber('');
    setFileName('');
    setParsing(false);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileName(f.name);
    // Simulate AI parsing
    setParsing(true);
    setTimeout(() => {
      // Auto-fill invoice number from filename if user hasn't typed one
      if (!invoiceNumber) {
        const guess = f.name.replace(/\.pdf$/i, '');
        setInvoiceNumber(guess);
      }
      setParsing(false);
    }, 800);
  }

  function submit() {
    if (!invoiceNumber || !amount) return;
    const id = `inv-${Date.now()}`;
    const newInv: Invoice = {
      id,
      carrierCode,
      invoiceNumber,
      invoiceDate: new Date().toISOString().slice(0, 10),
      amount: parseFloat(amount) || 0,
      currency,
      status: 'review',
      aiSuggestion: jobNumber ? 'review' : 'flag',
      aiNote: jobNumber
        ? `Pending reconciliation. Provided Job # ${jobNumber} will be matched against the Smartways TMS.`
        : 'No Job # provided on upload — please supply a Smartway Job # before reconciliation can proceed.',
      matchedCount: 0,
      totalLines: 1,
      pdfFileName: fileName || `${invoiceNumber}.pdf`,
      lines: [
        {
          jobNumber: jobNumber || 'UNKNOWN',
          description: 'Awaiting line-item parse from PDF',
          amount: parseFloat(amount) || 0,
          currency,
          matched: false,
        },
      ],
    };
    onCreate(newInv);
    reset();
    onClose();
  }

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-[2px]"
        aria-hidden
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="w-full max-w-xl rounded-xl bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
            <div>
              <h2 className="text-base font-semibold text-ink-900">Upload carrier invoice</h2>
              <p className="text-xs text-ink-500">
                We will parse the carrier, invoice #, amount, and attempt to match against your Smartway Job #s.
              </p>
            </div>
            <button
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-md text-ink-500 hover:bg-canvas"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 px-6 py-5">
            <label className="block">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-ink-500">
                Invoice PDF
              </div>
              <div className="flex items-center gap-3">
                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-ink-100 bg-canvas/40 px-4 py-6 text-sm text-ink-500 hover:border-brand hover:bg-brand-subtle/40">
                  <Upload className="h-4 w-4" />
                  {fileName ? (
                    <span className="flex items-center gap-1.5 text-ink-700">
                      <FileText className="h-4 w-4" /> {fileName}
                    </span>
                  ) : (
                    'Drop a PDF or click to browse'
                  )}
                  <input type="file" accept="application/pdf" className="hidden" onChange={handleFile} />
                </label>
              </div>
              {parsing && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-brand">
                  <Sparkles className="h-3.5 w-3.5" /> Parsing invoice with AI...
                </p>
              )}
            </label>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Carrier">
                <select
                  value={carrierCode}
                  onChange={(e) => setCarrierCode(e.target.value as CarrierCode)}
                  className="h-9 w-full rounded-md border border-ink-100 bg-white px-2 text-sm focus:border-brand focus:outline-none"
                >
                  {CARRIERS.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Invoice number">
                <input
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  placeholder="e.g. BNH-TT-2026-04901"
                  className="h-9 w-full rounded-md border border-ink-100 bg-white px-2 text-sm focus:border-brand focus:outline-none"
                />
              </Field>
              <Field label="Amount">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="h-9 w-full rounded-md border border-ink-100 bg-white px-2 text-sm focus:border-brand focus:outline-none"
                />
              </Field>
              <Field label="Currency">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="h-9 w-full rounded-md border border-ink-100 bg-white px-2 text-sm focus:border-brand focus:outline-none"
                >
                  <option>AUD</option>
                  <option>NZD</option>
                  <option>USD</option>
                  <option>EUR</option>
                  <option>SGD</option>
                </select>
              </Field>
              <div className="col-span-2">
                <Field label="Smartway Job # (optional)">
                  <input
                    value={jobNumber}
                    onChange={(e) => setJobNumber(e.target.value)}
                    placeholder="e.g. SW-2026-48211"
                    className="h-9 w-full rounded-md border border-ink-100 bg-white px-2 font-mono text-sm focus:border-brand focus:outline-none"
                  />
                </Field>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-ink-100 bg-canvas/30 px-6 py-3">
            <button
              onClick={onClose}
              className="rounded-md border border-ink-100 bg-white px-3 py-1.5 text-sm font-medium text-ink-700 hover:bg-canvas"
            >
              Cancel
            </button>
            <button
              onClick={submit}
              disabled={!invoiceNumber || !amount}
              className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              Upload invoice
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</div>
      {children}
    </label>
  );
}
