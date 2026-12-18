import { APP_URL } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { cn } from '@fielddesk/ui/lib/utils';

// Size of the buttons that stand alone in a section of the home page.
export const largeButton = 'h-12 rounded-xl px-6 text-base font-semibold';

// "Começar": the way to the sign-up, the same in every section of the home page (MKT-04 AC-02).
export function StartButton({ className }: { className?: string }) {
  return (
    <a href={`${APP_URL}/auth`} className={cn(buttonVariants(), largeButton, className)}>
      {t('get_started')}
    </a>
  );
}
