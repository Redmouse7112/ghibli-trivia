export default function RobotSVG({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Cuerpo principal */}
      <rect x="28" y="45" width="44" height="38" rx="4" fill="#8b9bb4" />
      {/* Detalle pecho */}
      <rect x="35" y="52" width="30" height="18" rx="3" fill="#6b7e9a" />
      {/* Cristal pecho - brillo */}
      <ellipse cx="50" cy="61" rx="10" ry="7" fill="#4a90d9" opacity="0.7" />
      <ellipse cx="47" cy="58" rx="4" ry="3" fill="white" opacity="0.3" />
      {/* Cabeza */}
      <rect x="30" y="18" width="40" height="30" rx="6" fill="#9aabb8" />
      {/* Visera/visor */}
      <rect x="34" y="23" width="32" height="16" rx="4" fill="#1a2a3a" />
      {/* Ojos brillantes */}
      <ellipse cx="42" cy="31" rx="5" ry="5" fill="#e8c97a" opacity="0.9" />
      <ellipse cx="58" cy="31" rx="5" ry="5" fill="#e8c97a" opacity="0.9" />
      <circle cx="42" cy="31" r="2.5" fill="#c9a84c" />
      <circle cx="58" cy="31" r="2.5" fill="#c9a84c" />
      <circle cx="43" cy="30" r="1" fill="white" opacity="0.8" />
      <circle cx="59" cy="30" r="1" fill="white" opacity="0.8" />
      {/* Antena */}
      <line x1="50" y1="18" x2="50" y2="8" stroke="#8b9bb4" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="6" r="4" fill="#e8c97a" />
      <circle cx="50" cy="6" r="2" fill="#c9a84c" />
      {/* Cuello */}
      <rect x="42" y="46" width="16" height="6" rx="2" fill="#7a8fa8" />
      {/* Brazos */}
      <rect x="10" y="47" width="18" height="10" rx="5" fill="#8b9bb4" />
      <rect x="72" y="47" width="18" height="10" rx="5" fill="#8b9bb4" />
      {/* Manos */}
      <circle cx="12" cy="52" r="5" fill="#7a8fa8" />
      <circle cx="88" cy="52" r="5" fill="#7a8fa8" />
      {/* Piernas */}
      <rect x="34" y="82" width="12" height="14" rx="3" fill="#7a8fa8" />
      <rect x="54" y="82" width="12" height="14" rx="3" fill="#7a8fa8" />
      {/* Pies */}
      <rect x="31" y="92" width="18" height="8" rx="4" fill="#6b7e9a" />
      <rect x="51" y="92" width="18" height="8" rx="4" fill="#6b7e9a" />
      {/* Detalles laterales cuerpo */}
      <circle cx="32" cy="58" r="3" fill="#6b7e9a" />
      <circle cx="68" cy="58" r="3" fill="#6b7e9a" />
      <rect x="36" y="72" width="8" height="4" rx="2" fill="#4a90d9" opacity="0.6" />
      <rect x="56" y="72" width="8" height="4" rx="2" fill="#4a90d9" opacity="0.6" />
    </svg>
  );
}