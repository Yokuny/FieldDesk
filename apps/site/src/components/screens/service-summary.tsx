import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { AURORA, money } from './demo-office.js';
import { Phase, smallBadge } from './phase.js';

const RESULTS = [
  { label: t('service_delivery'), value: AURORA.deadline },
  { label: t('service_phase'), value: <Phase phase="delivered" /> },
  {
    label: t('fees'),
    value: (
      <>
        {money(AURORA.feeCents)}
        <Badge variant="success" className={smallBadge}>
          {t('settled')}
        </Badge>
      </>
    ),
  },
];

// What the service of the story becomes, under the phone of the small screens, where the window does not fit.
export function ServiceSummary({ className }: { className?: string }) {
  return (
    <div className={className}>
      {RESULTS.map(({ label, value }) => (
        <div key={label} className="flex h-12 items-center justify-between gap-3 border-b text-[13px] last:border-b-0">
          <span className="text-muted-foreground">{label}</span>
          <span data-el="result" className="flex items-center gap-2 font-medium text-impact tabular-nums">
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}
