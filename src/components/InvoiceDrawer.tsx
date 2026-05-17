'use client';

import { X, FileText, Sparkles, CheckCircle2, XCircle, Download } from 'lucide-react';
import type { Invoice } from '@/types';
import { CARRIER_BY_CODE } from '@/data/carriers';
import { AiSuggestionBadge } from './AiSuggestionBadge';
import { formatCurrency, formatDate } from '@/lib/utils';
import clsx from 'clsx';

export function InvoiceDrawer({
  invoice,
  onClose,
  onApprove,
  onReject,
}: {
  invoice: Invoice | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}) {
  if (!invoice) return null;
  const carrier = CARRIER_BY_CODE[invoice.carrierCode];

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink-900/30 backdrop-blur-[2px]"
        aria-hidden
      />
      <aside className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-[640px] flex-col bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-ink-100 px-6 py-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              {carrier?.name}
            </div>
            <div className="font-mono text-base font-semibold text-ink-900">
              {invoice.invoiceNumber}
            </div>
            <div className="mt-1 text-xs text-ink-500">
              {formatDate(invoice.invoiceDate)} &middot; {invoice.serviceType ?? 'General'} &middot;{' '}
              {invoice.origin} -&gt; {invoice.destination}
            </div>
          </div>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-md text-ink-500 hover:bg-canvas"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-3 gap-3 rounded-lg border border-ink-100 bg-canvas/40 p-4">
            <Metric label="Invoice total" value={formatCurrency(invoice.amount, invoice.currency)} />
            <Metric label="Matched lines" value={`${invoice.matchedCount} / ${invoice.totalLines}`} />
            <Metric
              label="AI Suggestion"
              value={<AiSuggestionBadge value={invoice.aiSuggestion} />}
            />
          </div>

          <section className="mt-5">
            <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink-900">
              <Sparkles className="h-4 w-4 text-brand" /> Reconciliation note
            </h3>
            <p className="rounded-md border border-ink-100 bg-brand-subtle/40 p-3 text-sm leading-relaxed text-ink-700">
              {invoice.aiNote}
            </p>
          </section>

          <section className="mt-6">
            <h3 className="mb-2 text-sm font-semibold text-ink-900">Line items vs Smartway Job #</h3>
            <div className="overflow-hidden rounded-lg border border-ink-100">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-100 bg-canvas/60 text-left text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                    <th className="px-3 py-2">Job #</th>
                    <th className="px-3 py-2">Description</th>
                    <th className="px-3 py-2 text-right">Amount</th>
                    <th className="px-3 py-2">Match</th>
                  </tr>
                </thead>
                <tbody>
                  {invoice.lines.map((line, idx) => (
                    <tr key={idx} className="border-b border-ink-100 last:border-0">
                      <td className="px-3 py-2 font-mono text-xs text-ink-700">{line.jobNumber}</td>
                      <td className="px-3 py-2 text-ink-700">{line.description}</td>
                      <td className="px-3 py-2 text-right font-medium text-ink-900">
                        {formatCurrency(line.amount, line.currency)}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={clsx(
                            'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                            line.matched
                              ? 'bg-emerald-50 text-statusApproved'
                              : 'bg-red-50 text-statusRejected'
                          )}
                        >
                          {line.matched ? 'Matched' : 'Unmatched'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6">
            <h3 className="mb-2 text-sm font-semibold text-ink-900">Source document</h3>
            <button className="flex w-full items-center justify-between rounded-md border border-ink-100 px-3 py-2 text-sm text-ink-700 hover:bg-canvas">
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-ink-500" /> {invoice.pdfFileName}
              </span>
              <Download className="h-4 w-4 text-ink-500" />
            </button>
          </section>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-ink-100 bg-canvas/30 px-6 py-3">
          <button
            onClick={() => onReject(invoice.id)}
            className="inline-flex items-center gap-1.5 rounded-md border border-ink-100 bg-white px-3 py-1.5 text-sm font-medium text-statusRejected hover:bg-red-50"
          >
            <XCircle className="h-4 w-4" /> Reject
          </button>
          <button
            onClick={() => onApprove(invoice.id)}
            className="inline-flex items-center gap-1.5 rounded-md bg-statusApproved px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" /> Approve
          </button>
        </div>
      </aside>
    </>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-ink-900">{value}</div>
    </div>
  );
}
