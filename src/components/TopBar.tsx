'use client';

import { Search, Bell } from 'lucide-react';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-ink-100 bg-white px-6">
      <div className="flex items-center gap-3">
        <span className="text-xl font-bold tracking-tight text-ink-900">
          <span className="text-brand">&gt;</span> Shipsy
        </span>
        <span className="h-5 w-px bg-ink-100" />
        <span className="text-sm font-medium text-ink-700">Invoice Reconciliation</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            placeholder="Search Job # or invoice..."
            className="h-9 w-72 rounded-md border border-ink-100 bg-canvas pl-9 pr-3 text-sm placeholder:text-ink-500 focus:border-brand focus:outline-none"
          />
        </div>
        <button
          className="grid h-9 w-9 place-items-center rounded-md text-ink-500 hover:bg-canvas"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
        <div className="grid h-8 w-8 place-items-center rounded-full bg-brand text-xs font-semibold text-white">
          AD
        </div>
      </div>
    </header>
  );
}
