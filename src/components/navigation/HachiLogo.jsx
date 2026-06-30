// eslint-disable-next-line react/prop-types
const HachiLogo = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 512"
    className={className}
    role="img"
    aria-hidden="true"
  >
    <rect width="512" height="512" rx="34" fill="#0b0b0b" />
    <path
      d="M226 81 C226 144 210 190 175 232"
      fill="none"
      stroke="#ffffff"
      strokeWidth="27"
      strokeLinecap="butt"
    />
    <path
      d="M279 78 C282 145 300 191 337 230"
      fill="none"
      stroke="#ffffff"
      strokeWidth="27"
      strokeLinecap="butt"
    />
    <path
      d="M170 285 H342"
      fill="none"
      stroke="#ff4057"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <text
      x="256"
      y="360"
      fill="#ffffff"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="44"
      fontWeight="700"
      letterSpacing="14"
      textAnchor="middle"
    >
      HACHI
    </text>
  </svg>
)

export default HachiLogo
