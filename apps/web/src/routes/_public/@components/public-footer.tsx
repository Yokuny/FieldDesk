import { SITE_FOOTER, SITE_URL } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { ItemDescription, ItemTitle } from '@fielddesk/ui/components/item';
import { Brand } from './brand.js';

// Footer of the app pages without login: the pages it lists live in the site (AD-381).
export function PublicFooter() {
  return (
    <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-col gap-10 border-t px-4 pt-10 lg:mt-24">
      <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
        <div className="col-span-2 flex flex-col gap-3">
          <Brand />
          <ItemDescription className="line-clamp-none">{t('product_promise')}</ItemDescription>
        </div>
        {SITE_FOOTER.map((section) => (
          <nav key={section.titleKey} aria-label={t(section.titleKey)} className="flex flex-col gap-3">
            <ItemTitle>{t(section.titleKey)}</ItemTitle>
            {section.links.map((link) => (
              <a key={link.path} href={`${SITE_URL}${link.path}`} className="w-fit hover:underline">
                <ItemDescription>{t(link.labelKey)}</ItemDescription>
              </a>
            ))}
          </nav>
        ))}
      </div>
      <ItemDescription>{`© ${new Date().getFullYear()} Field Desk. ${t('all_rights_reserved')}`}</ItemDescription>
    </footer>
  );
}
