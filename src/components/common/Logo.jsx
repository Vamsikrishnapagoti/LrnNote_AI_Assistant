import "./Logo.css";

function Logo({ size = "large" }) {
  // Center point
  const cx = 200;
  const cy = 198;

  // Hexagon radii
  const innerR = 33;
  const outerR = 54;

  // Inner nodes
  const innerNodes = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;

    return {
      x: cx + innerR * Math.cos(angle),
      y: cy + innerR * Math.sin(angle),
    };
  });

  // Outer nodes
  const outerNodes = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6;

    return {
      x: cx + outerR * Math.cos(angle),
      y: cy + outerR * Math.sin(angle),
    };
  });

  return (
  <svg
    className={`logo-svg ${size}`}
    viewBox="0 0 400 400"
    width="100"
    height="100"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="LrnNote AI Logo"
  >
    <defs>

      {/* Background Gradient */}
      <linearGradient
        id="tile-bg"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#0A0F24" />
        <stop offset="100%" stopColor="#111A3D" />
      </linearGradient>

      {/* Eye Gradient */}
      <linearGradient
        id="eye-grad"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%"
      >
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="50%" stopColor="#818CF8" />
        <stop offset="100%" stopColor="#A78BFA" />
      </linearGradient>

      {/* Small Glow */}
      <filter
        id="glow-sm"
        x="-60%"
        y="-60%"
        width="220%"
        height="220%"
      >
        <feGaussianBlur stdDeviation="2.5" result="blur" />

        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Large Glow */}
      <filter
        id="glow-lg"
        x="-80%"
        y="-80%"
        width="260%"
        height="260%"
      >
        <feGaussianBlur stdDeviation="5" result="blur" />

        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Iris Clip */}
      <clipPath id="eye-clip">
        <path
        d={`M 68,${cy} C 108,122 292,122 332,${cy} C 292,272 108,272 68,${cy} Z`}
        />
      </clipPath>

    </defs>

    {/* Background Tile */}

    <rect
      width="400"
      height="400"
      rx="90"
      fill="url(#tile-bg)"
    />

    {/* Ambient Halo */}

    <circle
    cx={cx}
    cy={cy}
    r="72"
    fill="#22D3EE"
    fillOpacity="0.04"
    />

    {/* Iris */}

    <circle
    cx={cx}
    cy={cy}
    r="61"
    fill="#050C1F"
    />

    {/* Neural Network */}
<g clipPath="url(#iris-clip)">

  {/* Outer Ring */}
  {outerNodes.map((n, i) => {

    const next = outerNodes[(i + 1) % 6];

    return (

      <line
        key={`outer-${i}`}
        x1={n.x}
        y1={n.y}
        x2={next.x}
        y2={next.y}
        stroke="#22D3EE"
        strokeWidth="0.8"
        opacity="0.25"
      />

    );

  })}

  {/* Spokes */}

  {innerNodes.map((n, i) => (

    <line
      key={`spoke-${i}`}
      x1={n.x}
      y1={n.y}
      x2={outerNodes[i].x}
      y2={outerNodes[i].y}
      stroke="#818CF8"
      strokeWidth="0.9"
      opacity="0.30"
    />

  ))}

  {/* Inner Ring */}

  {innerNodes.map((n, i) => {

    const next = innerNodes[(i + 1) % 6];

    return (

      <line
        key={`inner-${i}`}
        x1={n.x}
        y1={n.y}
        x2={next.x}
        y2={next.y}
        stroke="#818CF8"
        strokeWidth="1"
        opacity="0.40"
      />

    );

  })}

  {/* Center Spokes */}

  {innerNodes.map((n, i) => (

    <line
      key={`center-${i}`}
      x1={cx}
      y1={cy}
      x2={n.x}
      y2={n.y}
      stroke="#22D3EE"
      strokeWidth="1"
      opacity="0.35"
    />

  ))}

  {/* Outer Nodes */}

  {outerNodes.map((n, i) => (

    <circle
      key={`outer-node-${i}`}
      cx={n.x}
      cy={n.y}
      r="3"
      fill="#818CF8"
      opacity="0.60"
    />

  ))}

  {/* Inner Nodes */}

  {innerNodes.map((n, i) => (

    <circle
      key={`inner-node-${i}`}
      cx={n.x}
      cy={n.y}
      r="3.5"
      fill="#22D3EE"
      opacity="0.85"
      filter="url(#glow-sm)"
    />

  ))}

   </g>

  </svg>
);
}

export default Logo;