import type { PlanModule } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';

// Address of the card in the page, for the menu.
export type FeatureId =
  | 'prospecting'
  | 'services'
  | 'deadlines'
  | 'agenda'
  | 'inspections'
  | 'logistics'
  | 'reports'
  | 'finance'
  | 'dashboard'
  | 'team'
  | 'court';

// `module`: part of the plan that has the feature; without it, every plan has it (D8).
type Feature = { id: FeatureId; title: string; text: string; module?: PlanModule };

export const FEATURES: Feature[] = [
  { id: 'prospecting', title: t('prospecting'), text: t('feature_prospecting'), module: 'prospecting' },
  { id: 'services', title: t('expert_cases'), text: t('feature_services') },
  { id: 'deadlines', title: t('deadlines_and_warnings'), text: t('feature_deadlines') },
  { id: 'agenda', title: t('agenda'), text: t('feature_agenda') },
  { id: 'inspections', title: t('inspections'), text: t('feature_inspections') },
  { id: 'logistics', title: t('logistics'), text: t('feature_logistics') },
  { id: 'reports', title: t('expert_reports'), text: t('feature_reports') },
  { id: 'finance', title: t('finance'), text: t('feature_finance') },
  { id: 'dashboard', title: t('dashboard'), text: t('feature_dashboard') },
  { id: 'team', title: t('billing_team'), text: t('feature_team') },
  { id: 'court', title: t('automation_offer_title'), text: t('feature_court'), module: 'automation' },
];

export const MODULE_PLANS: Record<PlanModule, string> = {
  prospecting: t('prospecting_required'),
  automation: t('automation_required'),
};
