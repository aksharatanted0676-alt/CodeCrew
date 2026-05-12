export default function Crewmate({ color = "#c51111", size = 60 }) {
  return (
    <svg 
      viewBox="0 0 14 15" 
      width={size} 
      height={Math.round(size * 1.1)} 
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      style={{ overflow: 'visible' }}
    >
      {/* 1. SILHOUETTE (Outline & Shadow) */}
      <g fill="var(--panel-border)">
        {/* Shadow Drop */}
        <path d="M5 1h4v1h2v1h2v1h1v5h-1v1h-2v1h-1v3h3v3h-3v-3h-2v3h-3v-3h-1v-1h-2v-1h-1v-5h1v-1h2v-1z" fill="var(--shadow-color)" transform="translate(2, 2)" opacity="0.3" />
        
        {/* Main Outline Blocks */}
        <rect x="4" y="0" width="4" height="1" />
        <rect x="3" y="1" width="6" height="1" />
        <rect x="2" y="2" width="8" height="1" />
        <rect x="2" y="3" width="10" height="1" />
        <rect x="1" y="4" width="11" height="5" />
        <rect x="2" y="9" width="8" height="1" />
        <rect x="3" y="10" width="6" height="1" />
        <rect x="3" y="11" width="3" height="3" />
        <rect x="8" y="11" width="3" height="3" />
      </g>

      {/* 2. BODY COLOR */}
      <g fill={color}>
        <rect x="4" y="1" width="4" height="1" />
        <rect x="3" y="2" width="6" height="1" />
        <rect x="3" y="3" width="8" height="1" />
        <rect x="2" y="4" width="9" height="5" />
        <rect x="3" y="9" width="6" height="1" />
        <rect x="4" y="10" width="4" height="1" />
        <rect x="4" y="11" width="1" height="2" />
        <rect x="9" y="11" width="1" height="2" />
      </g>

      {/* 3. VISOR */}
      <g>
        <rect x="3" y="3" width="7" height="4" fill="var(--panel-border)" />
        <rect x="4" y="4" width="5" height="2" fill="#A8F0FF" />
        <rect x="7" y="4" width="1" height="1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
