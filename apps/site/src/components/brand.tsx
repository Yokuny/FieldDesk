import { FieldDeskMark } from '@fielddesk/ui/components/field-desk-mark';
import { ItemTitle } from '@fielddesk/ui/components/item';

// Field Desk brand of the site: the mark in the colors of the theme and the name, back to the start.
export function Brand() {
  return (
    <a href="/" className="flex w-fit items-center gap-2">
      <FieldDeskMark className="size-8" />
      <ItemTitle className="text-lg font-semibold">Field Desk</ItemTitle>
    </a>
  );
}
