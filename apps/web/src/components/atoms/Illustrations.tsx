/**
 * Décor redessiné au trait (assets « Illustrations » de la maquette), en SVG inline
 * pour lire les variables CSS. Toujours décoratif : aria-hidden.
 */

interface ArtProps {
  className?: string;
}

/** Fenêtre : quatre carreaux blancs entre deux montants turquoise, nuages au trait. */
export function WindowArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 300 168" className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <rect x="30" y="8" width="14" height="160" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="256" y="8" width="14" height="160" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="44" y="20" width="212" height="128" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="150" y1="20" x2="150" y2="148" stroke="var(--ink)" strokeWidth="2" />
      <line x1="44" y1="84" x2="256" y2="84" stroke="var(--ink)" strokeWidth="2" />
      <path d="M64 70 q0 -14 14 -14 q4 -12 18 -10 q10 -10 22 0 q14 0 14 14 z" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
      <path d="M178 60 q0 -11 11 -11 q3 -9 14 -8 q8 -8 17 0 q11 0 11 11 z" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}

/** Nuage au trait. */
export function CloudArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true">
      <path d="M14 50 q0 -16 16 -16 q5 -14 21 -12 q12 -12 26 0 q16 0 16 16 z" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}

/** Baie serveur à trois tiroirs, voyants corail et turquoise. Sert aussi de repli si la 3D est indisponible. */
export function RackArt({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 140 130" className={className} aria-hidden="true">
      <rect x="6" y="6" width="128" height="116" fill="var(--floor)" stroke="var(--ink)" strokeWidth="2" />
      <line x1="6" y1="40" x2="134" y2="40" stroke="var(--ink)" strokeWidth="1" />
      <line x1="6" y1="74" x2="134" y2="74" stroke="var(--ink)" strokeWidth="1" />
      <line x1="6" y1="106" x2="134" y2="106" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="22" cy="23" r="4" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="36" cy="23" r="4" fill="var(--teal)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="22" cy="57" r="4" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1" />
      <circle cx="22" cy="90" r="4" fill="var(--teal)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="80" y="18" width="42" height="10" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="80" y="52" width="42" height="10" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="80" y="85" width="42" height="10" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}

/** Feuille volante (bande corail = « confidentiel »), posée par sa coordonnée haut-gauche et son angle. */
function Feuille({ x, y, r, bande = false }: { x: number; y: number; r: number; bande?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect width="34" height="44" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
      {bande && <rect width="34" height="9" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />}
      <line x1="6" y1="19" x2="27" y2="19" stroke="var(--ink)" strokeWidth="1.25" />
      <line x1="6" y1="27" x2="22" y2="27" stroke="var(--ink)" strokeWidth="1.25" />
      <line x1="6" y1="35" x2="27" y2="35" stroke="var(--ink)" strokeWidth="1.25" />
      <path d="M26 0 L34 8 L26 8 Z" fill="var(--blush)" stroke="var(--ink)" strokeWidth="1" />
    </g>
  );
}

/**
 * « Fuite de données » : un classeur dont les documents s'envolent, à côté d'un cadenas ouvert.
 * Dessin original au trait, collé au sol (la bande de sol déborde pour remplir toute la case).
 */
export function LeakArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 360 260"
      className={className}
      style={{ overflow: 'visible' }}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Sol */}
      <rect x="-600" y="226" width="1560" height="80" fill="var(--floor)" />
      <line x1="-600" y1="226" x2="960" y2="226" stroke="var(--ink)" strokeWidth="2" />

      {/* Nuage */}
      <path d="M296 40 q0 -12 12 -12 q4 -10 16 -9 q9 -8 19 0 q12 0 12 12 z" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1" />

      {/* Classeur : corps, ouverture sombre, deux feuilles coincées, tiroirs */}
      <rect x="44" y="112" width="108" height="114" fill="var(--teal)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="56" y="120" width="84" height="12" fill="var(--ink)" />
      <Feuille x={92} y={82} r={10} />
      <Feuille x={66} y={88} r={-6} bande />
      <rect x="50" y="132" width="88" height="40" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="80" y="146" width="28" height="7" fill="var(--blush)" stroke="var(--ink)" strokeWidth="1.25" />
      <rect x="50" y="180" width="88" height="40" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
      <rect x="80" y="194" width="28" height="7" fill="var(--blush)" stroke="var(--ink)" strokeWidth="1.25" />
      <rect x="56" y="186" width="14" height="9" fill="var(--blush)" stroke="var(--ink)" strokeWidth="1" />

      {/* Bulle « FUITE ! » */}
      <ellipse cx="70" cy="48" rx="46" ry="22" fill="var(--panel)" stroke="var(--ink)" strokeWidth="2" />
      <path d="M52 66 L40 94 L76 68" fill="var(--panel)" stroke="none" />
      <path d="M52 66 L40 94 L76 68" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
      <text x="70" y="55" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="22" fill="var(--ink)">
        FUITE !
      </text>

      {/* Documents qui s'envolent, traits de vitesse et petits carrés de données */}
      <Feuille x={146} y={56} r={16} bande />
      <Feuille x={196} y={34} r={-14} />
      <Feuille x={234} y={88} r={20} />
      <g stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" fill="none">
        <path d="M168 112 l-22 6" />
        <path d="M184 94 l-24 2" />
        <path d="M224 78 l-22 8" />
        <path d="M232 120 l-20 4" />
      </g>
      <rect x="186" y="20" width="7" height="7" transform="rotate(20 189 23)" fill="var(--coral)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="258" y="62" width="7" height="7" transform="rotate(-15 261 65)" fill="var(--teal)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="152" y="26" width="6" height="6" transform="rotate(30 155 29)" fill="var(--teal)" stroke="var(--ink)" strokeWidth="1" />

      {/* Cadenas ouvert : anse levée, serrure, étincelles */}
      <path d="M282 172 v-30 a19 19 0 0 1 38 0 v12" fill="none" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
      <rect x="270" y="172" width="62" height="54" fill="var(--coral)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="301" cy="194" r="6" fill="var(--ink)" />
      <rect x="298.5" y="198" width="5" height="14" fill="var(--ink)" />
      <g stroke="var(--ink)" strokeWidth="2" strokeLinecap="round">
        <path d="M340 150 v12 M334 156 h12" />
        <path d="M262 152 v8 M258 156 h8" />
      </g>
    </svg>
  );
}
