import { APP_URL } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { Button, buttonVariants } from '@fielddesk/ui/components/button';
import { Popover, PopoverContent, PopoverTrigger } from '@fielddesk/ui/components/popover';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@fielddesk/ui/components/sheet';
import { cn } from '@fielddesk/ui/lib/utils';
import { ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Brand } from '../brand.js';
import { FEATURES, MODULE_PLANS } from './features.js';
import { largeButton } from './start-button.js';

const LINKS = [
  { href: '#plans', label: t('plans') },
  { href: '#security', label: t('security') },
  { href: '/news', label: t('news') },
  { href: '/support', label: t('support') },
];
const link = buttonVariants({ variant: 'ghost', className: 'h-9 px-3 text-[14px] font-medium' });

// Fixed bar of the site (MKT-06): the features open in a panel, and on the phone everything opens in the whole screen.
export function SiteMenu() {
  const [panel, setPanel] = useState(false);
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface-raised/95 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-[1160px] items-center gap-6 px-5">
        <Brand />
        <nav className="hidden items-center lg:flex" aria-label={t('menu')}>
          <Popover open={panel} onOpenChange={setPanel}>
            <PopoverTrigger className={cn(link, 'group')} openOnHover delay={80} closeDelay={160}>
              {t('features')}
              <ChevronDownIcon className="size-3.5 transition-transform group-data-popup-open:rotate-180" aria-hidden />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={12}
              className="grid w-[860px] grid-cols-3 gap-1 rounded-xl bg-sheet p-3"
            >
              {FEATURES.map(({ id, title, text, module }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setPanel(false)}
                  className="flex flex-col gap-1 rounded-md p-3 outline-none hover:bg-surface-raised focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="text-[14px] font-semibold text-impact">{title}</span>
                  <span className="text-[13px] leading-snug text-muted-foreground">{text}</span>
                  {module && <span className="text-[12px] text-highlight">{MODULE_PLANS[module]}</span>}
                </a>
              ))}
            </PopoverContent>
          </Popover>
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={link}>
              {label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a href={`${APP_URL}/auth`} className={cn(link, 'max-lg:hidden')}>
            {t('sign_in')}
          </a>
          <a href={`${APP_URL}/auth`} className={buttonVariants({ className: 'h-9 px-4 text-[14px]' })}>
            {t('get_started')}
          </a>
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="-mr-2 lg:hidden" />}>
              <MenuIcon className="size-5" />
              <span className="sr-only">{t('menu')}</span>
            </SheetTrigger>
            <SheetContent
              showCloseButton={false}
              className="overflow-y-auto overscroll-contain bg-surface-raised data-[side=right]:w-full data-[side=right]:border-l-0 data-[side=right]:sm:max-w-none"
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-5">
                <SheetTitle className="text-base font-semibold">{t('menu')}</SheetTitle>
                <Button variant="ghost" size="icon-lg" className="-mr-2" onClick={() => setMenu(false)}>
                  <XIcon className="size-5" />
                  <span className="sr-only">{t('close')}</span>
                </Button>
              </div>
              <nav className="flex flex-col px-5 pb-8" aria-label={t('menu')}>
                {[{ href: '#features', label: t('features') }, ...LINKS].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setMenu(false)}
                    className="border-b py-4 text-[22px] leading-7 font-semibold tracking-tight text-impact"
                  >
                    {label}
                  </a>
                ))}
              </nav>
              <div className="sticky bottom-0 mt-auto grid grid-cols-2 gap-3 bg-surface-raised px-5 pt-4 pb-6">
                <a href={`${APP_URL}/auth`} className={cn(buttonVariants({ variant: 'outline' }), largeButton)}>
                  {t('sign_in')}
                </a>
                <a href={`${APP_URL}/auth`} className={cn(buttonVariants(), largeButton)}>
                  {t('get_started')}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
