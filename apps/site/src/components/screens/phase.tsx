import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { cn } from '@fielddesk/ui/lib/utils';
import type { DemoService } from './demo-office.js';

// Size of a badge in the small screens of the home page.
export const smallBadge = 'h-5 px-1.5 py-0 text-[11px]';

// Phase of a service with the green badge of the services list of the app.
export function Phase({
  phase,
  className,
  ...props
}: { phase: DemoService['phase'] } & Omit<React.ComponentProps<typeof Badge>, 'children'>) {
  return (
    <Badge variant="success" className={cn(smallBadge, className)} {...props}>
      {t(phase)}
    </Badge>
  );
}
