'use client';

import { MoreHorizontal } from 'lucide-react';
import type { Invoice } from '@/types';
import { CARRIER_BY_CODE } from '@/data/carriers';
import { AiSuggestionBadge } from './AiSuggestionBadge';
import { formatCurrency, formatDate } from '@/lib/utils';

export function InvoiceTable({
  invoices,
  onSelect,
}: {
  invoices: Invoice[];
  onSelect: (inv: Invoice) => void;
}) {
  if (invoices.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-ink-100 bg-white p-12 text-center text-sm text-ink-500">
        No invoices match the current filter.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-ink-100 bg-white shadow-card">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink-100 bg-canvas/60 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
            <th className="px-4 py-3">Carrier Name</th>
            <th className="px-4 py-3">Invoice Number</th>
            <th className="px-4 py-3">Invoice Date</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3">AI Suggestion</th>
            <th className="px-4 py-3">Summary</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => {
            const carrier = CARRIER_BY_CODE[inv.carrierCode];
            return (
              <tr
                key={inv.id}
                onClick={() => onSelect(inv)}
                className="cursor-pointer border-b border-ink-100 last:border-0 hover:bg-canvas/40"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded bg-brand-subtle text-[11px] font-bold text-brand">
                      {inv.carrierCode}
                    </span>
                    <div>
                      <div className="font-semibold text-ink-900">{carrier?.name ?? inv.carrierCode}</div>
                      <div className="text-xs text-ink-500">{carrier?.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-ink-700">{inv.invoiceNumber}</td>
                <td className="px-4 py-3 text-ink-700">{formatDate(inv.invoiceDate)}</td>
                <td className="px-4 py-3 text-right font-semibold text-ink-900">
                  {formatCurrency(inv.amount, inv.currency)}
                </td>
                <td className="px-4 py-3">
                  <AiSuggestionBadge value={inv.aiSuggestion} />
                </td>
                <td className="px-4 py-3 text-ink-700">
                  <span className="font-medium">{inv.matchedCount} matched</span>
                  <span className="text-ink-500"> / {inv.totalLines} lines</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(inv);
                    }}
                    className="rounded-md p-1.5 text-ink-500 hover:bg-canvas hover:text-ink-900"
                    aria-label="Actions"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
