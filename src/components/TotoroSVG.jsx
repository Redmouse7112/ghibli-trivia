export default function TotoroSVG({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      {/* Cuerpo */}
      <ellipse cx="50" cy="65" rx="32" ry="35" fill="#6b7c6b" />
      {/* Panza */}
      <ellipse cx="50" cy="72" rx="20" ry="24" fill="#c8d4b8" />
      {/* Marcas de panza */}
      <ellipse cx="50" cy="68" rx="8" ry="5" fill="#a8b898" opacity="0.6" />
      <ellipse cx="50" cy="76" rx="10" ry="4" fill="#a8b898" opacity="0.6" />
      <ellipse cx="50" cy="83" rx="8" ry="3" fill="#a8b898" opacity="0.6" />
      {/* Cabeza */}
      <ellipse cx="50" cy="38" rx="28" ry="26" fill="#6b7c6b" />
      {/* Orejas */}
      <ellipse cx="28" cy="16" rx="7" ry="14" fill="#6b7c6b" transform="rotate(-15 28 16)" />
      <ellipse cx="72" cy="16" rx="7" ry="14" fill="#6b7c6b" transform="rotate(15 72 16)" />
      {/* Interior orejas */}
      <ellipse cx="28" cy="16" rx="3" ry="8" fill="#8a9e7a" transform="rotate(-15 28 16)" />
      <ellipse cx="72" cy="16" rx="3" ry="8" fill="#8a9e7a" transform="rotate(15 72 16)" />
      {/* Ojos */}
      <ellipse cx="38" cy="35" rx="7" ry="8" fill="white" />
      <ellipse cx="62" cy="35" rx="7" ry="8" fill="white" />
      <circle cx="40" cy="36" r="4" fill="#1a1a2e" />
      <circle cx="64" cy="36" r="4" fill="#1a1a2e" />
      <circle cx="41" cy="34" r="1.5" fill="white" />
      <circle cx="65" cy="34" r="1.5" fill="white" />
      {/* Nariz */}
      <ellipse cx="50" cy="44" rx="4" ry="2.5" fill="#4a4a4a" />
      {/* Bigotes izquierda */}
      <line x1="20" y1="42" x2="44" y2="45" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="46" x2="44" y2="47" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="50" x2="44" y2="49" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      {/* Bigotes derecha */}
      <line x1="80" y1="42" x2="56" y2="45" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="80" y1="46" x2="56" y2="47" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="80" y1="50" x2="56" y2="49" stroke="#4a4a4a" strokeWidth="1.2" strokeLinecap="round" />
      {/* Boca */}
      <path d="M 44 50 Q 50 55 56 50" stroke="#4a4a4a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Patitas */}
      <ellipse cx="32" cy="96" rx="10" ry="5" fill="#5a6b5a" />
      <ellipse cx="68" cy="96" rx="10" ry="5" fill="#5a6b5a" />
    </svg>
  );
}