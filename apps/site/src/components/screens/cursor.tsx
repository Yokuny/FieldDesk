import { cn } from '@fielddesk/ui/lib/utils';

// Pointer of the person in a scene: what a person does has the pointer, what the system does alone has the amber line
// (AD-386, AD-390).
export function Cursor({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 14 20"
      aria-hidden
      className={cn('pointer-events-none w-3.5 drop-shadow-sm', className)}
      {...props}
    >
      <path
        d="M1 1v14.2l3.5-3.3 2.2 5.3 2.5-1-2.2-5.2h4.8z"
        strokeWidth="1.1"
        strokeLinejoin="round"
        className="fill-impact stroke-sheet"
      />
    </svg>
  );
}
