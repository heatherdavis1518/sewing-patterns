/* ═══════════════════════════════════════
   GARMENT SVG ILLUSTRATION SYSTEM
   Dynamic SVG garments that update based
   on user selections
   ═══════════════════════════════════════ */

const GarmentSVG = {

  // Color palette for garment fills
  colors: {
    primary:   '#3B8C8C',
    secondary: '#D4A843',
    accent:    '#C45B3A',
    light:     '#E8E3DC',
    dark:      '#2C2C2C',
    fabric:    '#A8D5D5',
    outline:   '#2C2C2C',
    shadow:    '#D5D0C8'
  },

  // ─── CATALOG CARD SVGS ─────────────

  catalogIcon(type, bgColor) {
    const bg = bgColor || '#F5F0E8';
    const icons = {
      tshirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 40 L65 40 L75 35 L85 45 L95 55 L85 60 L82 55 L82 120 L38 120 L38 55 L35 60 L25 55 Z" fill="#3B8C8C" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 48 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      tank: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 40 L50 35 Q60 42 70 35 L78 40 L80 120 L40 120 Z" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M50 35 Q60 42 70 35" stroke="#2C2C2C" stroke-width="1" fill="none"/>
      </svg>`,

      henley: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 40 L65 40 L75 35 L85 45 L95 55 L85 60 L82 55 L82 120 L38 120 L38 55 L35 60 L25 55 Z" fill="#6B7C47" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 48 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
        <line x1="60" y1="42" x2="60" y2="70" stroke="#2C2C2C" stroke-width="1"/>
        <circle cx="60" cy="50" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="58" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="66" r="1.5" fill="#2C2C2C"/>
      </svg>`,

      buttonup: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 38 L65 38 L75 35 L85 45 L95 55 L85 60 L82 55 L82 120 L38 120 L38 55 L35 60 L25 55 Z" fill="#E8E3DC" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M48 35 L52 32 L60 28 L68 32 L72 35" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
        <rect x="48" y="32" width="24" height="6" rx="2" fill="#E8E3DC" stroke="#2C2C2C" stroke-width="1"/>
        <line x1="60" y1="38" x2="60" y2="120" stroke="#2C2C2C" stroke-width="1"/>
        <circle cx="60" cy="50" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="62" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="74" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="86" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="98" r="1.5" fill="#2C2C2C"/><circle cx="60" cy="110" r="1.5" fill="#2C2C2C"/>
      </svg>`,

      blouse: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 42 L48 35 L55 40 L65 40 L72 35 L82 42 L90 52 L82 56 L80 52 L78 115 Q60 125 42 115 L40 52 L38 56 L30 52 Z" fill="#C45B3A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 46 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      hoodie: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 48 L42 38 L52 34 L68 34 L78 38 L85 48 L95 58 L85 63 L82 58 L82 120 L38 120 L38 58 L35 63 L25 58 Z" fill="#7A5B7E" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M52 34 Q55 25 60 23 Q65 25 68 34" fill="#6A4B6E" stroke="#2C2C2C" stroke-width="1.5"/>
        <rect x="48" y="85" width="24" height="18" rx="4" fill="#6A4B6E" stroke="#2C2C2C" stroke-width="1"/>
      </svg>`,

      raglan: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 55 L38 120 L82 120 L82 55 Z" fill="#E8E3DC" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M38 55 L55 40 Q60 44 65 40 L82 55 L95 55 L85 45 L65 40 Q60 44 55 40 L35 45 L25 55 Z" fill="#C45B3A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 46 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      peplum: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M40 42 L48 35 L55 40 L65 40 L72 35 L80 42 L88 52 L80 56 L78 52 L76 80 L44 80 L42 52 L40 56 L32 52 Z" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M44 80 Q35 82 30 120 L90 120 Q85 82 76 80" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 46 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      tunic: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 40 L65 40 L75 35 L85 45 L95 55 L85 60 L82 55 L84 135 L36 135 L38 55 L35 60 L25 55 Z" fill="#3B8C8C" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 48 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      vest: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 40 L50 35 L58 40 L62 40 L70 35 L78 40 L78 115 L42 115 Z" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <line x1="60" y1="40" x2="60" y2="115" stroke="#2C2C2C" stroke-width="1"/>
        <path d="M58 40 Q60 45 62 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      jacket: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M32 48 L42 38 L52 34 L60 28 L68 34 L78 38 L88 48 L98 58 L88 63 L85 58 L85 125 L35 125 L35 58 L32 63 L22 58 Z" fill="#2C3E5A" stroke="#2C2C2C" stroke-width="1.5"/>
        <rect x="48" y="30" width="24" height="8" rx="2" fill="#2C3E5A" stroke="#2C2C2C" stroke-width="1"/>
        <line x1="60" y1="38" x2="60" y2="125" stroke="#2C2C2C" stroke-width="1"/>
        <path d="M50 38 L55 55 L60 38" fill="#3B5070" stroke="#2C2C2C" stroke-width="0.5"/>
        <path d="M60 38 L65 55 L70 38" fill="#3B5070" stroke="#2C2C2C" stroke-width="0.5"/>
      </svg>`,

      onesie: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 40 L65 40 L75 35 L85 45 L92 52 L85 56 L82 52 L80 90 L72 100 L72 115 L48 115 L48 100 L40 90 L38 52 L35 56 L28 52 Z" fill="#A8D5D5" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 46 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
        <circle cx="52" cy="112" r="2" fill="#2C2C2C"/><circle cx="60" cy="112" r="2" fill="#2C2C2C"/><circle cx="68" cy="112" r="2" fill="#2C2C2C"/>
      </svg>`,

      elasticpants: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 30 L82 30 L82 40 Q82 42 80 42 L75 70 L78 135 L65 135 L60 75 L55 135 L42 135 L45 70 L40 42 Q38 42 38 40 Z" fill="#3B8C8C" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M38 34 L82 34" stroke="#2C2C2C" stroke-width="1" stroke-dasharray="3 2"/>
      </svg>`,

      joggers: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 30 L82 30 L82 40 Q82 42 80 42 L75 70 L76 125 Q76 130 72 130 L66 130 Q62 130 62 125 L60 75 L58 125 Q58 130 54 130 L48 130 Q44 130 44 125 L45 70 L40 42 Q38 42 38 40 Z" fill="#7A5B7E" stroke="#2C2C2C" stroke-width="1.5"/>
        <line x1="42" y1="33" x2="50" y2="33" stroke="#2C2C2C" stroke-width="1"/>
      </svg>`,

      leggings: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 30 L78 30 L78 38 L72 70 L72 135 L62 135 L60 72 L58 135 L48 135 L48 70 L42 38 Z" fill="#2C2C2C" stroke="#2C2C2C" stroke-width="1.5"/>
      </svg>`,

      jeans: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 30 L82 30 L82 42 L76 70 L78 135 L65 135 L60 75 L55 135 L42 135 L44 70 L38 42 Z" fill="#2C3E5A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M38 38 L82 38" stroke="#D4A843" stroke-width="1.5"/>
        <rect x="42" y="42" width="14" height="16" rx="1" fill="none" stroke="#1E2E45" stroke-width="1"/>
        <rect x="64" y="42" width="14" height="16" rx="1" fill="none" stroke="#1E2E45" stroke-width="1"/>
      </svg>`,

      shorts: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 45 L82 45 L82 55 L78 95 L62 95 L60 80 L58 95 L42 95 L38 55 Z" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M38 50 L82 50" stroke="#2C2C2C" stroke-width="1" stroke-dasharray="3 2"/>
      </svg>`,

      gatheredskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M45 40 L75 40 L75 48 Q75 50 73 50 L95 135 L25 135 L47 50 Q45 50 45 48 Z" fill="#C45B3A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M47 50 L50 135" stroke="#2C2C2C" stroke-width="0.5" opacity="0.3"/>
        <path d="M55 50 L60 135" stroke="#2C2C2C" stroke-width="0.5" opacity="0.3"/>
        <path d="M65 50 L70 135" stroke="#2C2C2C" stroke-width="0.5" opacity="0.3"/>
        <path d="M73 50 L80 135" stroke="#2C2C2C" stroke-width="0.5" opacity="0.3"/>
      </svg>`,

      alineskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M48 40 L72 40 L72 48 L88 135 L32 135 L48 48 Z" fill="#6B7C47" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M48 44 L72 44" stroke="#2C2C2C" stroke-width="1"/>
      </svg>`,

      overalls: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 50 L82 50 L82 60 L76 85 L78 135 L65 135 L60 90 L55 135 L42 135 L44 85 L38 60 Z" fill="#2C3E5A" stroke="#2C2C2C" stroke-width="1.5"/>
        <rect x="46" y="50" width="28" height="24" rx="2" fill="#2C3E5A" stroke="#2C2C2C" stroke-width="1.5"/>
        <line x1="50" y1="30" x2="50" y2="50" stroke="#2C2C2C" stroke-width="2"/>
        <line x1="70" y1="30" x2="70" y2="50" stroke="#2C2C2C" stroke-width="2"/>
        <rect x="48" y="28" width="4" height="4" rx="1" fill="#D4A843" stroke="#2C2C2C" stroke-width="0.5"/>
        <rect x="68" y="28" width="4" height="4" rx="1" fill="#D4A843" stroke="#2C2C2C" stroke-width="0.5"/>
      </svg>`,

      bloomers: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M40 50 L80 50 L80 58 Q80 60 78 60 L82 85 Q82 95 72 95 L65 95 L60 78 L55 95 L48 95 Q38 95 38 85 L42 60 Q40 60 40 58 Z" fill="#E07B6A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M40 54 L80 54" stroke="#2C2C2C" stroke-width="1" stroke-dasharray="2 2"/>
      </svg>`,

      dress: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 40 L50 35 L55 38 L65 38 L70 35 L78 40 L85 48 L78 52 L76 48 L74 75 Q74 78 76 78 L92 135 L28 135 L44 78 Q46 78 46 75 L44 48 L42 52 L35 48 Z" fill="#C45B3A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 38 Q60 44 65 38" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
      </svg>`,

      tiefront: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M35 45 L45 35 L55 40 L65 40 L75 35 L85 45 L92 52 L85 56 L82 52 L80 95 L40 95 L38 52 L35 56 L28 52 Z" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M55 40 Q60 48 65 40" stroke="#2C2C2C" stroke-width="1.5" fill="none"/>
        <path d="M55 95 L52 105 L56 102 L60 112 L64 102 L68 105 L65 95" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
      </svg>`,

      wrapskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M45 40 L75 40 L75 48 L88 135 L32 135 L45 48 Z" fill="#3B8C8C" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M58 48 L45 135" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M72 42 L78 42 L80 52 L72 52" fill="none" stroke="#2C2C2C" stroke-width="1.5"/>
      </svg>`,

      circleskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <ellipse cx="60" cy="44" rx="14" ry="5" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M46 44 Q20 80 18 135 L102 135 Q100 80 74 44" fill="#D4A843" stroke="#2C2C2C" stroke-width="1.5"/>
      </svg>`,

      peasanttop: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M30 45 L42 40 L55 42 L65 42 L78 40 L90 45 L92 60 L85 60 L82 55 L84 120 L36 120 L38 55 L35 60 L28 60 Z" fill="#E07B6A" stroke="#2C2C2C" stroke-width="1.5"/>
        <path d="M42 40 L45 42 Q60 48 75 42 L78 40" stroke="#2C2C2C" stroke-width="1" fill="none"/>
        <path d="M30 45 Q32 55 28 60" stroke="#2C2C2C" stroke-width="0.5" fill="none"/>
        <path d="M90 45 Q88 55 92 60" stroke="#2C2C2C" stroke-width="0.5" fill="none"/>
      </svg>`
    };
    return icons[type] || icons.tshirt;
  },

  // ─── DYNAMIC PREVIEW SVG ───────────
  // Builds a garment SVG based on builder selections

  buildPreview(options) {
    const {
      garmentType, neckline, bodiceStyle, sleeveStyle,
      bottomStyle, length, closure, fabric
    } = options;

    const col = this._fabricColor(fabric);

    if (garmentType === 'Top' || garmentType === 'Dress') {
      return this._buildTop(col, neckline, bodiceStyle, sleeveStyle, length, closure, garmentType === 'Dress');
    } else if (garmentType === 'Bottom') {
      return this._buildBottom(col, bottomStyle, length, closure);
    } else if (garmentType === 'Skirt') {
      return this._buildSkirt(col, bottomStyle, length);
    }

    // Default empty
    return `<svg viewBox="0 0 180 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text x="90" y="150" text-anchor="middle" fill="#BBB" font-size="14" font-family="Inter">Select a garment type</text>
    </svg>`;
  },

  _fabricColor(fabric) {
    const map = {
      cotton_woven: '#A8D5D5', jersey_knit: '#C4B7D4', stretch_knit: '#2C2C2C',
      rib_knit: '#6B7C47', french_terry: '#7A5B7E', polar_fleece: '#D4A843',
      denim: '#2C3E5A', corduroy: '#B8912E', lightweight_sheer: '#F0DFA4',
      linen: '#E8E3DC', satin_silky: '#E07B6A', minky_plush: '#A8D5D5',
      quilted: '#C45B3A', wool_coating: '#6B6560'
    };
    return map[fabric] || '#3B8C8C';
  },

  _buildTop(col, neck, bodice, sleeve, length, closure, isDress) {
    const w = 180, h = 300;
    let bodyEnd = isDress ? 265 : (length === 'Crop (Above Waist)' ? 150 : length === 'Waist Length' ? 175 : length === 'Hip Length' ? 200 : length === 'Tunic (Mid-Thigh)' ? 230 : length === 'Dress Length (Knee)' ? 260 : length === 'Maxi (Ankle)' ? 285 : 200);

    // Neckline path
    let neckPath;
    const neckW = 30;
    switch(neck) {
      case 'V-Neck':       neckPath = `M${90-neckW} 55 L90 85 L${90+neckW} 55`; break;
      case 'Scoop Neck':   neckPath = `M${90-neckW} 50 Q90 80 ${90+neckW} 50`; break;
      case 'Square Neck':  neckPath = `M${90-neckW} 50 L${90-neckW} 68 L${90+neckW} 68 L${90+neckW} 50`; break;
      case 'Boat Neck':    neckPath = `M${90-neckW-8} 52 Q90 58 ${90+neckW+8} 52`; break;
      case 'Hood':         neckPath = `M${90-neckW} 50 Q${90-neckW-5} 30 90 20 Q${90+neckW+5} 30 ${90+neckW} 50`; break;
      default:             neckPath = `M${90-neckW} 50 Q90 65 ${90+neckW} 50`; break; // Crew
    }

    // Collar for specific necklines
    let collarSvg = '';
    if (neck === 'Peter Pan Collar') {
      collarSvg = `<path d="M55 50 Q45 65 35 60 Q50 55 55 50 Z" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>
                   <path d="M125 50 Q135 65 145 60 Q130 55 125 50 Z" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
      neckPath = `M60 50 Q90 65 120 50`;
    } else if (neck === 'Mandarin Collar') {
      collarSvg = `<rect x="58" y="42" width="64" height="10" rx="3" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
      neckPath = `M60 52 Q90 60 120 52`;
    } else if (neck === 'Shirt Collar') {
      collarSvg = `<path d="M60 52 L50 42 L65 48 L90 52 L115 48 L130 42 L120 52" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
      neckPath = `M60 52 Q90 60 120 52`;
    }

    // Sleeve paths
    let sleeveLeft = '', sleeveRight = '';
    const slvJoinY = 65;
    switch(sleeve) {
      case 'Sleeveless':
        break;
      case 'Cap Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} Q30 ${slvJoinY-5} 28 ${slvJoinY+15} L40 ${slvJoinY+20}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} Q150 ${slvJoinY-5} 152 ${slvJoinY+15} L140 ${slvJoinY+20}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case 'Short Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} L22 ${slvJoinY+5} L20 ${slvJoinY+40} L42 ${slvJoinY+35}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} L158 ${slvJoinY+5} L160 ${slvJoinY+40} L138 ${slvJoinY+35}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case '3/4 Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} L18 ${slvJoinY+8} L14 ${slvJoinY+80} L38 ${slvJoinY+70}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} L162 ${slvJoinY+8} L166 ${slvJoinY+80} L142 ${slvJoinY+70}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case 'Bell Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} L20 ${slvJoinY+8} L5 ${slvJoinY+100} L42 ${slvJoinY+80}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} L160 ${slvJoinY+8} L175 ${slvJoinY+100} L138 ${slvJoinY+80}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case 'Puff Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} Q22 ${slvJoinY-8} 18 ${slvJoinY+10} Q14 ${slvJoinY+35} 24 ${slvJoinY+40} L42 ${slvJoinY+35}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} Q158 ${slvJoinY-8} 162 ${slvJoinY+10} Q166 ${slvJoinY+35} 156 ${slvJoinY+40} L138 ${slvJoinY+35}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case 'Bishop Sleeve':
        sleeveLeft  = `<path d="M45 ${slvJoinY} L20 ${slvJoinY+8} Q8 ${slvJoinY+70} 18 ${slvJoinY+100} L32 ${slvJoinY+100} Q28 ${slvJoinY+70} 38 ${slvJoinY+60}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} L160 ${slvJoinY+8} Q172 ${slvJoinY+70} 162 ${slvJoinY+100} L148 ${slvJoinY+100} Q152 ${slvJoinY+70} 142 ${slvJoinY+60}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        break;
      case 'Raglan Sleeve':
        sleeveLeft  = `<path d="M70 50 L22 ${slvJoinY+5} L18 ${slvJoinY+90} L42 ${slvJoinY+75} L45 ${slvJoinY}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5" opacity="0.85"/>`;
        sleeveRight = `<path d="M110 50 L158 ${slvJoinY+5} L162 ${slvJoinY+90} L138 ${slvJoinY+75} L135 ${slvJoinY}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5" opacity="0.85"/>`;
        break;
      default: // Long Sleeve
        sleeveLeft  = `<path d="M45 ${slvJoinY} L18 ${slvJoinY+8} L12 ${slvJoinY+100} L38 ${slvJoinY+90}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
        sleeveRight = `<path d="M135 ${slvJoinY} L162 ${slvJoinY+8} L168 ${slvJoinY+100} L142 ${slvJoinY+90}" fill="${col}" stroke="#2C2C2C" stroke-width="1.5"/>`;
    }

    // Body shape
    let bodyPath;
    const waistNarrow = bodice === 'Fitted' ? 8 : bodice === 'Oversized' ? -4 : bodice === 'Empire Waist' ? 5 : 2;
    const waistY = bodice === 'Empire Waist' ? 100 : 130;

    if (isDress || bodyEnd > 220) {
      bodyPath = `M45 ${slvJoinY} L${45+waistNarrow} ${waistY} L${30} ${bodyEnd} L${150} ${bodyEnd} L${135-waistNarrow} ${waistY} L135 ${slvJoinY}`;
    } else if (bodice === 'Peplum') {
      const pepY = waistY + 5;
      bodyPath = `M45 ${slvJoinY} L${45+waistNarrow} ${waistY} L30 ${bodyEnd} L150 ${bodyEnd} L${135-waistNarrow} ${waistY} L135 ${slvJoinY}`;
    } else {
      bodyPath = `M45 ${slvJoinY} L${45+waistNarrow} ${waistY} L${42} ${bodyEnd} L${138} ${bodyEnd} L${135-waistNarrow} ${waistY} L135 ${slvJoinY}`;
    }

    // Closure details
    let closureSvg = '';
    if (closure === 'Button Front' || closure === 'Button Back') {
      for (let y = 70; y < bodyEnd - 10; y += 22) {
        closureSvg += `<circle cx="90" cy="${y}" r="2.5" fill="none" stroke="#2C2C2C" stroke-width="1"/>`;
      }
      closureSvg += `<line x1="90" y1="55" x2="90" y2="${bodyEnd}" stroke="#2C2C2C" stroke-width="0.5"/>`;
    } else if (closure === 'Zipper Front' || closure === 'Zipper Back' || closure === 'Zipper Side') {
      const zx = closure === 'Zipper Side' ? 135 : 90;
      closureSvg += `<line x1="${zx}" y1="55" x2="${zx}" y2="${Math.min(bodyEnd, waistY+20)}" stroke="#2C2C2C" stroke-width="1.5"/>`;
      closureSvg += `<rect x="${zx-2}" y="55" width="4" height="6" rx="1" fill="#D4A843" stroke="#2C2C2C" stroke-width="0.5"/>`;
    } else if (closure === 'Ties/Bow') {
      const tieY = bodyEnd;
      closureSvg += `<path d="M82 ${tieY} Q78 ${tieY+15} 84 ${tieY+12} L90 ${tieY+20} L96 ${tieY+12} Q102 ${tieY+15} 98 ${tieY}" fill="${col}" stroke="#2C2C2C" stroke-width="1"/>`;
    }

    return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="${bodyPath}" fill="${col}" stroke="#2C2C2C" stroke-width="2"/>
      ${sleeveLeft}${sleeveRight}
      <path d="${neckPath}" stroke="#2C2C2C" stroke-width="2" fill="${isDress ? col : '#FBF7F0'}"/>
      ${collarSvg}
      ${closureSvg}
    </svg>`;
  },

  _buildBottom(col, style, length, closure) {
    const w = 180, h = 300;
    let legEnd = length === 'Short (Mid-Thigh)' ? 150 : length === 'Bermuda (Above Knee)' ? 180 : length === 'Capri (Mid-Calf)' ? 220 : length === 'Ankle Length' ? 260 : length === 'Full Length' ? 275 : 275;

    if (style && (style.includes('Skirt') || style === 'Circle Skirt')) {
      return this._buildSkirt(col, style, length);
    }

    let svg;
    const isWide = style === 'Wide Leg' || style === 'Flared';
    const isTapered = style === 'Tapered/Jogger';
    const cuffed = isTapered;

    const legSpread = isWide ? 30 : isTapered ? 5 : 15;
    const midSpread = isWide ? 20 : 12;

    svg = `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 35 L130 35 L130 50 L${90+midSpread} 120 L${90+midSpread+legSpread} ${legEnd} L${90-midSpread-legSpread} ${legEnd} L${90-midSpread} 120 L50 50 Z" fill="${col}" stroke="#2C2C2C" stroke-width="2"/>
      <path d="M${90-midSpread} 120 L${90+midSpread} 120" stroke="#2C2C2C" stroke-width="1" opacity="0.3"/>
      <path d="M90 50 L90 120" stroke="#2C2C2C" stroke-width="0.5" opacity="0.2"/>
      <path d="M50 42 L130 42" stroke="#2C2C2C" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${cuffed ? `<rect x="${90-midSpread-legSpread}" y="${legEnd-8}" width="${(midSpread+legSpread)*2}" height="8" rx="2" fill="${col}" stroke="#2C2C2C" stroke-width="1"/>
                  <rect x="${90-midSpread-legSpread}" y="${legEnd-8}" width="${(midSpread+legSpread)*2}" height="8" rx="2" fill="${col}" stroke="#2C2C2C" stroke-width="1" transform="translate(${-(90-midSpread-legSpread)*2 + (midSpread+legSpread)*2}, 0) scale(-1,1)" />` : ''}
      ${closure === 'Zipper Front' ? `<line x1="90" y1="42" x2="90" y2="85" stroke="#2C2C2C" stroke-width="1.5"/><rect x="88" y="42" width="4" height="6" rx="1" fill="#D4A843" stroke="#2C2C2C" stroke-width="0.5"/>` : ''}
    </svg>`;

    return svg;
  },

  _buildSkirt(col, style, length) {
    const w = 180, h = 300;
    let skirtEnd = length === 'Short (Mid-Thigh)' ? 150 : length === 'Bermuda (Above Knee)' ? 180 : length === 'Capri (Mid-Calf)' ? 220 : length === 'Ankle Length' ? 260 : length === 'Full Length' ? 275 : length === 'Maxi' ? 285 : 220;

    if (style === 'Circle Skirt') {
      const flare = 60;
      return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="90" cy="50" rx="22" ry="8" fill="${col}" stroke="#2C2C2C" stroke-width="2"/>
        <path d="M68 50 Q${90-flare} ${(50+skirtEnd)/2} ${90-flare-10} ${skirtEnd} L${90+flare+10} ${skirtEnd} Q${90+flare} ${(50+skirtEnd)/2} 112 50" fill="${col}" stroke="#2C2C2C" stroke-width="2"/>
      </svg>`;
    }

    const flare = style === 'Gathered Skirt' ? 35 : style === 'A-Line Skirt' ? 25 : 15;
    const gatherLines = style === 'Gathered Skirt' ? [0.2, 0.4, 0.6, 0.8].map(f =>
      `<line x1="${90 - 20 + f*40}" y1="58" x2="${90 - flare - 10 + f*(flare*2+20)}" y2="${skirtEnd}" stroke="#2C2C2C" stroke-width="0.5" opacity="0.25"/>`
    ).join('') : '';

    return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M65 40 L115 40 L115 55 L${90+flare+10} ${skirtEnd} L${90-flare-10} ${skirtEnd} L65 55 Z" fill="${col}" stroke="#2C2C2C" stroke-width="2"/>
      <path d="M65 48 L115 48" stroke="#2C2C2C" stroke-width="1.5"/>
      ${gatherLines}
    </svg>`;
  }
};
