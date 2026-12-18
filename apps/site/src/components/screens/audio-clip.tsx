import { cn } from '@fielddesk/ui/lib/utils';
import { PlayIcon } from 'lucide-react';

// Heights of the sound wave, in percent: drawn once, the same in every recording of the page.
const WAVE = [
  12, 20, 34, 58, 44, 26, 16, 30, 62, 88, 70, 48, 36, 54, 92, 74, 40, 22, 14, 28, 46, 80, 66, 50, 32, 18, 24, 56, 84,
  60, 38, 20, 12, 26, 42, 64, 48, 30, 18, 12,
];

// A recorded audio: play, wave and length.
export function AudioClip({ length, className }: { length: string; className?: string }) {
  return (
    <div className={cn('flex h-9 items-center gap-2.5 rounded-md border bg-sheet px-2.5', className)}>
      <PlayIcon className="size-3 shrink-0 fill-current text-impact" aria-hidden />
      <span className="flex h-4 flex-1 items-center justify-between">
        {WAVE.map((height, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: a fixed drawing, never reordered.
            key={index}
            style={{ height: `${height}%` }}
            className="w-px bg-foreground/60"
          />
        ))}
      </span>
      <span className="text-[10px] text-muted-foreground tabular-nums">{length}</span>
    </div>
  );
}
