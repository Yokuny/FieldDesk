import { t } from '@fielddesk/i18n';
import { cn } from '@fielddesk/ui/lib/utils';
import { AURORA, DAY_STOPS, money, TRAVEL } from '../screens/demo-office.js';
import { Signature } from '../screens/inspection-phone.js';
import { Photo } from '../screens/photo.js';

// The six scenes of the field block, drawn straight on the navy: lines and text of the linen, and paper only where there
// is paper. Same vocabulary as the feature cards: the markup is the final frame (site.css, `play-*`).

const at = (seconds: number) => ({ '--at': `${seconds}s` }) as React.CSSProperties;

export const DayRouteScene = () => (
  <div className="relative flex w-full flex-col gap-6">
    <span className="absolute top-2 left-[3px] h-[120px] w-0.5 bg-border" />
    <span className="play-grow-y absolute top-2 left-[3px] h-[120px] w-0.5 origin-top bg-primary [--at:0.3s] [--time:1.8s]" />
    {DAY_STOPS.map(({ time, place }, index) => (
      <div key={time} className="relative flex items-center gap-4">
        <span className="size-2 rounded-full bg-border" />
        <span style={at(0.3 + index * 0.7)} className="play-appear absolute left-0 size-2 rounded-full bg-primary" />
        <span className="w-9 text-muted-foreground tabular-nums">{time}</span>
        <span className="text-impact">{place}</span>
      </div>
    ))}
  </div>
);

export const PhotoScene = () => (
  <div className="play-appear w-full overflow-hidden rounded-md bg-sheet [--at:0.2s]">
    <div className="relative">
      <Photo kind="crack" className="h-28" />
      <span className="play-appear absolute inset-x-0 bottom-0 bg-background/80 px-2.5 py-1.5 text-[10px] text-foreground tabular-nums [--at:0.9s]">
        {AURORA.stamp}
      </span>
    </div>
    <p className="linen play-appear px-2.5 py-2 text-[11px] leading-snug text-impact [--at:1.4s]">{AURORA.finding}</p>
  </div>
);

export const SignatureScene = () => (
  <div className="linen w-full rounded-md bg-sheet px-5 pt-4 pb-3">
    <Signature className="h-16" stroke="play-draw [--at:0.4s] [--time:1.6s]" />
    <p className="border-t pt-2 text-[11px] text-muted-foreground">{AURORA.attendee}</p>
  </div>
);

const QUEUE = [t('photos'), t('audio'), t('signature')];

export const ConnectionScene = () => (
  <div className="flex w-full flex-col">
    {QUEUE.map((item, index) => (
      <div key={item} className="relative flex h-11 items-center justify-between border-b">
        <span className="text-impact">{item}</span>
        <span className="grid justify-items-end *:[grid-area:1/1]">
          <span style={at(0.9 + index * 0.6)} className="play-leave text-muted-foreground opacity-0">
            {t('kept_on_device')}
          </span>
          <span style={at(1.1 + index * 0.6)} className="play-appear text-impact">
            {t('sent_to_office')}
          </span>
        </span>
        <span
          style={at(0.6 + index * 0.6)}
          className="play-grow-x absolute inset-x-0 -bottom-px h-px origin-left bg-impact"
        />
      </div>
    ))}
  </div>
);

export const TravelScene = () => (
  <div className="flex w-full flex-col tabular-nums">
    {TRAVEL.map(({ label, value }, index) => (
      <div
        key={label}
        style={at(0.3 + index * 0.4)}
        className="play-appear flex h-10 items-center justify-between border-b"
      >
        <span className="text-muted-foreground">{label}</span>
        <span className="text-impact">{value}</span>
      </div>
    ))}
    <div className="play-appear flex items-baseline justify-between pt-3 [--at:1.7s]">
      <span className="text-impact">{t('service_expense')}</span>
      <span className="text-[20px] font-semibold tracking-tight text-impact">{money(4110)}</span>
    </div>
  </div>
);

export const ReportPhotoScene = () => (
  <div className="linen flex w-full flex-col gap-2 overflow-hidden rounded-md bg-sheet p-4 text-[11px] leading-snug text-foreground">
    <p className="font-semibold text-impact">{`3. ${t('inspection')}`}</p>
    <p>{AURORA.finding}</p>
    <div className="relative h-20 rounded-sm border border-dashed">
      <div
        className={cn(
          'play-slide absolute -inset-px overflow-hidden rounded-sm',
          '[--at:0.5s] [--from:0_-120px] [--time:0.9s]',
        )}
      >
        <Photo kind="crack" className="h-20" />
      </div>
    </div>
  </div>
);
