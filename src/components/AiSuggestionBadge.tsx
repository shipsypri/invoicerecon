'use client';

import clsx from 'clsx';
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import type { AiSuggestion } from '@/types';

const MAP: Record<AiSuggestion, { label: string; tone: string; icon: React.ReactNode }> = {
  'auto-match': {
    label: 'Auto-match',
    tone: 'bg-emerald-50 text-statusApproved border border-emerald-200',
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
  review: {
    label: 'Review',
    tone: 'bg-amber-50 text-statusReview border border-amber-200',
    icon: <Clock className="h-3.5 w-3.5" />,
  },
  flag: {
    label: 'Flag',
    tone: 'bg-red-50 text-statusRejected border border-red-200',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
};

export function AiSuggestionBadge({ value }: { value: AiSuggestion }) {
  const cfg = MAP[value];
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
        cfg.tone
      )}
    >
      {cfg.icon} {cfg.label}
    </span>
  );
}
