import type { MaterialId } from '../i18n/types';

interface MaterialDiagramProps {
  id: MaterialId;
}

/**
 * Architectural technical material schematics inspired by the SC logo's
 * geometric brick-block motif. Zero external image dependencies for instant
 * mobile load times and crisp contrast in outdoor sunlight.
 */
export function MaterialDiagram({ id }: MaterialDiagramProps) {
  switch (id) {
    case 'reti':
      return (
        <svg
          viewBox="0 0 320 140"
          className="h-full w-full"
          role="img"
          aria-hidden="true"
        >
          <rect width="320" height="140" fill="#F4F3F1" />
          {/* Architectural measurement grid */}
          <path
            d="M0 35H320M0 70H320M0 105H320M80 0V140M160 0V140M240 0V140"
            stroke="#E2E2E2"
            strokeWidth="1"
          />
          {/* Graded River Sand Heap Profile */}
          <path
            d="M24 118 L112 42 L176 42 L296 118 Z"
            fill="#D4B896"
            stroke="#0D0D0D"
            strokeWidth="1.5"
          />
          <path
            d="M46 118 L120 56 L170 56 L264 118 Z"
            fill="#C6A67F"
            opacity="0.7"
          />
          {/* Sieve grain dots */}
          <g fill="#0D0D0D" opacity="0.55">
            <circle cx="122" cy="74" r="1.5" />
            <circle cx="140" cy="68" r="1.2" />
            <circle cx="158" cy="76" r="1.5" />
            <circle cx="105" cy="92" r="1.4" />
            <circle cx="132" cy="96" r="1.3" />
            <circle cx="164" cy="90" r="1.5" />
            <circle cx="192" cy="95" r="1.2" />
            <circle cx="215" cy="104" r="1.5" />
            <circle cx="88" cy="106" r="1.4" />
            <circle cx="150" cy="108" r="1.3" />
          </g>
          {/* Red elevation callout */}
          <line x1="144" y1="24" x2="144" y2="42" stroke="#E61E14" strokeWidth="2" />
          <rect x="132" y="16" width="24" height="6" fill="#E61E14" />
          <line x1="20" y1="118" x2="300" y2="118" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );

    case 'eat':
      return (
        <svg
          viewBox="0 0 320 140"
          className="h-full w-full"
          role="img"
          aria-hidden="true"
        >
          <rect width="320" height="140" fill="#F4F3F1" />
          <path
            d="M0 35H320M0 70H320M0 105H320M80 0V140M160 0V140M240 0V140"
            stroke="#E2E2E2"
            strokeWidth="1"
          />
          {/* Running-bond high-strength brick wall motif echoing SC logo blocks */}
          {/* Bottom Course */}
          <rect x="34" y="90" width="76" height="28" fill="#B9412C" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="114" y="90" width="76" height="28" fill="#C94B34" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="194" y="90" width="76" height="28" fill="#B9412C" stroke="#0D0D0D" strokeWidth="1.5" />
          {/* Middle Course */}
          <rect x="58" y="58" width="76" height="28" fill="#E61E14" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="138" y="58" width="76" height="28" fill="#C94B34" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="218" y="58" width="52" height="28" fill="#0D0D0D" stroke="#0D0D0D" strokeWidth="1.5" />
          {/* Top Course */}
          <rect x="82" y="26" width="76" height="28" fill="#C94B34" stroke="#0D0D0D" strokeWidth="1.5" />
          <rect x="162" y="26" width="76" height="28" fill="#E61E14" stroke="#0D0D0D" strokeWidth="1.5" />
          {/* Dimension base line */}
          <line x1="20" y1="118" x2="300" y2="118" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );

    case 'kapchi':
      return (
        <svg
          viewBox="0 0 320 140"
          className="h-full w-full"
          role="img"
          aria-hidden="true"
        >
          <rect width="320" height="140" fill="#F4F3F1" />
          <path
            d="M0 35H320M0 70H320M0 105H320M80 0V140M160 0V140M240 0V140"
            stroke="#E2E2E2"
            strokeWidth="1"
          />
          {/* Angular Crushed Stone Aggregate (10mm left / 20mm right) */}
          <g stroke="#0D0D0D" strokeWidth="1.5" strokeLinejoin="miter">
            {/* 20mm heavy polygons */}
            <polygon points="168,116 184,84 214,88 222,116" fill="#525252" />
            <polygon points="224,116 236,80 272,88 282,116" fill="#6E6E6E" />
            <polygon points="196,82 214,50 248,58 238,84" fill="#404040" />
            <polygon points="244,82 260,54 288,68 276,88" fill="#787878" />
            <polygon points="172,78 190,56 210,64 198,84" fill="#8A8A8A" />
            {/* 10mm finer angular grit */}
            <polygon points="48,116 58,96 76,100 80,116" fill="#6B6B6B" />
            <polygon points="82,116 92,94 114,98 118,116" fill="#4A4A4A" />
            <polygon points="120,116 132,96 150,102 152,116" fill="#7D7D7D" />
            <polygon points="68,94 82,76 100,82 94,96" fill="#8C8C8C" />
            <polygon points="102,94 116,74 136,82 128,96" fill="#5C5C5C" />
            <polygon points="88,74 102,58 118,64 110,76" fill="#E61E14" />
          </g>
          {/* Clean size labels */}
          <line x1="160" y1="22" x2="160" y2="118" stroke="#E61E14" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="52" y="34" fontSize="11" fontWeight="700" fill="#0D0D0D" fontFamily="Plus Jakarta Sans, sans-serif">10MM</text>
          <text x="234" y="34" fontSize="11" fontWeight="700" fill="#0D0D0D" fontFamily="Plus Jakarta Sans, sans-serif">20MM</text>
          <line x1="20" y1="118" x2="300" y2="118" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );

    case 'tiles':
      return (
        <svg
          viewBox="0 0 320 140"
          className="h-full w-full"
          role="img"
          aria-hidden="true"
        >
          <rect width="320" height="140" fill="#F4F3F1" />
          <path
            d="M0 35H320M0 70H320M0 105H320M80 0V140M160 0V140M240 0V140"
            stroke="#E2E2E2"
            strokeWidth="1"
          />
          {/* Pitched Ceramic Interlocking Roof Tile Profile */}
          <g stroke="#0D0D0D" strokeWidth="1.5">
            {/* Upper tier tiles */}
            <polygon points="56,54 112,28 156,28 100,54" fill="#E61E14" />
            <polygon points="104,54 160,28 204,28 148,54" fill="#C4301E" />
            <polygon points="152,54 208,28 252,28 196,54" fill="#E61E14" />
            <polygon points="200,54 256,28 286,28 230,54" fill="#0D0D0D" />
            {/* Mid tier tiles */}
            <polygon points="40,86 96,58 140,58 84,86" fill="#C4301E" />
            <polygon points="88,86 144,58 188,58 132,86" fill="#E61E14" />
            <polygon points="136,86 192,58 236,58 180,86" fill="#C4301E" />
            <polygon points="184,86 240,58 284,58 228,86" fill="#E61E14" />
            {/* Lower overlap eaves */}
            <polygon points="28,116 84,90 128,90 72,116" fill="#B53827" />
            <polygon points="76,116 132,90 176,90 120,116" fill="#C4301E" />
            <polygon points="124,116 180,90 224,90 168,116" fill="#B53827" />
            <polygon points="172,116 228,90 272,90 216,116" fill="#C4301E" />
          </g>
          <line x1="20" y1="118" x2="300" y2="118" stroke="#0D0D0D" strokeWidth="2" />
        </svg>
      );
  }
}
