import { APP_URL } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { Button } from '@fielddesk/ui/components/button';
import { Brand } from './brand.js';

// Top bar of every page: the brand, Entrar and Começar. Both lead to the access screen of the app, where the
// sign-up starts from the e-mail (AD-381).
export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
      <Brand />
      <nav className="flex items-center gap-2">
        <Button variant="ghost" render={<a href={`${APP_URL}/auth`} />}>
          {t('sign_in')}
        </Button>
        <Button render={<a href={`${APP_URL}/auth`} />}>{t('get_started')}</Button>
      </nav>
    </header>
  );
}
