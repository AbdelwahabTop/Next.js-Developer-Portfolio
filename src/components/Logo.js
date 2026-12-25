import Link from "next/link";

// The mark from the brand files: a ring and an amber cursor bar that read as "a".
const Logo = () => (
  <Link href="/" scroll={false} className="block" aria-label="Abdelwahab Amged, home">
    <svg viewBox="7 14 82.5 72" className="h-12 w-auto" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M67 23.167A36 36 0 1 0 67 76.833ZM43 31A19 19 0 1 1 43 69A19 19 0 1 1 43 31Z"
        className="fill-dark dark:fill-light"
      />
      <rect x="72.5" y="14" width="17" height="72" className="fill-primaryDark" />
    </svg>
  </Link>
);

export default Logo;
