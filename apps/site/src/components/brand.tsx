import symbol from '../../../../brand/logo/field-desk-tab.svg?url';
import name from '../../../../brand/logo/field-desk-wordmark.svg?url';

// Field Desk brand of the site: the square symbol and the name, straight from their masters (brand/logo/README.md,
// AD-393), back to the start.
export function Brand() {
  return (
    <a href="/" className="flex w-fit shrink-0 items-center gap-2.5">
      <img src={symbol} alt="" width={34} height={34} />
      <img src={name} alt="Field Desk" width={96} height={20} />
    </a>
  );
}
