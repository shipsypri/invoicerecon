import { Invoice } from '@/types';

export function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-AU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function countsByStatus(invoices: Invoice[]) {
  return invoices.reduce(
    (acc, i) => {
      acc.all += 1;
      acc[i.status] += 1;
      return acc;
    },
    { review: 0, approved: 0, rejected: 0, all: 0 }
  );
}
