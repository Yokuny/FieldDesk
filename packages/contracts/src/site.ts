// The three addresses of the Field Desk (AD-363): the promotional site at the root, the system and the API.
export const SITE_URL = 'https://fielddesk.com.br';
export const APP_URL = 'https://app.fielddesk.com.br';

// Footer columns of the site and of the public pages of the app (AD-381): the page path in the site and the
// translation key of its label. The site links the path; the app links SITE_URL + path.
export const SITE_FOOTER = [
  {
    titleKey: 'product',
    links: [
      { path: '/about', labelKey: 'about' },
      { path: '/news', labelKey: 'news' },
      { path: '/security', labelKey: 'security' },
    ],
  },
  {
    titleKey: 'help',
    links: [
      { path: '/support', labelKey: 'support' },
      { path: '/contact', labelKey: 'contact' },
    ],
  },
  {
    titleKey: 'legal',
    links: [
      { path: '/terms', labelKey: 'terms_of_use' },
      { path: '/privacy', labelKey: 'privacy_policy' },
    ],
  },
] as const;
