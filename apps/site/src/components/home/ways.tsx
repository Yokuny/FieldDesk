import { t } from '@fielddesk/i18n';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@fielddesk/ui/components/tabs';
import { CheckIcon } from 'lucide-react';
import { WAYS } from '../screens/demo-office.js';

const TABS = [
  {
    value: 'alone',
    label: t('working_alone'),
    title: t('you_on_the_technical_side'),
    items: [t('register_once'), t('deadline_warnings'), t('balance_to_receive')],
  },
  {
    value: 'office',
    label: t('office'),
    title: t('everyone_on_the_same_page'),
    items: [t('permission_per_person'), t('who_did_what'), t('office_templates')],
  },
  {
    value: 'field',
    label: t('in_the_field'),
    title: t('the_whole_day_on_the_phone'),
    items: [t('day_route'), t('works_without_internet'), t('signature_on_screen')],
  },
  {
    value: 'court',
    label: t('in_court'),
    title: t('the_process_under_control'),
    items: [t('registration_filled_by_pdf'), t('phases_and_parties'), t('court_follow_up')],
    note: t('court_follow_up_plan'),
  },
] as const;

// Ways of working: one tab for each, with what the person finds and what is done at the end of the day (MKT-03).
export function Ways() {
  return (
    <Tabs defaultValue="alone" className="gap-0" data-scene="replay" suppressHydrationWarning>
      <TabsList variant="line" className="overflow-y-hidden lg:gap-7 group-data-horizontal/tabs:h-12">
        {TABS.map(({ value, label }) => (
          <TabsTrigger key={value} value={value} className="lg:text-[15px]">
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map(({ value, title, items, ...tab }) => {
        const [first, second] = title.split('\n');
        return (
          <TabsContent
            key={value}
            value={value}
            // Every panel is in the HTML: without JavaScript they show one under the other.
            keepMounted
            render={({ hidden: _hidden, ...props }) => <div {...props} />}
            className="grid gap-10 rounded-xl pt-10 focus-visible:ring-3 focus-visible:ring-ring/50 data-hidden:hidden lg:min-h-[400px] lg:grid-cols-2 lg:gap-20 lg:pt-14 noscript:grid!"
          >
            <div className="flex flex-col gap-8">
              <h3 className="title-row text-impact">
                {first}
                <span className="block text-subtle-foreground">{second}</span>
              </h3>
              <ul className="text-[15px] text-impact">
                {items.map((item) => (
                  <li key={item} className="border-t py-3.5 last:border-b">
                    {item}
                  </li>
                ))}
              </ul>
              {'note' in tab && <p className="text-[13px] text-highlight">{tab.note}</p>}
            </div>
            <ul className="self-start rounded-xl border bg-sheet px-5 text-[14px] leading-tight shadow-lg shadow-foreground/5 lg:px-7">
              {WAYS[value].map(({ text, detail }, index) => (
                <li
                  key={text}
                  style={{ '--at': `${0.15 + index * 0.35}s` } as React.CSSProperties}
                  className="play-appear flex items-center gap-4 border-b py-5 last:border-b-0 lg:py-6"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-impact">
                    <CheckIcon className="size-3 text-background" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="flex-1 font-medium text-impact">{text}</span>
                  <span className="text-[13px] text-muted-foreground tabular-nums">{detail}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
