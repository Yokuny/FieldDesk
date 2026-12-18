import { APP_URL } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { cn } from '@fielddesk/ui/lib/utils';

// Buttons that stand alone in a section of the home page: they answer at the press, before the page changes.
export const largeButton =
  'h-11 rounded-lg px-5 text-[15px] transition-[scale,background-color] duration-100 active:scale-[0.98]';

// "Começar": the way to the sign-up, the same in every section of the home page (MKT-04 AC-02).
export function StartButton({ className }: { className?: string }) {
  return (
    <a href={`${APP_URL}/auth`} className={cn(buttonVariants(), largeButton, className)}>
      {t('get_started')}
    </a>
  );
}
