'use client';

import clsx from 'clsx';

export type TabKey = 'review' | 'approved' | 'rejected' | 'all';

const TABS: { key: TabKey; label: string; tone: string }[] = [
  { key: 'review', label: 'Review', tone: 'text-statusReview' },
  { key: 'approved', label: 'Approved', tone: 'text-statusApproved' },
  { key: 'rejected', label: 'Rejected', tone: 'text-statusRejected' },
  { key: 'all', label: 'All', tone: 'text-ink-700' },
];

export function StatusTabs({
  active,
  counts,
  onChange,
}: {
  active: TabKey;
  counts: Record<TabKey, number>;
  onChange: (k: TabKey) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-md border border-ink-100 bg-white p-1 shadow-card">
      {TABS.map((t) => {
        const isActive = active === t.key;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={clsx(
              'flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium transition',
              isActive ? 'bg-canvas text-ink-900' : 'text-ink-700 hover:bg-canvas'
            )}
          >
            <span className={isActive ? t.tone : 'text-ink-500'}>{t.label}</span>
            <span
              className={clsx(
                'rounded-full px-1.5 py-0.5 text-xs font-semibold',
                isActive ? 'bg-white text-ink-700' : 'bg-canvas text-ink-500'
              )}
            >
              {counts[t.key]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
