import { t } from '@fielddesk/i18n';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@fielddesk/ui/components/tabs';
import { CheckIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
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

type Way = (typeof TABS)[number]['value'];

// The section around the tabs (ways.astro): how much of its scroll has gone past, and how much of it each tab has. The
// section slides over the empty run under it, so the part covered is the part scrolled.
function readScroll(tabs: HTMLElement | null) {
  const stage = tabs?.closest('[data-stage]');
  const run = stage?.nextElementSibling;
  if (!stage || !run?.clientHeight) return;
  const { top, bottom } = stage.getBoundingClientRect();
  const passed = bottom - run.getBoundingClientRect().top;
  const start = window.scrollY + top - Number.parseFloat(getComputedStyle(stage).top) - passed;
  return { passed, start, each: run.clientHeight / TABS.length };
}

// Ways of working: one tab for each, with what the person finds and what is done at the end of the day (MKT-03). The
// scroll passes the tabs, and choosing one takes the page to its part of the scroll.
export function Ways() {
  const tabs = useRef<HTMLDivElement>(null);
  const [way, setWay] = useState<Way>('alone');

  useEffect(() => {
    const follow = () => {
      const scroll = readScroll(tabs.current);
      if (scroll) setWay(TABS[Math.min(TABS.length - 1, Math.floor(scroll.passed / scroll.each))].value);
    };
    follow();
    window.addEventListener('scroll', follow, { passive: true });
    return () => window.removeEventListener('scroll', follow);
  }, []);

  const choose = (value: Way) => {
    setWay(value);
    const scroll = readScroll(tabs.current);
    const index = TABS.findIndex((tab) => tab.value === value);
    if (scroll) window.scrollTo({ top: scroll.start + (index + 0.5) * scroll.each, behavior: 'instant' });
  };

  return (
    <Tabs
      ref={tabs}
      value={way}
      onValueChange={choose}
      className="grid gap-0"
      data-scene="replay"
      suppressHydrationWarning
    >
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
            // Every panel is in the HTML, in the same place, so the section has one height for all of them. Without
            // JavaScript they show one under the other.
            keepMounted
            render={({ hidden: _hidden, ...props }) => <div {...props} />}
            className="grid content-start gap-5 rounded-xl pt-6 focus-visible:ring-3 focus-visible:ring-ring/50 [grid-area:2/1] data-hidden:invisible noscript:[grid-area:auto] noscript:data-hidden:visible lg:min-h-[400px] lg:grid-cols-2 lg:gap-20 lg:pt-14"
          >
            <div className="flex flex-col gap-5 lg:gap-8">
              <h3 className="title-row text-impact">
                {first}
                <span className="block text-subtle-foreground">{second}</span>
              </h3>
              <ul className="text-[15px] text-impact">
                {items.map((item) => (
                  <li key={item} className="border-t py-2 last:border-b lg:py-3.5">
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
                  style={{ '--at': `${0.1 + index * 0.2}s` } as React.CSSProperties}
                  className="play-appear flex items-center gap-4 border-b py-3 last:border-b-0 lg:py-6"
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
