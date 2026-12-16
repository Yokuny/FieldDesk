import { FieldDeskMark } from '@fielddesk/ui/components/field-desk-mark';
import { ItemTitle } from '@fielddesk/ui/components/item';
import { Link } from '@tanstack/react-router';

// Field Desk brand of the public pages: the mark in the colors of the theme and the name, back to the start.
export function Brand() {
  return (
    <Link to="/" className="flex w-fit items-center gap-2">
      <FieldDeskMark className="size-8" />
      <ItemTitle className="text-lg font-semibold">Field Desk</ItemTitle>
    </Link>
  );
}
