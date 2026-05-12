export default function Crewmate({ color = "#c51111", size = 60 }) {
  const h = Math.round(size * 1.2);
  return (
    <svg
      viewBox="0 0 100 120"
      width={size}
      height={h}
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: `drop-shadow(0 0 10px ${color}50)` }}
    >
      <ellipse cx="50" cy="30" rx="32" ry="28" fill={color} />
      <ellipse cx="50" cy="26" rx="22" ry="16" fill="#6cc8e8" opacity=".85" />
      <ellipse cx="50" cy="70" rx="36" ry="40" fill={color} />
      <rect x="76" y="50" width="18" height="28" rx="8" fill={color} opacity=".75" />
      <rect x="28" y="100" width="17" height="18" rx="7" fill={color} opacity=".85" />
      <rect x="55" y="100" width="17" height="18" rx="7" fill={color} opacity=".85" />
    </svg>
  );
}
