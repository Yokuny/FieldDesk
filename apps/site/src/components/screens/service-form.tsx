import { t } from '@fielddesk/i18n';
import { AURORA, money } from './demo-office.js';

const FIELDS = [
  { label: t('expert_case'), value: AURORA.name },
  { label: t('contracting_party'), value: AURORA.client },
  { label: t('delivery_date'), value: AURORA.deadline },
  { label: t('contracted_fees'), value: money(AURORA.feeCents) },
];

// Register of a service: the only thing a person types in the story of the top. The deadline and the fee come from it.
export function ServiceForm(props: React.ComponentProps<'div'>) {
  return (
    <div {...props}>
      <div className="w-[300px] rounded-lg text-left border bg-sheet p-4 shadow-2xl shadow-foreground/20">
        <p className="text-[13px] font-semibold text-impact">{t('new_expert_case')}</p>
        <div className="mt-3 flex flex-col gap-2.5">
          {FIELDS.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1">
              <span className="text-[11px] text-muted-foreground">{label}</span>
              <span className="flex h-8 items-center rounded-md border px-2.5 text-[12px] text-impact">
                <span data-el="value">{value}</span>
              </span>
            </div>
          ))}
        </div>
        <span
          data-el="save"
          className="mt-4 ml-auto block w-fit rounded-md bg-primary px-3 py-1.5 text-[11.5px] font-medium text-primary-foreground"
        >
          {t('save')}
        </span>
      </div>
    </div>
  );
}
