import { t } from '@fielddesk/i18n';
import { cn } from '@fielddesk/ui/lib/utils';
import { CheckIcon, CloudOffIcon } from 'lucide-react';
import { AudioClip } from './audio-clip.js';
import { AURORA } from './demo-office.js';
import { Phone } from './phone.js';
import { Photo, type PhotoKind } from './photo.js';

const PHOTOS: PhotoKind[] = ['crack', 'moisture', 'rebar'];

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1.5">
    <p className="label-small">{label}</p>
    {children}
  </div>
);

// Inspection in the phone (`campo-vistorias`): photos, audio and signature kept in the phone without signal, sent when
// it comes back. `data-el` names the pieces a scene moves; the markup is the final frame, with everything sent.
export function InspectionPhone({ className }: { className?: string }) {
  return (
    <Phone className={className}>
      <div data-el="body" className="flex flex-1 flex-col gap-4 px-4 pt-2 pb-5 text-left leading-tight">
        <div>
          <p className="text-[17px] font-semibold tracking-tight text-impact">{t('inspection')}</p>
          <p className="text-[12px] text-muted-foreground">{AURORA.client}</p>
          <div className="mt-2 grid text-[11px] font-medium *:[grid-area:1/1]">
            <p data-el="offline" className="flex items-center gap-1.5 text-muted-foreground opacity-0">
              <CloudOffIcon className="size-3.5" aria-hidden />
              {t('no_connection_kept_on_device')}
            </p>
            <p data-el="sent" className="flex items-center gap-1.5 text-status-success-foreground">
              <CheckIcon className="size-3.5" aria-hidden />
              {t('everything_sent')}
            </p>
          </div>
        </div>
        <Field label={t('photos')}>
          <div className="grid grid-cols-3 gap-1">
            {PHOTOS.map((kind) => (
              <div key={kind} data-el="photo" className="overflow-hidden rounded-sm">
                <Photo kind={kind} className="aspect-square" />
              </div>
            ))}
          </div>
        </Field>
        <Field label={t('notes')}>
          <p data-el="finding" className="text-[12px] leading-snug text-impact">
            {AURORA.finding}
          </p>
        </Field>
        <Field label={t('audio')}>
          <div data-el="audio">
            <AudioClip length="0:42" />
          </div>
        </Field>
        <Field label={t('signature')}>
          <div>
            <Signature data-el="signature" className="h-11 w-32" />
            <p className="border-t pt-1.5 text-[11px] text-muted-foreground">{AURORA.attendee}</p>
          </div>
        </Field>
      </div>
    </Phone>
  );
}

// A signature drawn in one stroke (pathLength 1, so a scene draws it with the dash offset).
export function Signature({ className, stroke, ...props }: React.ComponentProps<'path'>) {
  return (
    <svg viewBox="0 0 160 55" aria-hidden className={className}>
      <path
        d="M10 41C17 25 25 8 29 9s-6 22-10 34c5-12 11-19 17-20s-1 12 3 12 8-9 12-9-3 9 1 9 12-22 17-30c-4 13-9 27-7 30s8-9 12-9-2 9 2 9 9-11 13-11-4 10 0 10 14-9 22-9 26 3 44-5"
        fill="none"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        {...props}
        className={cn('stroke-impact', stroke)}
      />
    </svg>
  );
}
