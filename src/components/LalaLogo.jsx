export default function LalaLogo({ size = 'md' }) {
  const isSmall = size === 'sm';
  const iconW = isSmall ? 38 : 48;
  const iconH = isSmall ? 34 : 42;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isSmall ? '6px' : '8px',
        userSelect: 'none',
      }}
    >
      <svg
        width={iconW}
        height={iconH}
        viewBox="0 0 56 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M36 9.5C35.2 6.8 31.5 5.4 27.2 5.6C16.2 6.2 7.5 14.5 7.5 26.2C7.5 30.2 8.4 33.4 9.8 35.8C8.2 36.2 7.4 37.6 8.1 39C8.8 40.3 10.6 40.5 11.9 39.6C14.8 42.2 19.6 43.2 25.5 42.8C30.2 42.5 34.4 40.7 36.8 38.4C37.8 37.4 37.7 35.8 36.5 35.1C34.2 33.8 31.6 34.5 29.2 35.3C24.5 36.8 18.8 35.6 16.5 30.8C14.3 26.2 15.8 20.1 20.4 17.5C24.4 15.2 29.8 15.5 33.6 13.7C35.5 12.8 36.5 11.2 36 9.5Z"
          fill="#B6BDD8"
        />
        <path
          d="M27.2 5.6C16.2 6.2 7.5 14.5 7.5 26.2C7.5 30.2 8.4 33.4 9.8 35.8C10.9 37.8 13.1 40 16.2 41.2C13.6 38.4 11.4 33.5 11.4 26.8C11.4 16.5 18.8 9.2 29.4 8.2C32.2 7.9 34.5 8.5 36 9.5C35.2 6.8 31.5 5.4 27.2 5.6Z"
          fill="#A7B0CE"
          opacity="0.55"
        />
        <ellipse
          cx="41.2"
          cy="34.2"
          rx="3.4"
          ry="2.3"
          transform="rotate(-24 41.2 34.2)"
          fill="#8E96B4"
        />
        <circle cx="22.8" cy="20.2" r="2.7" fill="#FFFFFF" />
        <circle cx="34.6" cy="20.6" r="2.7" fill="#B6BDD8" />
        <circle cx="34.3" cy="20.7" r="1.4" fill="#9AA3C2" />
        <path
          d="M20.2 28.5C20.2 23.4 23.9 19.6 28.7 19.6C33.5 19.6 37.1 23.4 37.1 28.5C37.1 32.8 34.8 36.8 29 36.8C23.4 36.8 20.2 32.9 20.2 28.5Z"
          fill="#FFFFFF"
        />
        <circle cx="25.6" cy="26.5" r="1.05" fill="#4D5266" />
        <circle cx="31.5" cy="26.5" r="1.05" fill="#4D5266" />
        <ellipse cx="28.55" cy="28.4" rx="1.2" ry="0.85" fill="#4D5266" />
        <path
          d="M27.3 29.8C27.9 30.5 29.2 30.5 29.8 29.8"
          stroke="#4D5266"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <circle cx="23.9" cy="28.3" r="1.1" fill="#E3E6F2" />
        <circle cx="33.2" cy="28.3" r="1.1" fill="#E3E6F2" />
      </svg>

      <span
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
          fontWeight: 700,
          lineHeight: 0.96,
          color: '#2F3443',
          letterSpacing: '0.03em',
          fontSize: isSmall ? '15px' : '19px',
        }}
      >
        <span>LALA</span>
        <span>STORE</span>
      </span>
    </span>
  );
}
