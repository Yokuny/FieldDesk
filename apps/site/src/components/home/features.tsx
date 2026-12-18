import type { PlanModule } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import { buttonVariants } from '@fielddesk/ui/components/button';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@fielddesk/ui/components/carousel';
import { cn } from '@fielddesk/ui/lib/utils';
import { useEffect, useState } from 'react';
import {
  AgendaScene,
  CourtScene,
  DashboardScene,
  DeadlinesScene,
  FinanceScene,
  InspectionsScene,
  ProspectingScene,
  ReportsScene,
  RoutesScene,
  ServicesScene,
  TeamScene,
} from './feature-scenes.js';
import { largeButton, StartButton } from './start-button.js';

type Feature = {
  title: string;
  text: string;
  Scene: () => React.ReactNode;
  // Part of the plan that has the feature; without it, every plan has it (D8).
  module?: PlanModule;
};

export const FEATURES: Feature[] = [
  { title: t('prospecting'), text: t('feature_prospecting'), Scene: ProspectingScene, module: 'prospecting' },
  { title: t('expert_cases'), text: t('feature_services'), Scene: ServicesScene },
  { title: t('deadlines_and_warnings'), text: t('feature_deadlines'), Scene: DeadlinesScene },
  { title: t('agenda'), text: t('feature_agenda'), Scene: AgendaScene },
  { title: t('inspections'), text: t('feature_inspections'), Scene: InspectionsScene },
  { title: t('logistics'), text: t('feature_logistics'), Scene: RoutesScene },
  { title: t('expert_reports'), text: t('feature_reports'), Scene: ReportsScene },
  { title: t('finance'), text: t('feature_finance'), Scene: FinanceScene },
  { title: t('dashboard'), text: t('feature_dashboard'), Scene: DashboardScene },
  { title: t('billing_team'), text: t('feature_team'), Scene: TeamScene },
  { title: t('automation_offer_title'), text: t('feature_court'), Scene: CourtScene, module: 'automation' },
];

const MODULE_PLANS: Record<PlanModule, string> = {
  prospecting: t('prospecting_required'),
  automation: t('automation_required'),
};

const card = 'flex h-[416px] w-full flex-col overflow-hidden rounded-xl border bg-sheet';

// Features of the system in cards that go past with the arrows, the keyboard or the finger (MKT-02).
export function Features() {
  const [api, setApi] = useState<CarouselApi>();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!api) return;
    const read = () => setProgress(Math.min(1, Math.max(0, api.scrollProgress())));
    api.on('scroll', read).on('reInit', read);
    return () => {
      api.off('scroll', read).off('reInit', read);
    };
  }, [api]);

  return (
    // The cards go on to the edge of the screen, past the width of the text.
    <Carousel
      opts={{ align: 'start', dragFree: true }}
      setApi={setApi}
      aria-label={t('features')}
      className="[&_[data-slot=carousel-content]]:overflow-visible"
    >
      <CarouselContent className="-ml-4 select-none noscript:flex-wrap noscript:gap-y-5 lg:-ml-5">
        {FEATURES.map(({ title, text, Scene, module }) => (
          <CarouselItem key={title} className="basis-[316px] lg:basis-[360px] lg:pl-5">
            {/* The observer of motion.astro marks the scene before React arrives. */}
            <div className={card} data-scene="replay" suppressHydrationWarning>
              <div className="h-[268px] shrink-0 border-b bg-surface-raised px-5 pt-5" aria-hidden>
                <Scene />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 px-5 py-4.5">
                <h3 className="text-lg font-semibold tracking-tight text-impact">{title}</h3>
                <p className="text-[15px] leading-snug text-muted-foreground">{text}</p>
                {module && <p className="mt-auto text-[13px] text-highlight">{MODULE_PLANS[module]}</p>}
              </div>
            </div>
          </CarouselItem>
        ))}
        <CarouselItem className="basis-[316px] lg:basis-[360px] lg:pl-5">
          <div className={cn(card, 'night justify-between bg-background p-6 text-foreground')}>
            <p className="title-row text-impact">{t('start_with_the_service_on_your_desk')}</p>
            <div className="flex flex-col gap-3">
              <StartButton />
              <a href="#plans" className={cn(buttonVariants({ variant: 'outline' }), largeButton)}>
                {t('see_plans')}
              </a>
            </div>
          </div>
        </CarouselItem>
      </CarouselContent>
      <div className="mt-8 flex items-center gap-6">
        <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-border" aria-hidden>
          <span
            style={{ transform: `translateX(${progress * 400}%)` }}
            className="block h-full w-1/5 rounded-full bg-impact"
          />
        </span>
        <span className="flex gap-2">
          <CarouselPrevious className="static size-10 translate-y-0 rounded-full bg-sheet" />
          <CarouselNext className="static size-10 translate-y-0 rounded-full bg-sheet" />
        </span>
      </div>
    </Carousel>
  );
}
