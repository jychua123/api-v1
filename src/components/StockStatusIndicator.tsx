import { StockStatus } from '../data/simplygoData';

interface StockStatusIndicatorProps {
  status: StockStatus;
  detail?: string;
  compact?: boolean;
}

const STATUS_STYLES: Record<
  StockStatus,
  {
    label: string;
    dotClass: string;
    boxClass: string;
    textClass: string;
  }
> = {
  available: {
    label: 'Available',
    dotClass: 'bg-emerald-600',
    boxClass: 'bg-emerald-50 border-emerald-300',
    textClass: 'text-emerald-900',
  },
  low: {
    label: 'Running Low',
    dotClass: 'bg-amber-600',
    boxClass: 'bg-amber-100/85 border-amber-300',
    textClass: 'text-amber-950',
  },
  'sold-out': {
    label: 'Sold Out',
    dotClass: 'bg-red-600',
    boxClass: 'bg-red-50 border-red-200',
    textClass: 'text-red-900',
  },
};

export function StockStatusIndicator({
  status,
  detail,
  compact = false,
}: StockStatusIndicatorProps) {
  const style = STATUS_STYLES[status];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-lg border ${style.boxClass} ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
      }`}
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${style.dotClass}`}
        aria-hidden="true"
      />
      <span className={`font-bold whitespace-nowrap ${style.textClass}`}>
        {style.label}
      </span>
      {detail && (
        <span className={`truncate font-medium ${style.textClass} opacity-90`}>
          · {detail}
        </span>
      )}
    </div>
  );
}

export function StockStatusLegend() {
  return (
    <div
      className="flex flex-wrap items-center gap-3 text-xs text-slate-600"
      aria-label="Ticket Office Stock Status Legend"
    >
      <span className="font-semibold text-[#142333]">
        Ticket Office Stock:
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span
          className="w-2.5 h-2.5 rounded-full bg-emerald-600"
          aria-hidden="true"
        />
        <span className="font-semibold text-emerald-900">Available</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span
          className="w-2.5 h-2.5 rounded-full bg-amber-600"
          aria-hidden="true"
        />
        <span className="font-semibold text-amber-950">Running Low</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span
          className="w-2.5 h-2.5 rounded-full bg-red-600"
          aria-hidden="true"
        />
        <span className="font-semibold text-red-900">Sold Out</span>
      </span>
    </div>
  );
}
