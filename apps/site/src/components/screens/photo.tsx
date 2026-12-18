import { cn } from '@fielddesk/ui/lib/utils';

export type PhotoKind = 'crack' | 'moisture' | 'rebar';

// Photos of the inspections of the home page: a crack, moisture under the paint and exposed rebar. Calculated by a
// program (AD-390), so they show no real place and no person.
export function Photo({ kind, className }: { kind: PhotoKind; className?: string }) {
  return (
    <img
      src={`/images/inspection-${kind}.webp`}
      alt=""
      width={560}
      height={420}
      loading="lazy"
      decoding="async"
      className={cn('block w-full object-cover', className)}
    />
  );
}
