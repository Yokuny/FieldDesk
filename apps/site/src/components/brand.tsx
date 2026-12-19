import symbol from '../../../../brand/logo/field-desk-tab.svg?url';
import symbolReversed from '../../../../brand/logo/field-desk-tab-reversed.svg?url';
import name from '../../../../brand/logo/field-desk-wordmark.svg?url';
import nameReversed from '../../../../brand/logo/field-desk-wordmark-reversed.svg?url';

// Field Desk brand of the site: the square symbol and the name, straight from their masters (brand/logo/README.md,
// AD-393), back to the start. `reversed` over the navy block.
export function Brand({ reversed }: { reversed?: boolean }) {
  return (
    <a href="/" className="flex w-fit shrink-0 items-center gap-2.5">
      <img src={reversed ? symbolReversed : symbol} alt="" width={34} height={34} />
      <img src={reversed ? nameReversed : name} alt="Field Desk" width={96} height={20} />
    </a>
  );
}
