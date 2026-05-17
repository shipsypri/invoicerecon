'use client';

import { useMemo, useState } from 'react';
import { Upload, Filter } from 'lucide-react';
import { INVOICES } from '@/data/invoices';
import { CARRIERS } from '@/data/carriers';
import type { Invoice, CarrierCode } from '@/types';
import { countsByStatus } from '@/lib/utils';
import { StatusTabs, type TabKey } from './StatusTabs';
import { InvoiceTable } from './InvoiceTable';
import { InvoiceDrawer } from './InvoiceDrawer';
import { UploadInvoiceModal } from './UploadInvoiceModal';

export function CarrierPayables() {
  const [invoices, setInvoices] = useState<Invoice[]>(INVOICES);
  const [tab, setTab] = useState<TabKey>('review');
  const [carrierFilter, setCarrierFilter] = useState<CarrierCode | 'ALL'>('ALL');
  const [drawerInvoice, setDrawerInvoice] = useState<Invoice | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const counts = useMemo(() => countsByStatus(invoices), [invoices]);

  const filtered = useMemo(() => {
    return invoices.filter((i) => {
      if (tab !== 'all' && i.status !== tab) return false;
      if (carrierFilter !== 'ALL' && i.carrierCode !== carrierFilter) return false;
      return true;
    });
  }, [invoices, tab, carrierFilter]);

  function approve(id: string) {
    setInvoices((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'approved', aiSuggestion: 'auto-match' } : i))
    );
    setDrawerInvoice(null);
  }
  function reject(id: string) {
    setInvoices((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'rejected', aiSuggestion: 'flag' } : i))
    );
    setDrawerInvoice(null);
  }
  function createInvoice(inv: Invoice) {
    setInvoices((prev) => [inv, ...prev]);
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink-900"># Carrier Payables</h1>
            <p className="mt-1 text-sm text-ink-500">
              Manage and reconcile carrier invoices against Smartway Job #
            </p>
          </div>
          <button
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-2 text-sm font-medium text-white shadow-card hover:bg-brand-hover"
          >
            <Upload className="h-4 w-4" /> Upload Invoice
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <StatusTabs active={tab} counts={counts as Record<TabKey, number>} onChange={setTab} />
          <div className="flex items-center gap-2">
            <div className="relative">
              <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-500" />
              <select
                value={carrierFilter}
                onChange={(e) => setCarrierFilter(e.target.value as CarrierCode | 'ALL')}
                className="h-9 rounded-md border border-ink-100 bg-white pl-8 pr-3 text-sm text-ink-700 focus:border-brand focus:outline-none"
              >
                <option value="ALL">All carriers</option>
                {CARRIERS.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <InvoiceTable invoices={filtered} onSelect={setDrawerInvoice} />
        </div>

        <p className="mt-4 text-xs text-ink-500">
          Showing {filtered.length} of {invoices.length} invoice{invoices.length === 1 ? '' : 's'}.
          Job # schema: SW-YYYY-NNNNN (Smartways TMS).
        </p>
      </div>

      <InvoiceDrawer
        invoice={drawerInvoice}
        onClose={() => setDrawerInvoice(null)}
        onApprove={approve}
        onReject={reject}
      />
      <UploadInvoiceModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onCreate={createInvoice}
      />
    </div>
  );
}
