interface BowlLogoProps {
  className?: string;
  bowlColor?: string;
  strokeColor?: string;
  steamColor?: string;
}

export function BowlLogo({
  className = "h-9 w-9",
  bowlColor = "#2E8555",
  strokeColor = "currentColor",
  steamColor = "currentColor",
}: BowlLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rising steam */}
      <path
        d="M19 15C17.6 12.6 20.4 10.6 19 8"
        stroke={steamColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M25.5 14C24.2 11.4 27 9.4 25.5 6.8"
        stroke={steamColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Chopsticks */}
      <path
        d="M28 22L40.5 13.5"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M30 23.5L42 18"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bowl body */}
      <path
        d="M7 22.5H39C39 32.165 31.837 38.5 23 38.5C14.163 38.5 7 32.165 7 22.5Z"
        fill={bowlColor}
      />
      {/* Bowl rim */}
      <path
        d="M6.5 22.5H39.5"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Bowl base */}
      <path
        d="M17.5 40.5H28.5"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
