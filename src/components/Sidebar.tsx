'use client';

import { FileText, FolderOpen, LayoutDashboard, Settings, Truck, Receipt } from 'lucide-react';
import { DRIVE_FILES } from '@/data/invoices';

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-ink-100 bg-white md:flex md:flex-col">
      <nav className="flex flex-col gap-1 p-3">
        <NavItem icon={<LayoutDashboard className="h-4 w-4" />} label="Dashboard" />
        <NavItem icon={<Receipt className="h-4 w-4" />} label="Carrier Payables" active />
        <NavItem icon={<Truck className="h-4 w-4" />} label="Carriers" />
        <NavItem icon={<FileText className="h-4 w-4" />} label="Job Ledger" />
        <NavItem icon={<Settings className="h-4 w-4" />} label="Settings" />
      </nav>

      <div className="mx-3 my-4 h-px bg-ink-100" />

      <div className="px-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
          <FolderOpen className="h-4 w-4" /> Drive
        </div>
      </div>

      <DriveSection title="Payout Files" files={DRIVE_FILES.payout} empty="No payout files found." />
      <DriveSection title="Invoice PDFs" files={DRIVE_FILES.pdfs} empty="No invoice PDFs found." />
    </aside>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition ${
        active ? 'bg-brand-subtle text-brand' : 'text-ink-700 hover:bg-canvas'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function DriveSection({
  title,
  files,
  empty,
}: {
  title: string;
  files: { name: string; sizeKb: number }[];
  empty: string;
}) {
  return (
    <div className="px-4 pb-4">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-semibold text-ink-700">{title}</span>
        <button className="text-xs font-medium text-brand hover:underline">Upload</button>
      </div>
      {files.length === 0 ? (
        <p className="text-xs text-ink-500">{empty}</p>
      ) : (
        <ul className="space-y-1">
          {files.map((f) => (
            <li
              key={f.name}
              className="flex items-center justify-between rounded-md px-2 py-1.5 text-xs text-ink-700 hover:bg-canvas"
            >
              <span className="flex items-center gap-1.5 truncate">
                <FileText className="h-3.5 w-3.5 shrink-0 text-ink-500" />
                <span className="truncate">{f.name}</span>
              </span>
              <span className="ml-2 shrink-0 text-ink-500">{f.sizeKb}KB</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
