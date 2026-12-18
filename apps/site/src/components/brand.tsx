import logo from '../../../../brand/logo/field-desk-horizontal.svg?url';

// Field Desk brand of the site: the main version of the logo, straight from its master (brand/logo/README.md), back
// to the start.
export function Brand() {
  return (
    <a href="/" className="w-fit shrink-0">
      <img src={logo} alt="Field Desk" width={157} height={36} />
    </a>
  );
}
