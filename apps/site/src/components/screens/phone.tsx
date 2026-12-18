import { cn } from '@fielddesk/ui/lib/utils';
import { SignalIcon } from 'lucide-react';

// Phone of every field scene: a light screen, also inside the navy block.
export function Phone({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn('linen w-[264px] rounded-[40px] bg-impact p-[5px] text-foreground shadow-2xl', className)}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-[35px] bg-sheet">
        <div className="flex h-10 shrink-0 items-center justify-between px-6 text-[11px] font-semibold text-impact">
          <span>9:41</span>
          <span className="absolute left-1/2 h-[18px] w-[60px] -translate-x-1/2 rounded-full bg-impact" />
          <span className="flex items-center gap-1">
            <SignalIcon data-el="signal" className="size-3" aria-hidden />
            <span className="h-2.5 w-5 rounded-[3px] border border-impact/50 p-px">
              <span className="block h-full w-3/4 rounded-[1px] bg-impact" />
            </span>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
