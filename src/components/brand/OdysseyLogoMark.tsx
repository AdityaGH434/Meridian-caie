interface OdysseyLogoMarkProps {
  className?: string;
  variant?: 'navbar' | 'ship';
}

/**
 * Minimalist geometric Odyssey caravel + meridian horizon mark.
 * Used beside the Meridian CAIE wordmark in the top bar and gliding along the
 * Cambrillion Meridian Navigation Track.
 */
export function OdysseyLogoMark({
  className = 'h-5 w-5',
  variant = 'navbar',
}: OdysseyLogoMarkProps) {
  if (variant === 'ship') {
    return (
      <svg
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Main illuminated sail */}
        <path
          d="M17.5 3.5C22.4 7.2 25.2 12.2 25.6 18H17.5V3.5Z"
          fill="currentColor"
          fillOpacity="0.96"
        />
        {/* Aft jib sail */}
        <path
          d="M15.8 7.5C12.3 10.4 10.4 13.8 10.2 18H15.8V7.5Z"
          fill="currentColor"
          fillOpacity="0.62"
        />
        {/* Mast & pennant */}
        <path
          d="M16.7 2.2V19.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16.7 2.4L21.2 4.1L16.7 5.6V2.4Z"
          fill="#64D2FF"
        />
        {/* Sleek sculpted Odyssey hull */}
        <path
          d="M4.8 19.6H31.2C29.4 23.2 26.2 25 22 25H13C8.8 25 6.2 23.1 4.8 19.6Z"
          fill="currentColor"
        />
        {/* Bow highlight */}
        <path
          d="M28.5 19.6L32.8 17.8L30.8 21.1"
          stroke="#64D2FF"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle meridian horizon arc */}
      <path
        d="M2.5 18.8C6.6 16.5 10.4 15.6 14 15.6C17.6 15.6 21.4 16.5 25.5 18.8"
        stroke="url(#odyssey-meridian-grad)"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Lower meridian echo */}
      <path
        d="M6.2 21.2C8.9 20.1 11.5 19.6 14 19.6C16.5 19.6 19.1 20.1 21.8 21.2"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Minimalist primary sail */}
      <path
        d="M14.6 3.1C18.5 5.9 20.6 9.8 20.8 14.1H14.6V3.1Z"
        fill="currentColor"
      />
      {/* Secondary counter sail */}
      <path
        d="M13.1 6.4C10.5 8.5 9.1 11.2 9 14.1H13.1V6.4Z"
        fill="#0071E3"
      />
      {/* Hull crest above horizon */}
      <path
        d="M6.5 15.4H21.8C20.6 17 18.8 17.7 16.2 17.7H11.8C9.2 17.7 7.6 17 6.5 15.4Z"
        fill="currentColor"
      />
      {/* North star meridian glint */}
      <circle cx="14.6" cy="2.6" r="1.15" fill="#0A84FF" />
      <defs>
        <linearGradient
          id="odyssey-meridian-grad"
          x1="2.5"
          y1="18.8"
          x2="25.5"
          y2="18.8"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0071E3" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#0A84FF" />
          <stop offset="1" stopColor="#64D2FF" stopOpacity="0.55" />
        </linearGradient>
      </defs>
    </svg>
  );
}
