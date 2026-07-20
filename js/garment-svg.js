/* ═══════════════════════════════════════
   GARMENT SVG — Fashion Illustration Style
   Refined silhouettes, clean lines
   ═══════════════════════════════════════ */

const GarmentSVG = {

  _fabricColor(fabric) {
    const map = {
      cotton_woven: '#C49A6C', jersey_knit: '#8FA06A', stretch_knit: '#3A3028',
      rib_knit: '#5A6B3C', french_terry: '#A0724A', polar_fleece: '#C9943E',
      denim: '#5C7A50', corduroy: '#B8912E', lightweight_sheer: '#E8D5A9',
      linen: '#E0C47A', satin_silky: '#C2552A', minky_plush: '#D4A843',
      quilted: '#B85C3A', wool_coating: '#6B4226'
    };
    return map[fabric] || '#A8BFA0';
  },

  // ─── CATALOG CARD ICONS ────────────
  // Clean fashion-sketch silhouettes

  catalogIcon(type, bgColor) {
    const bg = bgColor || 'none';
    const stroke = '#5C7A50';
    const fill = '#DDE8D6';
    const accent = '#C5A46D';

    const icons = {

      tshirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L48 38 Q60 45 72 38 L78 50 L90 56 L84 65 L78 60 L78 128 L42 128 L42 60 L36 65 L30 56 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M48 38 Q60 45 72 38" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,

      tank: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M46 42 Q60 50 74 42 L76 128 L44 128 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M46 42 Q60 50 74 42" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,

      henley: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L48 38 Q60 45 72 38 L78 50 L90 56 L84 65 L78 60 L78 128 L42 128 L42 60 L36 65 L30 56 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="60" y1="44" x2="60" y2="74" stroke="${stroke}" stroke-width="1.2"/>
        <circle cx="60" cy="52" r="1.2" fill="${stroke}"/><circle cx="60" cy="60" r="1.2" fill="${stroke}"/><circle cx="60" cy="68" r="1.2" fill="${stroke}"/>
      </svg>`,

      buttonup: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 52 L48 38 L54 34 Q60 30 66 34 L72 38 L78 52 L90 56 L84 65 L78 60 L78 128 L42 128 L42 60 L36 65 L30 56 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M54 34 L58 38 L60 34 L62 38 L66 34" fill="none" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="60" y1="38" x2="60" y2="128" stroke="${stroke}" stroke-width="0.8" opacity="0.6"/>
        <circle cx="60" cy="52" r="1.2" fill="${stroke}"/><circle cx="60" cy="65" r="1.2" fill="${stroke}"/><circle cx="60" cy="78" r="1.2" fill="${stroke}"/><circle cx="60" cy="91" r="1.2" fill="${stroke}"/><circle cx="60" cy="104" r="1.2" fill="${stroke}"/><circle cx="60" cy="117" r="1.2" fill="${stroke}"/>
      </svg>`,

      blouse: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M44 48 L50 38 Q60 46 70 38 L76 48 L86 54 L80 62 L76 58 L74 120 Q60 128 46 120 L44 58 L40 62 L34 54 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M50 38 Q60 46 70 38" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,

      hoodie: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 54 L46 42 L54 36 L66 36 L74 42 L78 54 L90 58 L84 66 L78 62 L78 128 L42 128 L42 62 L36 66 L30 58 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M54 36 Q56 26 60 24 Q64 26 66 36" fill="none" stroke="${stroke}" stroke-width="1.5"/>
        <path d="M50 90 Q60 88 70 90 L70 106 Q60 104 50 106 Z" fill="none" stroke="${stroke}" stroke-width="1" opacity="0.5"/>
      </svg>`,

      raglan: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 62 L42 128 L78 128 L78 62 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M42 62 L52 40 Q60 46 68 40 L78 62 L90 58 L78 46 L68 40 Q60 46 52 40 L42 46 L30 58 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" opacity="0.8"/>
        <line x1="42" y1="62" x2="52" y2="40" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3 2"/>
        <line x1="78" y1="62" x2="68" y2="40" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="3 2"/>
      </svg>`,

      peplum: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M44 48 L50 38 Q60 45 70 38 L76 48 L86 54 L80 60 L76 56 L72 86 L48 86 L44 56 L40 60 L34 54 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M48 86 Q38 90 34 128 L86 128 Q82 90 72 86" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
      </svg>`,

      tunic: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L48 38 Q60 45 72 38 L78 50 L90 56 L84 65 L78 60 L80 138 L40 138 L42 60 L36 65 L30 56 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`,

      tiefront: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L48 38 Q60 45 72 38 L78 50 L90 56 L84 64 L78 60 L76 98 L44 98 L42 60 L36 64 L30 56 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M54 98 L50 112 L56 108 L60 118 L64 108 L70 112 L66 98" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,

      peasanttop: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M34 50 L44 44 Q60 52 76 44 L86 50 L88 66 L82 66 L78 60 L80 128 L40 128 L42 60 L38 66 L32 66 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M44 44 Q60 52 76 44" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      </svg>`,

      vest: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M46 42 Q60 48 74 42 L74 122 L46 122 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="60" y1="46" x2="60" y2="122" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/>
        <path d="M46 42 L46 50 Q46 56 42 56" fill="none" stroke="${stroke}" stroke-width="1.2"/>
        <path d="M74 42 L74 50 Q74 56 78 56" fill="none" stroke="${stroke}" stroke-width="1.2"/>
      </svg>`,

      jacket: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M38 54 L44 40 L54 34 Q60 30 66 34 L76 40 L82 54 L94 60 L88 68 L82 64 L82 130 L38 130 L38 64 L32 68 L26 60 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M54 34 L58 42 L60 34 L62 42 L66 34" fill="none" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="60" y1="40" x2="60" y2="130" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/>
        <path d="M52 40 L56 58 L60 40" fill="none" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/>
        <path d="M68 40 L64 58 L60 40" fill="none" stroke="${stroke}" stroke-width="0.8" opacity="0.4"/>
      </svg>`,

      onesie: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L48 38 Q60 45 72 38 L78 50 L88 55 L82 62 L78 58 L76 94 L70 104 L70 118 L50 118 L50 104 L44 94 L42 58 L38 62 L32 55 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="54" cy="115" r="1.5" fill="${stroke}"/><circle cx="60" cy="115" r="1.5" fill="${stroke}"/><circle cx="66" cy="115" r="1.5" fill="${stroke}"/>
      </svg>`,

      elasticpants: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 32 L78 32 L78 44 L72 76 L74 138 L64 138 L60 80 L56 138 L46 138 L48 76 L42 44 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M42 38 L78 38" stroke="${stroke}" stroke-width="1" stroke-dasharray="3 2"/>
      </svg>`,

      joggers: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 32 L78 32 L78 44 L72 76 L73 126 Q73 132 68 132 L64 132 L60 80 L56 132 L52 132 Q47 132 47 126 L48 76 L42 44 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M46 36 L52 36" stroke="${stroke}" stroke-width="1.2"/>
      </svg>`,

      leggings: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M46 32 L74 32 L74 42 L70 76 L70 138 L63 138 L60 80 L57 138 L50 138 L50 76 L46 42 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`,

      jeans: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 32 L78 32 L78 44 L72 76 L74 138 L64 138 L60 80 L56 138 L46 138 L48 76 L42 44 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M42 40 L78 40" stroke="${accent}" stroke-width="1.5"/>
        <path d="M46 46 L56 46 L56 60 L46 60 Z" fill="none" stroke="${stroke}" stroke-width="0.8" opacity="0.5"/>
        <path d="M64 46 L74 46 L74 60 L64 60 Z" fill="none" stroke="${stroke}" stroke-width="0.8" opacity="0.5"/>
      </svg>`,

      shorts: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 50 L78 50 L78 60 L74 98 L64 98 L60 78 L56 98 L46 98 L42 60 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M42 56 L78 56" stroke="${stroke}" stroke-width="1" stroke-dasharray="3 2"/>
      </svg>`,

      gatheredskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M48 42 L72 42 L72 52 L90 138 L30 138 L48 52 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M50 52 L52 138" stroke="${stroke}" stroke-width="0.5" opacity="0.25"/>
        <path d="M58 52 L62 138" stroke="${stroke}" stroke-width="0.5" opacity="0.25"/>
        <path d="M66 52 L72 138" stroke="${stroke}" stroke-width="0.5" opacity="0.25"/>
        <path d="M48 48 L72 48" stroke="${stroke}" stroke-width="1.2"/>
      </svg>`,

      alineskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M50 42 L70 42 L70 50 L84 138 L36 138 L50 50 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M50 48 L70 48" stroke="${stroke}" stroke-width="1.2"/>
      </svg>`,

      circleskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <ellipse cx="60" cy="48" rx="14" ry="6" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M46 48 Q22 85 20 138 L100 138 Q98 85 74 48" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
      </svg>`,

      wrapskirt: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M48 42 L72 42 L72 50 L86 138 L34 138 L48 50 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M56 50 L44 138" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,

      overalls: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M42 54 L78 54 L78 64 L72 90 L74 138 L64 138 L60 94 L56 138 L46 138 L48 90 L42 64 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M48 54 L48 76 L72 76 L72 54" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
        <line x1="52" y1="32" x2="52" y2="54" stroke="${stroke}" stroke-width="1.8"/>
        <line x1="68" y1="32" x2="68" y2="54" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="50" y="30" width="4" height="4" rx="1" fill="${accent}" stroke="${stroke}" stroke-width="0.8"/>
        <rect x="66" y="30" width="4" height="4" rx="1" fill="${accent}" stroke="${stroke}" stroke-width="0.8"/>
      </svg>`,

      bloomers: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M44 54 L76 54 L76 62 Q78 64 78 66 L80 88 Q80 98 72 98 L66 98 L60 80 L54 98 L48 98 Q40 98 40 88 L42 66 Q42 64 44 62 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M44 58 L76 58" stroke="${stroke}" stroke-width="1" stroke-dasharray="2 2"/>
      </svg>`,

      dress: `<svg viewBox="0 0 120 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="160" rx="8" fill="${bg}"/>
        <path d="M46 44 L52 36 Q60 43 68 36 L74 44 L82 50 L76 56 L74 52 L72 78 Q72 82 76 82 L90 140 L30 140 L44 82 Q48 82 48 78 L46 52 L44 56 L38 50 Z"
          fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M52 36 Q60 43 68 36" fill="none" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`
    };
    return icons[type] || icons.tshirt;
  },

  // ─── DYNAMIC PREVIEW ─────────────

  buildPreview(options) {
    const { garmentType, neckline, bodiceStyle, sleeveStyle, bottomStyle, length, closure, fabric } = options;
    const col = this._fabricColor(fabric);

    if (garmentType === 'Top' || garmentType === 'Dress') {
      return this._buildTop(col, neckline, bodiceStyle, sleeveStyle, length, closure, garmentType === 'Dress');
    } else if (garmentType === 'Bottom') {
      return this._buildBottom(col, bottomStyle, length, closure);
    } else if (garmentType === 'Skirt') {
      return this._buildSkirt(col, bottomStyle, length);
    }

    return `<svg viewBox="0 0 180 300" fill="none"><text x="90" y="150" text-anchor="middle" fill="#B8A898" font-size="13" font-family="Inter,sans-serif">Select a garment type</text></svg>`;
  },

  _buildTop(col, neck, bodice, sleeve, length, closure, isDress) {
    const stroke = '#5C7A50';
    const w = 180, h = 300;
    let bodyEnd = isDress ? 265 : (length === 'Crop (Above Waist)' ? 145 : length === 'Waist Length' ? 170 : length === 'Hip Length' ? 200 : length === 'Tunic (Mid-Thigh)' ? 230 : length === 'Mini (Mid-Thigh)' ? 200 : length === 'Above Knee' ? 220 : length === 'Knee Length' ? 240 : length === 'Midi (Mid-Calf)' ? 260 : length === 'Maxi (Ankle)' ? 280 : length === 'Floor Length' ? 290 : 200);

    let neckPath;
    const nw = 28;
    switch(neck) {
      case 'V-Neck':        neckPath = `M${90-nw} 52 L90 82 L${90+nw} 52`; break;
      case 'Scoop Neck':    neckPath = `M${90-nw} 48 Q90 76 ${90+nw} 48`; break;
      case 'Square Neck':   neckPath = `M${90-nw} 48 L${90-nw} 66 L${90+nw} 66 L${90+nw} 48`; break;
      case 'Boat Neck':     neckPath = `M${90-nw-8} 50 Q90 56 ${90+nw+8} 50`; break;
      case 'Sweetheart':    neckPath = `M${90-nw} 48 Q${90-14} 68 90 58 Q${90+14} 68 ${90+nw} 48`; break;
      case 'Off-Shoulder':  neckPath = `M${90-nw-12} 56 Q90 64 ${90+nw+12} 56`; break;
      case 'Hood':          neckPath = `M${90-nw} 48 Q${90-nw-4} 28 90 18 Q${90+nw+4} 28 ${90+nw} 48`; break;
      default:              neckPath = `M${90-nw} 48 Q90 62 ${90+nw} 48`; break;
    }

    let collarSvg = '';
    if (neck === 'Peter Pan Collar') {
      collarSvg = `<path d="M58 50 Q48 64 38 58 Q52 54 58 50 Z" fill="${col}" stroke="${stroke}" stroke-width="1.2"/>
                   <path d="M122 50 Q132 64 142 58 Q128 54 122 50 Z" fill="${col}" stroke="${stroke}" stroke-width="1.2"/>`;
      neckPath = `M62 50 Q90 62 118 50`;
    } else if (neck === 'Mandarin Collar') {
      collarSvg = `<rect x="62" y="42" width="56" height="8" rx="3" fill="${col}" stroke="${stroke}" stroke-width="1.2"/>`;
      neckPath = `M62 50 Q90 58 118 50`;
    } else if (neck === 'Shirt Collar') {
      collarSvg = `<path d="M64 50 L54 42 L68 48 L90 50 L112 48 L126 42 L116 50" fill="${col}" stroke="${stroke}" stroke-width="1.2"/>`;
      neckPath = `M64 50 Q90 58 116 50`;
    }

    // Sleeves
    let slL = '', slR = '';
    const sy = 62;
    switch(sleeve) {
      case 'Sleeveless': break;
      case 'Cap Sleeve':
        slL = `<path d="M48 ${sy} Q34 ${sy-4} 32 ${sy+14} L44 ${sy+18}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} Q146 ${sy-4} 148 ${sy+14} L136 ${sy+18}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Short Sleeve':
        slL = `<path d="M48 ${sy} L26 ${sy+6} L24 ${sy+40} L44 ${sy+34}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} L154 ${sy+6} L156 ${sy+40} L136 ${sy+34}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case '3/4 Sleeve':
        slL = `<path d="M48 ${sy} L22 ${sy+8} L18 ${sy+78} L42 ${sy+68}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} L158 ${sy+8} L162 ${sy+78} L138 ${sy+68}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Bell Sleeve':
        slL = `<path d="M48 ${sy} L24 ${sy+8} L8 ${sy+100} L44 ${sy+78}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} L156 ${sy+8} L172 ${sy+100} L136 ${sy+78}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Puff Sleeve':
        slL = `<path d="M48 ${sy} Q26 ${sy-6} 22 ${sy+12} Q18 ${sy+34} 28 ${sy+38} L44 ${sy+32}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} Q154 ${sy-6} 158 ${sy+12} Q162 ${sy+34} 152 ${sy+38} L136 ${sy+32}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Flutter Sleeve':
        slL = `<path d="M48 ${sy} Q28 ${sy-2} 26 ${sy+20} Q30 ${sy+28} 44 ${sy+24}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} Q152 ${sy-2} 154 ${sy+20} Q150 ${sy+28} 136 ${sy+24}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Bishop Sleeve':
        slL = `<path d="M48 ${sy} L24 ${sy+8} Q12 ${sy+68} 22 ${sy+98} L36 ${sy+98} Q32 ${sy+68} 42 ${sy+58}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} L156 ${sy+8} Q168 ${sy+68} 158 ${sy+98} L144 ${sy+98} Q148 ${sy+68} 138 ${sy+58}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Lantern Sleeve':
        slL = `<path d="M48 ${sy} Q24 ${sy+4} 18 ${sy+40} Q16 ${sy+60} 24 ${sy+74} L36 ${sy+74} Q30 ${sy+60} 32 ${sy+40} Q36 ${sy+20} 44 ${sy+14}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} Q156 ${sy+4} 162 ${sy+40} Q164 ${sy+60} 156 ${sy+74} L144 ${sy+74} Q150 ${sy+60} 148 ${sy+40} Q144 ${sy+20} 136 ${sy+14}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        break;
      case 'Raglan Sleeve':
        slL = `<path d="M72 48 L26 ${sy+6} L22 ${sy+90} L44 ${sy+76} L48 ${sy}" fill="${col}" stroke="${stroke}" stroke-width="1.5" opacity="0.85"/>`;
        slR = `<path d="M108 48 L154 ${sy+6} L158 ${sy+90} L136 ${sy+76} L132 ${sy}" fill="${col}" stroke="${stroke}" stroke-width="1.5" opacity="0.85"/>`;
        break;
      default: // Long Sleeve
        slL = `<path d="M48 ${sy} L22 ${sy+8} L16 ${sy+98} L40 ${sy+88}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
        slR = `<path d="M132 ${sy} L158 ${sy+8} L164 ${sy+98} L140 ${sy+88}" fill="${col}" stroke="${stroke}" stroke-width="1.5"/>`;
    }

    // Body
    const wn = bodice === 'Fitted' ? 8 : bodice === 'Oversized' ? -4 : bodice === 'Wrap' ? 6 : bodice === 'Empire Waist' ? 5 : bodice === 'Tie-Front' ? 4 : 2;
    const wy = bodice === 'Empire Waist' ? 98 : 128;

    let bodyPath;
    if (isDress || bodyEnd > 220) {
      bodyPath = `M48 ${sy} L${48+wn} ${wy} L32 ${bodyEnd} L148 ${bodyEnd} L${132-wn} ${wy} L132 ${sy}`;
    } else {
      bodyPath = `M48 ${sy} L${48+wn} ${wy} L44 ${bodyEnd} L136 ${bodyEnd} L${132-wn} ${wy} L132 ${sy}`;
    }

    let closureSvg = '';
    if (closure === 'Button Front' || closure === 'Button Back') {
      closureSvg += `<line x1="90" y1="54" x2="90" y2="${bodyEnd}" stroke="${stroke}" stroke-width="0.5" opacity="0.3"/>`;
      for (let y = 68; y < bodyEnd - 10; y += 22) closureSvg += `<circle cx="90" cy="${y}" r="2" fill="none" stroke="${stroke}" stroke-width="1"/>`;
    } else if (closure && closure.includes('Zipper')) {
      const zx = closure === 'Zipper Side' ? 132 : 90;
      closureSvg += `<line x1="${zx}" y1="54" x2="${zx}" y2="${Math.min(bodyEnd, wy+20)}" stroke="${stroke}" stroke-width="1.5"/>`;
      closureSvg += `<rect x="${zx-2}" y="54" width="4" height="5" rx="1" fill="${stroke}" opacity="0.6"/>`;
    } else if (closure === 'Ties/Bow' || closure === 'Wrap Tie') {
      closureSvg += `<path d="M82 ${bodyEnd} Q78 ${bodyEnd+14} 84 ${bodyEnd+10} L90 ${bodyEnd+18} L96 ${bodyEnd+10} Q102 ${bodyEnd+14} 98 ${bodyEnd}" fill="none" stroke="${stroke}" stroke-width="1.2"/>`;
    }

    return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="${bodyPath}" fill="${col}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      ${slL}${slR}
      <path d="${neckPath}" stroke="${stroke}" stroke-width="1.8" fill="${isDress ? col : '#F5EDE0'}"/>
      ${collarSvg}${closureSvg}
    </svg>`;
  },

  _buildBottom(col, style, length, closure) {
    const stroke = '#5C7A50';
    const w = 180, h = 300;
    let legEnd = length === 'Short (Mid-Thigh)' ? 150 : length === 'Bermuda (Above Knee)' ? 180 : length === 'Capri (Mid-Calf)' ? 220 : length === 'Ankle Length' ? 260 : 275;

    const isWide = style === 'Wide Leg' || style === 'Flared';
    const isTapered = style === 'Tapered/Jogger';
    const ls = isWide ? 30 : isTapered ? 5 : 15;
    const ms = isWide ? 20 : 12;

    let cuff = '';
    if (isTapered) {
      cuff = `<path d="M${90-ms-ls} ${legEnd-6} L${90+ms+ls} ${legEnd-6}" stroke="${stroke}" stroke-width="1.5"/>`;
    }

    let fly = '';
    if (closure === 'Zipper Front') {
      fly = `<line x1="90" y1="42" x2="90" y2="82" stroke="${stroke}" stroke-width="1.5"/><rect x="88" y="42" width="4" height="5" rx="1" fill="${stroke}" opacity="0.6"/>`;
    }

    return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 34 L128 34 L128 48 L${90+ms} 118 L${90+ms+ls} ${legEnd} L${90-ms-ls} ${legEnd} L${90-ms} 118 L52 48 Z"
        fill="${col}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M52 42 L128 42" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="4 3"/>
      ${cuff}${fly}
    </svg>`;
  },

  _buildSkirt(col, style, length) {
    const stroke = '#5C7A50';
    const w = 180, h = 300;
    let skEnd = length === 'Mini (Mid-Thigh)' ? 150 : length === 'Above Knee' ? 180 : length === 'Knee Length' ? 210 : length === 'Midi (Mid-Calf)' ? 245 : length === 'Maxi (Ankle)' ? 275 : 210;

    if (style === 'Circle' || style === 'Half-Circle') {
      const flare = style === 'Circle' ? 60 : 45;
      return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="90" cy="48" rx="20" ry="7" fill="${col}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M70 48 Q${90-flare} ${(48+skEnd)/2} ${90-flare-8} ${skEnd} L${90+flare+8} ${skEnd} Q${90+flare} ${(48+skEnd)/2} 110 48" fill="${col}" stroke="${stroke}" stroke-width="1.8"/>
      </svg>`;
    }

    const flare = style === 'Gathered' || style === 'Tiered/Prairie' ? 35 : style === 'A-Line' ? 25 : style === 'Pleated' ? 30 : style === 'High-Low' ? 28 : 10;
    let extra = '';
    if (style === 'Gathered' || style === 'Tiered/Prairie') {
      extra = [0.2,0.4,0.6,0.8].map(f =>
        `<line x1="${90-18+f*36}" y1="56" x2="${90-flare-8+f*(flare*2+16)}" y2="${skEnd}" stroke="${stroke}" stroke-width="0.4" opacity="0.2"/>`
      ).join('');
    }
    if (style === 'Pleated') {
      extra = '';
      for (let x = -30; x <= 30; x += 8) {
        extra += `<line x1="${90+x*0.6}" y1="56" x2="${90+x*1.4}" y2="${skEnd}" stroke="${stroke}" stroke-width="0.5" opacity="0.2"/>`;
      }
    }
    if (style === 'Wrap') {
      extra = `<line x1="${90-6}" y1="56" x2="${90-flare-8}" y2="${skEnd}" stroke="${stroke}" stroke-width="1.5"/>`;
    }

    return `<svg viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M68 40 L112 40 L112 54 L${90+flare+10} ${skEnd} L${90-flare-10} ${skEnd} L68 54 Z"
        fill="${col}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M68 48 L112 48" stroke="${stroke}" stroke-width="1.2"/>
      ${extra}
    </svg>`;
  }
};
