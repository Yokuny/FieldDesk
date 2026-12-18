import { t } from '@fielddesk/i18n';
import { Badge } from '@fielddesk/ui/components/badge';
import { PlayIcon } from 'lucide-react';
import { AudioClip } from '../screens/audio-clip.js';
import { AURORA, COURT_FILE } from '../screens/demo-office.js';
import { Photo } from '../screens/photo.js';

const at = (seconds: number) => ({ '--at': `${seconds}s` }) as React.CSSProperties;

// The report editor of `editor-laudos`: the material of the service beside the text the person writes.
const EditorScene = () => (
  <div className="grid h-full grid-cols-[0.8fr_1fr] gap-4">
    <div className="flex flex-col gap-2.5 pt-1">
      <p className="label-small">{t('material')}</p>
      <AudioClip length="0:42" className="play-appear [--at:0.2s]" />
      <Photo kind="crack" className="h-20 rounded-md" />
      <Photo kind="moisture" className="h-20 rounded-md" />
    </div>
    <div className="flex flex-col gap-2 rounded-t-md border border-b-0 bg-sheet px-4 pt-4 text-[11px] leading-snug text-impact shadow-lg shadow-foreground/5">
      <p className="font-semibold">{`3. ${t('inspection')}`}</p>
      <p>
        {COURT_FILE.transcript.map((line, index) => (
          <span key={line} style={at(0.9 + index * 0.5)} className="play-appear block">
            {line}
          </span>
        ))}
      </p>
      <div className="play-appear [--at:3s]">
        <Photo kind="crack" className="h-20 rounded-sm" />
        <p className="mt-1.5 text-[10px] text-muted-foreground">{AURORA.caption}</p>
      </div>
    </div>
  </div>
);

// The summary of the files of a service, each line with the page it came from.
const SummaryScene = () => (
  <div className="flex h-full flex-col rounded-t-md border border-b-0 bg-sheet px-4 pt-4 text-[12px] leading-tight shadow-lg shadow-foreground/5">
    <p className="label-small">{COURT_FILE.name}</p>
    {COURT_FILE.summary.map(({ text, page }, index) => (
      <div key={page} style={at(0.5 + index * 0.45)} className="play-appear flex items-center gap-3 border-b py-3">
        <span className="min-w-0 flex-1 truncate text-impact">{text}</span>
        <span className="text-[11px] text-muted-foreground tabular-nums">{page}</span>
      </div>
    ))}
    <div className="play-appear flex items-center gap-3 py-3.5 [--at:2.6s]">
      <PlayIcon className="size-3.5 shrink-0 fill-current text-impact" aria-hidden />
      <span className="relative h-0.5 flex-1 rounded-full bg-border">
        <span className="play-grow-x absolute inset-y-0 left-0 w-1/3 origin-left rounded-full bg-impact [--at:2.9s] [--time:3s]" />
      </span>
      <span className="text-[11px] text-muted-foreground tabular-nums">4:00</span>
    </div>
  </div>
);

export const COMING_SOON = [
  { title: t('report_editor'), text: t('report_editor_text'), Scene: EditorScene },
  { title: t('process_summary'), text: t('process_summary_text'), Scene: SummaryScene },
];

// What is still to be made (AD-388): the badge is on each card, so none is read as part of what exists today.
export function ComingSoon() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {COMING_SOON.map(({ title, text, Scene }) => (
        <div
          key={title}
          className="flex flex-col overflow-hidden rounded-xl border border-dashed border-foreground/30"
          data-scene="replay"
        >
          <div className="flex flex-col gap-2 p-6 lg:p-8">
            <Badge variant="outline" className="mb-1">
              {t('coming_soon')}
            </Badge>
            <h3 className="text-xl font-semibold tracking-tight text-impact">{title}</h3>
            <p className="max-w-md text-[15px] leading-snug text-muted-foreground">{text}</p>
          </div>
          <div className="mt-auto h-[300px] lg:h-[264px] px-6 lg:px-8" aria-hidden>
            <Scene />
          </div>
        </div>
      ))}
    </div>
  );
}
