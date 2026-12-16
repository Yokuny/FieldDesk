import { APPOINTMENT_STATUS, APPOINTMENT_TYPES, type AppointmentType } from '@fielddesk/contracts';
import { t } from '@fielddesk/i18n';
import type { IndicatorVariant } from '@fielddesk/ui/components/badge';

export const APPOINTMENT_TYPE_VARIANT: Record<AppointmentType, IndicatorVariant> = {
  inspection: 'violet',
  technical_inspection: 'violet',
  appraisal: 'orange',
  expert_examination: 'violet',
  hearing: 'info',
  meeting: 'cyan',
  other: 'neutral',
};

export const APPOINTMENT_TYPE_ITEMS = APPOINTMENT_TYPES.map((value) => ({ value, label: t(value) }));
export const APPOINTMENT_STATUS_ITEMS = APPOINTMENT_STATUS.map((value) => ({ value, label: t(value) }));
