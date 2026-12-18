import { t } from '@fielddesk/i18n';
import { buttonVariants } from '@fielddesk/ui/components/button';
import { cn } from '@fielddesk/ui/lib/utils';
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
import { FEATURES, type FeatureId, MODULE_PLANS } from './features.js';
import { largeButton, StartButton } from './start-button.js';

const SCENES: Record<FeatureId, () => React.ReactNode> = {
  prospecting: ProspectingScene,
  services: ServicesScene,
  deadlines: DeadlinesScene,
  agenda: AgendaScene,
  inspections: InspectionsScene,
  logistics: RoutesScene,
  reports: ReportsScene,
  finance: FinanceScene,
  dashboard: DashboardScene,
  team: TeamScene,
  court: CourtScene,
};

const card = 'flex h-[416px] w-[300px] shrink-0 flex-col overflow-hidden rounded-xl border lg:w-[340px]';

// One card for each feature and, at the end, the way in (MKT-02).
export function FeatureCards() {
  return (
    <>
      {FEATURES.map(({ id, title, text, module }) => {
        const Scene = SCENES[id];
        return (
          <li key={id} id={id} className={cn(card, 'scroll-mt-80 scroll-ml-5 bg-sheet')} data-scene="replay">
            <div className="h-[268px] shrink-0 border-b bg-surface-raised px-5 pt-5" aria-hidden>
              <Scene />
            </div>
            <div className="flex flex-1 flex-col gap-1.5 px-5 py-4.5">
              <h3 className="text-lg font-semibold tracking-tight text-impact">{title}</h3>
              <p className="text-[15px] leading-snug text-muted-foreground">{text}</p>
              {module && <p className="mt-auto text-[13px] text-highlight">{MODULE_PLANS[module]}</p>}
            </div>
          </li>
        );
      })}
      <li className={cn(card, 'night justify-between bg-background p-6 text-foreground')}>
        <p className="title-row text-impact">{t('start_with_the_service_on_your_desk')}</p>
        <div className="flex flex-col gap-3">
          <StartButton />
          <a href="#plans" className={cn(buttonVariants({ variant: 'outline' }), largeButton)}>
            {t('see_plans')}
          </a>
        </div>
      </li>
    </>
  );
}
