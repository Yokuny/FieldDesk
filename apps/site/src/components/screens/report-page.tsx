import { t } from '@fielddesk/i18n';
import { cn } from '@fielddesk/ui/lib/utils';
import { AURORA, OFFICE_NAME } from './demo-office.js';
import { Photo } from './photo.js';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div data-el="section" className="flex flex-col gap-1">
    <p className="font-semibold text-impact">{title}</p>
    {children}
  </div>
);

// The report (`laudos`): numbered sections, the photo of the inspection in its place and "Concluir".
export function ReportPage({ className }: { className?: string }) {
  return (
    <div className={cn('w-[340px] overflow-hidden rounded-lg border bg-sheet text-left shadow-2xl', className)}>
      <div className="flex h-10 items-center justify-between border-b bg-surface-raised pr-2 pl-4">
        <span className="text-[12px] font-medium text-impact">{t('expert_reports')}</span>
        <span
          data-el="complete"
          className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground"
        >
          {t('complete')}
        </span>
      </div>
      <div className="flex flex-col gap-3 px-7 py-6 text-[10px] leading-[1.55] text-foreground">
        <div data-el="section" className="border-b pb-2.5">
          <p className="text-[9px] text-muted-foreground">{OFFICE_NAME}</p>
          <p className="text-[14px] font-semibold tracking-tight text-impact">{AURORA.name}</p>
          <p>{AURORA.client}</p>
        </div>
        <Section title={`1. ${t('object')}`}>
          <p>{AURORA.object}</p>
        </Section>
        <Section title={`2. ${t('inspection')}`}>
          <p>{AURORA.finding}</p>
          <div data-el="report-photo" className="mt-1 w-36">
            <Photo kind="crack" className="rounded-xs" />
            <p className="mt-1 text-[9px] text-muted-foreground">{AURORA.caption}</p>
          </div>
        </Section>
        <Section title={`3. ${t('conclusion')}`}>
          <p>{AURORA.conclusion}</p>
        </Section>
      </div>
    </div>
  );
}
