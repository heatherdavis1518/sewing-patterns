/* ═══════════════════════════════════════
   STITCH & SEW — Application Logic
   Mid-Century Modern Edition
   ═══════════════════════════════════════ */

// ─── STATE ─────────────────────────────

const state = {
  selectedGender: null,
  selectedAgeGroup: null,
  selectedSize: null,
  selectedSizeData: null,
  currentCatalogTab: 'tops',
  activeFabricFilter: 'all',

  builder: {
    garmentType: null,
    neckline: null,
    bodiceStyle: null,
    sleeveStyle: null,
    bottomStyle: null,
    waistband: null,
    closure: null,
    hemFinish: null,
    length: null,
    fabric: null,
    embellishments: []
  }
};

// ─── CATALOG TABS CONFIG ───────────────

const CATALOG_TABS = [
  { key: 'tops', label: 'Tops' },
  { key: 'bottoms', label: 'Bottoms' },
  { key: 'dresses', label: 'Dresses' },
  { key: 'skirts', label: 'Skirts' }
];

// ─── NAVIGATION ────────────────────────

function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  document.querySelectorAll('.nav-links a, .nav-links button').forEach(a => a.classList.remove('active'));
  document.querySelectorAll(`[data-page="${pageId}"]`).forEach(a => a.classList.add('active'));

  document.getElementById('navLinks').classList.remove('open');
  document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('show'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav() { document.getElementById('navLinks').classList.toggle('open'); }

function toggleDropdown(btn) {
  const menu = btn.nextElementSibling;
  document.querySelectorAll('.dropdown-menu').forEach(d => { if (d !== menu) d.classList.remove('show'); });
  menu.classList.toggle('show');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-links > li')) {
    document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('show'));
  }
});

// ─── TOAST ─────────────────────────────

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ─── PATTERN BROWSER ───────────────────

function getGroupsForGender(gender) {
  return Object.entries(MEASUREMENTS)
    .filter(([, v]) => v.gender === gender)
    .map(([key, v]) => ({ key, label: v.label, ageGroup: v.ageGroup }));
}

function initGenderSelect() {
  const container = document.getElementById('genderSelect');
  const stroke = '#5C7A50';
  const fill = '#DDE8D6';
  container.innerHTML = `
    <button class="option-btn" onclick="selectGender('female', this)">
      <div class="opt-icon"><svg viewBox="0 0 48 56" fill="none">
        <path d="M18 14 Q24 18 30 14 L32 16 L36 20 L32 23 L30 20 L29 34 Q29 36 32 36 L38 52 L10 52 L16 36 Q19 36 19 34 L18 20 L16 23 L12 20 L14 16 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M18 14 Q24 18 30 14" fill="none" stroke="${stroke}" stroke-width="1"/>
      </svg></div>
      Girls / Women
    </button>
    <button class="option-btn" onclick="selectGender('male', this)">
      <div class="opt-icon"><svg viewBox="0 0 48 56" fill="none">
        <path d="M17 16 Q24 20 31 16 L33 18 L38 22 L34 26 L31 22 L31 48 L17 48 L17 22 L14 26 L10 22 L15 18 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M17 16 Q24 20 31 16" fill="none" stroke="${stroke}" stroke-width="1"/>
      </svg></div>
      Boys / Men
    </button>`;
}

function selectGender(gender, btn) {
  state.selectedGender = gender;
  state.selectedAgeGroup = null;
  state.selectedSize = null;

  btn.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  const groups = getGroupsForGender(gender);
  const container = document.getElementById('ageGroupSelect');
  container.innerHTML = groups.map(g =>
    `<button class="option-btn" onclick="selectAgeGroup('${g.key}', this)">${g.label}</button>`
  ).join('');

  document.getElementById('ageGroupSection').style.display = 'block';
  document.getElementById('sizeSection').style.display = 'none';
  document.getElementById('catalogResults').style.display = 'none';
}

function selectAgeGroup(groupKey, btn) {
  state.selectedAgeGroup = groupKey;
  state.selectedSize = null;
  btn.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  const group = MEASUREMENTS[groupKey];
  const container = document.getElementById('sizeSelect');
  container.innerHTML = Object.keys(group.sizes).map(s =>
    `<button class="option-btn" onclick="selectSize('${s}', this)">${s}</button>`
  ).join('');

  document.getElementById('sizeSection').style.display = 'block';
  document.getElementById('catalogResults').style.display = 'none';
}

function selectSize(size, btn) {
  state.selectedSize = size;
  state.selectedSizeData = MEASUREMENTS[state.selectedAgeGroup].sizes[size];
  btn.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  state.activeFabricFilter = 'all';
  state.currentCatalogTab = 'tops';

  buildCatalogTabs();
  buildFabricFilter();
  document.getElementById('catalogResults').style.display = 'block';
  renderPatternGrid();

  setTimeout(() => {
    document.getElementById('catalogResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function buildCatalogTabs() {
  const container = document.getElementById('catalogTabs');
  container.innerHTML = CATALOG_TABS.map((t, i) =>
    `<button class="tab-btn${i === 0 ? ' active' : ''}" onclick="switchCatalogTab('${t.key}', this)">${t.label}</button>`
  ).join('');
}

function buildFabricFilter() {
  const container = document.getElementById('fabricFilter');
  const patterns = getFilteredCatalog();
  const allFabrics = new Set();
  patterns.forEach(p => p.fabrics.forEach(f => allFabrics.add(f)));

  let html = '<span class="filter-label">Fabric:</span>';
  html += `<button class="filter-chip active" onclick="filterByFabric('all', this)">All</button>`;
  allFabrics.forEach(f => {
    const label = FABRIC_ADJUSTMENTS[f]?.label.split('(')[0].trim().split('/')[0].trim() || f;
    html += `<button class="filter-chip" onclick="filterByFabric('${f}', this)">${label}</button>`;
  });
  container.innerHTML = html;
}

function getFilteredCatalog() {
  const ageGroup = MEASUREMENTS[state.selectedAgeGroup]?.ageGroup;
  let patterns = PATTERN_CATALOG[state.currentCatalogTab] || [];
  return patterns.filter(p => {
    if (p.ageLimit && !p.ageLimit.includes(ageGroup)) return false;
    return true;
  });
}

function filterByFabric(fabric, btn) {
  state.activeFabricFilter = fabric;
  document.querySelectorAll('#fabricFilter .filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  renderPatternGrid();
}

function switchCatalogTab(tab, btn) {
  state.currentCatalogTab = tab;
  state.activeFabricFilter = 'all';
  document.querySelectorAll('.tabs .tab-btn').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  buildFabricFilter();
  renderPatternGrid();
}

function renderPatternGrid() {
  const container = document.getElementById('patternGrid');
  let patterns = getFilteredCatalog();

  if (state.activeFabricFilter !== 'all') {
    patterns = patterns.filter(p => p.fabrics.includes(state.activeFabricFilter));
  }

  if (patterns.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:var(--warm-gray); padding:3rem; grid-column:1/-1">No patterns match this filter.</p>';
    return;
  }

  container.innerHTML = patterns.map(p => {
    const svgIcon = GarmentSVG.catalogIcon(p.image);
    const diffClass = p.difficulty.toLowerCase();
    const fabricTags = p.fabrics.slice(0, 4).map(f => {
      const name = FABRIC_ADJUSTMENTS[f]?.label.split('(')[0].trim().split('/')[0].trim() || f;
      return `<span class="fabric-tag">${name}</span>`;
    }).join('');

    return `
      <div class="pattern-card" onclick="showToast('${p.name} — Size ${state.selectedSize}')">
        <div class="pattern-card-img" style="background:linear-gradient(135deg, var(--cream), #f0ebe3)">
          ${svgIcon}
          <span class="difficulty-badge ${diffClass}">${p.difficulty}</span>
        </div>
        <div class="pattern-card-body">
          <h4>${p.name}</h4>
          <p>${p.description}</p>
          <div class="fabric-tags">${fabricTags}</div>
        </div>
      </div>`;
  }).join('');
}

// ─── BUILDER ───────────────────────────

const GARMENT_TYPES = [
  { key:'Top', label:'Top', icon:'tshirt' },
  { key:'Dress', label:'Dress', icon:'dress' },
  { key:'Bottom', label:'Pants', icon:'elasticpants' },
  { key:'Skirt', label:'Skirt', icon:'gatheredskirt' },
];

function initBuilderGarmentTypes() {
  const container = document.getElementById('builderGarmentType');
  container.innerHTML = GARMENT_TYPES.map(t =>
    `<button class="option-btn" onclick="selectBuilderGarmentType('${t.key}', this)">
      <div class="opt-icon">${GarmentSVG.catalogIcon(t.icon, 'transparent')}</div>
      ${t.label}
    </button>`
  ).join('');
}

function selectBuilderGarmentType(type, btn) {
  state.builder.garmentType = type;
  btn.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  // Reset selections
  Object.keys(state.builder).forEach(k => {
    if (k !== 'garmentType') {
      if (k === 'embellishments') state.builder[k] = [];
      else state.builder[k] = null;
    }
  });

  const isTop = type === 'Top' || type === 'Dress';
  const isBottom = type === 'Bottom';
  const isSkirt = type === 'Skirt';

  // Show/hide groups
  const show = (id, vis) => document.getElementById(id).style.display = vis ? 'block' : 'none';
  show('builderNecklineGroup', isTop);
  show('builderBodiceGroup', isTop);
  show('builderSleeveGroup', isTop);
  show('builderTopLengthGroup', isTop);
  show('builderBottomStyleGroup', isBottom);
  show('builderWaistbandGroup', isBottom || isSkirt);
  show('builderBottomLengthGroup', isBottom || isSkirt);
  show('builderClosureGroup', true);
  show('builderHemGroup', true);
  show('builderEmbellishGroup', true);
  show('builderFabricGroup', true);

  if (isTop) {
    populateOptions('builderNeckline', BUILDER_OPTIONS.neckline, 'neckline');
    populateOptions('builderBodice', BUILDER_OPTIONS.bodiceStyle, 'bodiceStyle');
    populateOptions('builderSleeve', BUILDER_OPTIONS.sleeveStyle, 'sleeveStyle');
    const lengths = type === 'Dress' ? BUILDER_OPTIONS.length.dress : BUILDER_OPTIONS.length.top;
    populateOptions('builderTopLength', lengths, 'length');
  }
  if (isBottom) {
    populateOptions('builderBottomStyle', BUILDER_OPTIONS.bottomStyle.filter(s => !s.includes('Skirt') && s !== 'Circle Skirt'), 'bottomStyle');
    populateOptions('builderWaistband', BUILDER_OPTIONS.waistband, 'waistband');
    populateOptions('builderBottomLength', BUILDER_OPTIONS.length.bottom, 'length');
  }
  if (isSkirt) {
    populateOptions('builderBottomStyle', BUILDER_OPTIONS.skirtStyle, 'bottomStyle');
    populateOptions('builderWaistband', BUILDER_OPTIONS.waistband, 'waistband');
    populateOptions('builderBottomLength', BUILDER_OPTIONS.length.skirt, 'length');
  }

  populateOptions('builderClosure', BUILDER_OPTIONS.closure, 'closure');
  populateOptions('builderHem', BUILDER_OPTIONS.hemFinish, 'hemFinish');
  populateOptions('builderEmbellish', BUILDER_OPTIONS.embellishments, 'embellishments', true);

  // Fabric options
  const fabricContainer = document.getElementById('builderFabric');
  fabricContainer.innerHTML = Object.entries(FABRIC_ADJUSTMENTS).map(([key, v]) =>
    `<button class="option-btn compact" onclick="selectBuilderFabric('${key}', this)">${v.label.split('(')[0].trim()}</button>`
  ).join('');

  document.getElementById('fabricNotes').style.display = 'none';
  updateBuilderPreview();
}

function populateOptions(containerId, options, key, multi) {
  document.getElementById(containerId).innerHTML = options.map(opt =>
    `<button class="option-btn compact" onclick="selectBuilderOption('${key}','${opt.replace(/'/g, "\\'")}',this,${!!multi})">${opt}</button>`
  ).join('');
}

function selectBuilderOption(key, value, btn, multi) {
  if (multi) {
    btn.classList.toggle('selected');
    const idx = state.builder.embellishments.indexOf(value);
    if (idx >= 0) state.builder.embellishments.splice(idx, 1);
    else state.builder.embellishments.push(value);
  } else {
    btn.parentElement.querySelectorAll('.option-btn').forEach(s => s.classList.remove('selected'));
    btn.classList.add('selected');
    state.builder[key] = value;
  }
  updateBuilderPreview();
}

function selectBuilderFabric(fabricKey, btn) {
  btn.parentElement.querySelectorAll('.option-btn').forEach(s => s.classList.remove('selected'));
  btn.classList.add('selected');
  state.builder.fabric = fabricKey;

  const fab = FABRIC_ADJUSTMENTS[fabricKey];
  document.getElementById('fabricNotes').style.display = 'block';
  document.getElementById('fabricNotesTitle').textContent = fab.description;
  document.getElementById('fabricNotesText').textContent = fab.notes;
  updateBuilderPreview();
}

function updateBuilderSizes() {
  const gender = document.getElementById('builderGender').value;
  const ageGroupSelect = document.getElementById('builderAgeGroup');
  ageGroupSelect.innerHTML = '<option value="">Age Group...</option>';
  document.getElementById('builderSize').innerHTML = '<option value="">Size...</option>';
  if (!gender) return;
  getGroupsForGender(gender).forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.key; opt.textContent = g.label;
    ageGroupSelect.appendChild(opt);
  });
}

function updateBuilderSizeList() {
  const groupKey = document.getElementById('builderAgeGroup').value;
  const sizeSelect = document.getElementById('builderSize');
  sizeSelect.innerHTML = '<option value="">Size...</option>';
  if (!groupKey || !MEASUREMENTS[groupKey]) return;
  Object.keys(MEASUREMENTS[groupKey].sizes).forEach(s => {
    const opt = document.createElement('option');
    opt.value = s; opt.textContent = s;
    sizeSelect.appendChild(opt);
  });
}

function updateBuilderPreview() {
  const b = state.builder;
  const sizeLabel = document.getElementById('builderSize').value || '—';

  // Update text details
  document.getElementById('pvType').textContent     = b.garmentType || '—';
  document.getElementById('pvSize').textContent      = sizeLabel;
  document.getElementById('pvNeckline').textContent  = b.neckline || '—';
  document.getElementById('pvBodice').textContent    = b.bodiceStyle || '—';
  document.getElementById('pvSleeves').textContent   = b.sleeveStyle || '—';
  document.getElementById('pvLength').textContent    = b.length || b.bottomStyle || '—';
  document.getElementById('pvClosure').textContent   = b.closure || '—';
  document.getElementById('pvHem').textContent       = b.hemFinish || '—';
  document.getElementById('pvFabric').textContent    = b.fabric ? FABRIC_ADJUSTMENTS[b.fabric].label.split('(')[0].trim() : '—';
  document.getElementById('pvExtras').textContent    = b.embellishments.length > 0 ? b.embellishments.join(', ') : '—';

  // Update SVG preview
  const sketch = document.getElementById('previewSketch');
  if (b.garmentType) {
    sketch.innerHTML = GarmentSVG.buildPreview(b);
  } else {
    sketch.innerHTML = '<svg viewBox="0 0 180 300"><text x="90" y="150" text-anchor="middle" fill="#BBB" font-size="13" font-family="Inter, sans-serif">Select a garment type</text></svg>';
  }

  // Update yardage
  updateYardage();
}

// ─── YARDAGE CALCULATOR ────────────────

function updateYardage() {
  const b = state.builder;
  const groupKey = document.getElementById('builderAgeGroup').value;
  const sizeKey = document.getElementById('builderSize').value;

  if (!b.garmentType || !groupKey || !sizeKey) {
    ['yardageMain','yardageLining','yardageInterfacing','yardageElastic','yardageThread','yardageNotions'].forEach(id =>
      document.getElementById(id).textContent = '—'
    );
    return;
  }

  const sizeData = MEASUREMENTS[groupKey]?.sizes[sizeKey];
  if (!sizeData) return;

  const ageGroup = MEASUREMENTS[groupKey]?.ageGroup;
  const isInfant = ageGroup === 'infant';
  const isToddler = ageGroup === 'toddler';
  const isAdult = ageGroup === 'adult';

  // Base yardage depends on garment type and size
  let mainYds, liningYds = 0, interfacingYds = 0, elasticIn = 0;
  const bodyLen = sizeData.backWaistLength || 16;
  const inseam = sizeData.inseam || 30;
  const chest = sizeData.chest || sizeData.bust || 36;

  const slvMultiplier = {
    'Sleeveless': 0, 'Cap Sleeve': 0.1, 'Short Sleeve': 0.2, '3/4 Sleeve': 0.35,
    'Long Sleeve': 0.5, 'Bell Sleeve': 0.65, 'Puff Sleeve': 0.5, 'Bishop Sleeve': 0.6, 'Raglan Sleeve': 0.5
  };
  const slvExtra = slvMultiplier[b.sleeveStyle] || 0.3;

  if (b.garmentType === 'Top') {
    mainYds = isInfant ? 0.5 : isToddler ? 0.75 : isAdult ? 1.5 + slvExtra : 1.0 + slvExtra;
    if (b.length === 'Tunic (Mid-Thigh)') mainYds += 0.5;
    if (b.closure === 'Button Front' || b.closure === 'Button Back') interfacingYds = 0.25;
  } else if (b.garmentType === 'Dress') {
    mainYds = isInfant ? 0.75 : isToddler ? 1.25 : isAdult ? 3.0 + slvExtra : 2.0 + slvExtra;
    if (b.length === 'Maxi (Ankle)') mainYds += 1;
    liningYds = mainYds * 0.6;
    interfacingYds = 0.25;
  } else if (b.garmentType === 'Bottom') {
    mainYds = isInfant ? 0.5 : isToddler ? 0.75 : isAdult ? 2.0 : 1.25;
    if (b.length === 'Short (Mid-Thigh)') mainYds *= 0.6;
    if (b.bottomStyle === 'Wide Leg' || b.bottomStyle === 'Flared') mainYds += 0.5;
    elasticIn = chest + 4;
  } else if (b.garmentType === 'Skirt') {
    mainYds = isInfant ? 0.5 : isToddler ? 0.75 : isAdult ? 1.75 : 1.0;
    if (b.bottomStyle === 'Circle Skirt') mainYds *= 2;
    if (b.length === 'Maxi') mainYds += 0.75;
    liningYds = mainYds * 0.5;
    elasticIn = (sizeData.waist || 28) + 4;
  }

  // Fabric type adjustment for nap layout
  if (b.fabric === 'corduroy' || b.fabric === 'minky_plush') mainYds *= 1.15;
  if (b.fabric === 'lightweight_sheer') liningYds = mainYds * 0.9;

  // Embellishment extras
  if (b.embellishments.includes('Ruffle Trim') || b.embellishments.includes('Lace Trim')) mainYds += 0.25;
  if (b.embellishments.includes('Hood')) mainYds += 0.5;

  // Waistband elastic
  if (b.waistband && b.waistband.includes('Elastic')) elasticIn = (sizeData.waist || 28) + 2;
  if (b.waistband === 'Drawstring') elasticIn = 0;

  // Notions
  let notions = [];
  if (b.closure === 'Button Front' || b.closure === 'Button Back') notions.push(`${Math.ceil(bodyLen / 3)} buttons`);
  if (b.closure === 'Snap Buttons') notions.push(`${Math.ceil(bodyLen / 3)} snaps`);
  if (b.closure && b.closure.includes('Zipper')) notions.push(`1 zipper (${Math.round(bodyLen)}"`);
  if (b.closure === 'Hook & Eye') notions.push('hook & eye set');
  if (b.closure === 'Velcro') notions.push('velcro strip');
  if (b.closure === 'Ties/Bow') notions.push('ribbon/ties');
  if (b.embellishments.includes('Piping')) notions.push('piping cord');
  if (b.embellishments.includes('Ribbon/Bow')) notions.push('ribbon');

  document.getElementById('yardageMain').textContent = mainYds.toFixed(1) + ' yds (45")';
  document.getElementById('yardageLining').textContent = liningYds > 0 ? liningYds.toFixed(1) + ' yds' : 'None';
  document.getElementById('yardageInterfacing').textContent = interfacingYds > 0 ? interfacingYds.toFixed(1) + ' yds' : 'None';
  document.getElementById('yardageElastic').textContent = elasticIn > 0 ? Math.round(elasticIn) + '"' : 'None';
  document.getElementById('yardageThread').textContent = '1 spool matching';
  document.getElementById('yardageNotions').textContent = notions.length > 0 ? notions.join(', ') : 'None';
}

// ─── FINALIZE & PRINT ──────────────────

function finalizePattern() {
  const b = state.builder;
  const groupKey = document.getElementById('builderAgeGroup').value;
  const sizeKey = document.getElementById('builderSize').value;

  if (!b.garmentType || !groupKey || !sizeKey) {
    showToast('Please complete all selections before finalizing.');
    return;
  }

  const sizeData = MEASUREMENTS[groupKey]?.sizes[sizeKey];
  if (!sizeData) { showToast('Invalid size selection.'); return; }

  // Fill print modal
  document.getElementById('printSketch').innerHTML = GarmentSVG.buildPreview(b);

  // Specs
  const specs = [
    ['Garment Type', b.garmentType],
    ['Size', sizeKey + ' (' + (MEASUREMENTS[groupKey]?.label || '') + ')'],
    ['Neckline', b.neckline],
    ['Bodice / Fit', b.bodiceStyle],
    ['Sleeves', b.sleeveStyle],
    ['Length', b.length || b.bottomStyle],
    ['Closure', b.closure],
    ['Hem Finish', b.hemFinish],
    ['Fabric', b.fabric ? FABRIC_ADJUSTMENTS[b.fabric].label : null],
    ['Embellishments', b.embellishments.length > 0 ? b.embellishments.join(', ') : null]
  ].filter(([,v]) => v);

  document.getElementById('printSpecs').innerHTML = specs.map(([l, v]) =>
    `<div class="print-spec-row"><span class="spec-label">${l}</span><span class="spec-value">${v}</span></div>`
  ).join('');

  // Materials
  const mats = [
    ['Main Fabric', document.getElementById('yardageMain').textContent],
    ['Lining', document.getElementById('yardageLining').textContent],
    ['Interfacing', document.getElementById('yardageInterfacing').textContent],
    ['Elastic', document.getElementById('yardageElastic').textContent],
    ['Thread', document.getElementById('yardageThread').textContent],
    ['Notions', document.getElementById('yardageNotions').textContent],
  ];
  document.getElementById('printMaterials').innerHTML = mats.map(([l, v]) =>
    `<div class="print-spec-row"><span class="spec-label">${l}</span><span class="spec-value">${v}</span></div>`
  ).join('');

  // Key measurements table
  const SA = SEAM_ALLOWANCES.standard;
  const rows = buildMeasurementRows(sizeData, b, SA);
  let tbl = '<table class="measurement-table"><thead><tr><th>Measurement</th><th>Body</th><th>Pattern Cut (with SA)</th></tr></thead><tbody>';
  rows.forEach(r => {
    tbl += `<tr><td><strong>${r.label}</strong></td><td>${r.body}"</td><td>${r.cut}"</td></tr>`;
  });
  tbl += '</tbody></table>';

  // 1" calibration square
  tbl += `
    <div style="margin-top:1.5rem; padding:1rem; border:1px solid var(--light-gray); border-radius:var(--radius-md); background:var(--cream)">
      <p style="font-weight:700; margin-bottom:8px; color:var(--charcoal); font-size:0.9rem">&#9632; 1-Inch Calibration Square</p>
      <p style="font-size:0.82rem; margin-bottom:8px">After printing, measure this square to verify your print scale is correct. It must be exactly 1" x 1".</p>
      <div style="width:96px; height:96px; border:2px solid #2C2C2C; display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr;">
        <div style="background:#2C2C2C"></div><div style="background:white"></div>
        <div style="background:white"></div><div style="background:#2C2C2C"></div>
      </div>
      <p style="font-size:0.75rem; margin-top:4px; margin-bottom:0; color:var(--warm-gray)">This square = 1" x 1" at 100% print scale (96 DPI)</p>
    </div>`;

  document.getElementById('printMeasurements').innerHTML = tbl;

  // Fabric notes
  if (b.fabric && FABRIC_ADJUSTMENTS[b.fabric]) {
    const fab = FABRIC_ADJUSTMENTS[b.fabric];
    document.getElementById('printFabricNotes').innerHTML = `
      <p style="font-weight:700; color:var(--teal); margin-bottom:4px">${fab.label}</p>
      <p style="margin-bottom:8px">${fab.description}</p>
      <p style="margin-bottom:0">${fab.notes}</p>`;
  } else {
    document.getElementById('printFabricNotes').innerHTML = '<p style="margin:0">No fabric selected.</p>';
  }

  // Add assembly instructions
  document.getElementById('printFabricNotes').innerHTML += buildAssemblyInstructions(b);

  document.getElementById('printOverlay').classList.add('show');
}

function buildAssemblyInstructions(b) {
  let steps = [];

  steps.push('Pre-wash and press your fabric before cutting.');
  steps.push('Lay out pattern pieces following the grainline. Use the 1" calibration square above to verify print accuracy before cutting.');
  steps.push('Cut all pattern pieces, transferring all notches and markings.');

  if (b.garmentType === 'Top' || b.garmentType === 'Dress') {
    steps.push('Sew shoulder seams (right sides together). Press seams open or to one side.');
    if (b.neckline === 'Shirt Collar' || b.neckline === 'Peter Pan Collar' || b.neckline === 'Mandarin Collar') {
      steps.push('Construct collar pieces. Interface the upper collar. Attach collar to neckline, matching center back and notches.');
    } else if (b.neckline === 'Hood') {
      steps.push('Sew hood center seam. Attach hood to neckline, matching center back.');
    } else {
      steps.push('Finish neckline with binding, facing, or band as appropriate for your chosen neckline style.');
    }
    if (b.sleeveStyle && b.sleeveStyle !== 'Sleeveless') {
      if (b.sleeveStyle === 'Raglan Sleeve') {
        steps.push('Sew raglan sleeve seams from neckline to underarm on both front and back.');
        steps.push('Sew continuous underarm and side seam in one pass on each side.');
      } else {
        steps.push('Set in sleeves: pin sleeve cap to armhole, matching notches and easing fullness. Stitch.');
        steps.push('Sew side seams and underarm seams in one continuous pass.');
      }
      if (b.sleeveStyle === 'Puff Sleeve') {
        steps.push('Gather sleeve cap between notches before setting in to create puff.');
      }
    } else {
      steps.push('Sew side seams. Finish armhole edges with binding or facing.');
    }
    if (b.garmentType === 'Dress') {
      steps.push('If bodice and skirt are separate pieces, sew them together at the waistline seam. Press seam toward bodice.');
    }
  }

  if (b.garmentType === 'Bottom') {
    steps.push('Sew front and back crotch seams separately. Press.');
    steps.push('Place front and back right sides together. Sew inseams.');
    steps.push('Sew outseams (side seams).');
    if (b.waistband && b.waistband.includes('Elastic')) {
      steps.push('Fold waistband casing to wrong side, leaving opening. Thread elastic through, overlap ends by 1", stitch elastic. Close opening.');
    } else if (b.waistband === 'Flat Waistband') {
      steps.push('Interface waistband. Fold, press, and attach to waist edge. Topstitch to secure.');
    } else if (b.waistband === 'Drawstring') {
      steps.push('Create casing at waist. Insert drawstring through casing, leaving tails at center front.');
    }
  }

  if (b.garmentType === 'Skirt') {
    steps.push('Sew side seams, leaving zipper opening if applicable.');
    if (b.bottomStyle === 'Gathered Skirt' || b.bottomStyle === 'Circle Skirt') {
      steps.push('Gather skirt top edge to match waistband measurement. Distribute gathers evenly.');
    }
    steps.push('Attach waistband or elastic casing.');
  }

  if (b.closure === 'Button Front' || b.closure === 'Button Back') {
    steps.push('Create buttonhole placket. Mark buttonhole positions evenly spaced. Sew buttonholes and attach buttons.');
  } else if (b.closure && b.closure.includes('Zipper')) {
    steps.push('Install zipper following your preferred method (centered, lapped, or invisible).');
  }

  if (b.embellishments.includes('Pockets (Patch)')) steps.push('Construct and attach patch pockets at marked positions.');
  if (b.embellishments.includes('Pockets (Welt)')) steps.push('Create welt pocket openings and attach pocket bags.');
  if (b.embellishments.includes('Pockets (Side Seam)')) steps.push('Insert side seam pockets before closing side seams.');
  if (b.embellishments.includes('Ruffle Trim') || b.embellishments.includes('Lace Trim')) steps.push('Attach trim to hem edge or desired position before hemming.');
  if (b.embellishments.includes('Piping')) steps.push('Baste piping to seam edges before sewing seams.');

  steps.push('Hem the garment using your selected hem finish. Press all seams and give a final press.');
  steps.push('Try on garment and make any final adjustments. Enjoy your handmade creation!');

  let html = '<div style="margin-top:1.5rem; border-top:1px solid var(--light-gray); padding-top:1.5rem">';
  html += '<h3 style="margin-bottom:1rem; font-size:1.15rem">Assembly Instructions</h3>';
  html += '<ol style="padding-left:1.25rem; font-size:0.88rem; line-height:1.8">';
  steps.forEach(s => html += `<li style="margin-bottom:4px">${s}</li>`);
  html += '</ol></div>';
  return html;
}

function buildMeasurementRows(data, builder, SA) {
  const rows = [];
  const add = (label, bodyVal, saExtra) => {
    if (bodyVal) rows.push({ label, body: bodyVal.toFixed(1), cut: toFrac(bodyVal + saExtra) });
  };

  const chest = data.chest || data.bust;
  if (chest) add('Half Chest (on fold)', chest / 4, 0.5 + SA.seam);
  add('Half Waist', (data.waist || 0) / 4, 0.25 + SA.seam);
  add('Half Hip', (data.hip || 0) / 4, 0.5 + SA.seam);
  add('Back Waist Length', data.backWaistLength, SA.neckline + SA.hemTop);
  add('Shoulder Width (half)', (data.shoulder || 0) / 2, SA.seam);
  add('Armhole Depth', data.armholeDepth, SA.seam);
  add('Sleeve Length', data.sleeveLength, SA.seam + SA.hemSleeve);
  add('Half Upper Arm', (data.upperArm || 0) / 2, 0.75 + SA.seam);
  add('Inseam', data.inseam, SA.seam + SA.hemBottom);
  add('Front Rise', data.frontRise, SA.seam * 2);
  add('Back Rise', data.backRise, SA.seam * 2);
  add('Half Thigh', (data.thigh || 0) / 2, 1 + SA.seam);

  return rows;
}

function closePrintModal() {
  document.getElementById('printOverlay').classList.remove('show');
}

function downloadPatternPDF() {
  showToast('PDF generation coming soon. Use Print (Ctrl+P) and save as PDF for now.');
}

function viewPatternMeasurements() {
  const groupKey = document.getElementById('builderAgeGroup').value;
  const sizeKey = document.getElementById('builderSize').value;
  if (!groupKey || !sizeKey) { showToast('Select your size first.'); return; }

  navigateTo('measurements');
  document.getElementById('chartGender').value = document.getElementById('builderGender').value;
  updateChartGroups();
  document.getElementById('chartGroup').value = groupKey;
  renderSizeChart();
}

// ─── SIZE CHARTS ───────────────────────

function updateChartGroups() {
  const gender = document.getElementById('chartGender').value;
  const groupSelect = document.getElementById('chartGroup');
  groupSelect.innerHTML = '<option value="">Select Age Group...</option>';
  document.getElementById('chartOutput').innerHTML = '';
  if (!gender) return;
  getGroupsForGender(gender).forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.key; opt.textContent = g.label;
    groupSelect.appendChild(opt);
  });
}

function renderSizeChart() {
  const groupKey = document.getElementById('chartGroup').value;
  const output = document.getElementById('chartOutput');
  if (!groupKey || !MEASUREMENTS[groupKey]) { output.innerHTML = ''; return; }

  const group = MEASUREMENTS[groupKey];
  const sizes = Object.keys(group.sizes);
  const sampleData = group.sizes[sizes[0]];
  const measurementKeys = Object.keys(sampleData).filter(k => !['age','weight','height'].includes(k));
  const SA = SEAM_ALLOWANCES.standard;

  const nameMap = {
    chest:'Chest', waist:'Waist', hip:'Hip', bust:'Bust',
    backWaistLength:'Back Waist Length', frontWaistLength:'Front Waist Length',
    shoulder:'Shoulder Width', neck:'Neck', armholeDepth:'Armhole Depth',
    sleeveLength:'Sleeve Length', upperArm:'Upper Arm', wrist:'Wrist',
    acrossBack:'Across Back', acrossFront:'Across Front',
    inseam:'Inseam', outseam:'Outseam', frontRise:'Front Rise', backRise:'Back Rise',
    thigh:'Thigh', knee:'Knee'
  };

  let html = `<h3 style="margin:2rem 0 1rem">Body Measurements — ${group.label}</h3>`;
  html += '<div class="measurement-table-wrap"><table class="measurement-table">';
  html += `<thead><tr><th>Measurement</th>${sizes.map(s => `<th>${s}</th>`).join('')}</tr></thead><tbody>`;

  if (sampleData.age) html += `<tr><td><strong>Age</strong></td>${sizes.map(s => `<td>${group.sizes[s].age || ''}</td>`).join('')}</tr>`;
  if (sampleData.weight) html += `<tr><td><strong>Weight</strong></td>${sizes.map(s => `<td>${group.sizes[s].weight || ''}</td>`).join('')}</tr>`;
  if (sampleData.height) html += `<tr><td><strong>Height</strong></td>${sizes.map(s => `<td>${group.sizes[s].height || ''}</td>`).join('')}</tr>`;

  measurementKeys.forEach(key => {
    html += `<tr><td><strong>${nameMap[key] || key}</strong></td>${sizes.map(s => `<td>${group.sizes[s][key]}"</td>`).join('')}</tr>`;
  });
  html += '</tbody></table></div>';

  html += `<h3 style="margin:2rem 0 1rem">Pattern Cutting Measurements (5/8" SA + Ease)</h3>`;
  html += '<div class="measurement-table-wrap"><table class="measurement-table">';
  html += `<thead><tr><th>Pattern Piece</th>${sizes.map(s => `<th>${s}</th>`).join('')}</tr></thead><tbody>`;

  const patternRows = [
    { label:'Half Chest (+ease +SA)', calc: d => toFrac(((d.chest||d.bust)/4) + 0.5 + SA.seam) },
    { label:'Half Waist (+ease +SA)', calc: d => toFrac((d.waist/4) + 0.25 + SA.seam) },
    { label:'Half Hip (+ease +SA)', calc: d => toFrac((d.hip/4) + 0.5 + SA.seam) },
    { label:'Bodice Length (+SA +hem)', calc: d => toFrac(d.backWaistLength + SA.neckline + SA.hemTop) },
    { label:'Half Shoulder (+SA)', calc: d => toFrac((d.shoulder/2) + SA.seam) },
    { label:'Armhole Depth (+SA)', calc: d => toFrac(d.armholeDepth + SA.seam) },
    { label:'Sleeve Length (+SA +hem)', calc: d => toFrac(d.sleeveLength + SA.seam + SA.hemSleeve) },
    { label:'Half Upper Arm (+ease +SA)', calc: d => toFrac((d.upperArm/2) + 0.75 + SA.seam) },
    { label:'Inseam (+SA +hem)', calc: d => toFrac(d.inseam + SA.seam + SA.hemBottom) },
    { label:'Front Rise (+SA)', calc: d => toFrac(d.frontRise + SA.seam*2) },
    { label:'Back Rise (+SA)', calc: d => toFrac(d.backRise + SA.seam*2) },
    { label:'Half Thigh (+ease +SA)', calc: d => toFrac((d.thigh/2) + 1 + SA.seam) },
    { label:'Outseam (+SA +hem)', calc: d => toFrac(d.outseam + SA.seam + SA.hemBottom) },
  ];

  patternRows.forEach(row => {
    html += `<tr><td><strong>${row.label}</strong></td>${sizes.map(s => `<td>${row.calc(group.sizes[s])}"</td>`).join('')}</tr>`;
  });
  html += '</tbody></table></div>';

  output.innerHTML = html;
}

// ─── FRACTION HELPER ───────────────────

function toFrac(n) {
  const whole = Math.floor(n);
  const decimal = n - whole;
  const fractions = [
    { val:0, str:'' }, { val:0.125, str:'1/8' }, { val:0.25, str:'1/4' },
    { val:0.375, str:'3/8' }, { val:0.5, str:'1/2' }, { val:0.625, str:'5/8' },
    { val:0.75, str:'3/4' }, { val:0.875, str:'7/8' }, { val:1.0, str:'' }
  ];
  let closest = fractions[0], minDiff = 1;
  for (const f of fractions) {
    const diff = Math.abs(decimal - f.val);
    if (diff < minDiff) { minDiff = diff; closest = f; }
  }
  if (closest.val === 1.0) return (whole + 1).toString();
  if (closest.str === '') return whole.toString();
  return whole > 0 ? `${whole}-${closest.str}` : closest.str;
}

// ─── HOME PAGE SIZE GRID ───────────────

function initHomeSizeGrid() {
  const grid = document.getElementById('homeSizeGrid');
  if (!grid) return;

  const ranges = [
    { key:'infant',  label:'Infant',  sizes:'Preemie – 24M', bg:'var(--orange-light)', genders:[{key:'infant_girls',label:'Girls'},{key:'infant_boys',label:'Boys'}] },
    { key:'toddler', label:'Toddler', sizes:'2T – 5T',       bg:'var(--sage)',         genders:[{key:'toddler_girls',label:'Girls'},{key:'toddler_boys',label:'Boys'}] },
    { key:'kids',    label:'Kids',    sizes:'4 – 6X / 4 – 7', bg:'var(--gold-light)',  genders:[{key:'girls',label:'Girls'},{key:'boys',label:'Boys'}] },
    { key:'youth',   label:'Youth',   sizes:'7 – 20',         bg:'var(--orange-light)', genders:[{key:'young_ladies',label:'Young Ladies'},{key:'young_men',label:'Young Men'}] },
    { key:'women',   label:'Women',   sizes:'XS – 3XL',       bg:'var(--sage)',         genders:[{key:'women',label:'Women'}] },
    { key:'men',     label:'Men',     sizes:'XS – 3XL',       bg:'var(--gold-light)',   genders:[{key:'men',label:'Men'}] },
  ];

  grid.innerHTML = ranges.map(r => {
    const links = r.genders.map(g =>
      `<a href="#" onclick="openSizeRangeDirect('${r.key}','${g.key}'); return false;" style="color:var(--burnt-orange); font-weight:700; font-size:0.82rem; text-decoration:underline; text-underline-offset:2px">${g.label}</a>`
    ).join('<span style="color:var(--warm-gray); margin:0 6px">|</span>');

    return `
      <div class="size-card">
        <div class="size-card-icon" style="background:${r.bg}; font-family:var(--font-display); font-size:0.82rem; color:var(--walnut)">${r.sizes}</div>
        <h4>${r.label}</h4>
        <div style="margin-top:6px">${links}</div>
      </div>`;
  }).join('');
}

// ─── SIZE RANGE LANDING PAGES ──────────

function openSizeRangeDirect(rangeKey, genderKey) {
  openSizeRange(rangeKey);
  // Auto-select the gender
  setTimeout(() => {
    const btns = document.querySelectorAll('#sizeRangeGenderSelect .option-btn');
    btns.forEach(btn => {
      if (btn.onclick && btn.outerHTML.includes(genderKey)) {
        selectSizeRangeGender(genderKey, btn);
      }
    });
  }, 50);
}

function openSizeRange(rangeKey) {
  const config = SIZE_RANGE_CONFIG[rangeKey];
  if (!config) return;

  state.currentSizeRange = rangeKey;
  state.currentSizeRangeGender = null;

  document.getElementById('sizeRangeTitle').textContent = config.title;
  document.getElementById('sizeRangeSubtitle').textContent = config.subtitle;

  // Build gender buttons
  const genderContainer = document.getElementById('sizeRangeGenderSelect');
  const stroke = '#5C7A50';
  const fill = '#DDE8D6';

  genderContainer.innerHTML = config.genders.map(g => `
    <button class="option-btn" onclick="selectSizeRangeGender('${g.key}', this)">
      ${g.label}
    </button>
  `).join('');

  document.getElementById('sizeRangeResults').style.display = 'none';
  navigateTo('sizerange');
}

function selectSizeRangeGender(genderKey, btn) {
  state.currentSizeRangeGender = genderKey;

  btn.parentElement.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  const patterns = TOP_PATTERNS[genderKey];
  if (!patterns) return;

  // Get unique categories
  const cats = [...new Set(patterns.map(p => p.cat))];
  const catLabels = {
    tops:'Tops', bottoms:'Bottoms', dresses:'Dresses', skirts:'Skirts',
    outerwear:'Outerwear', sleepwear:'Sleepwear', accessories:'Accessories'
  };

  // Build tabs
  const tabContainer = document.getElementById('sizeRangeTabs');
  tabContainer.innerHTML = `<button class="tab-btn active" onclick="filterSizeRangeTab('all', this)">All (${patterns.length})</button>` +
    cats.map(c => {
      const count = patterns.filter(p => p.cat === c).length;
      return `<button class="tab-btn" onclick="filterSizeRangeTab('${c}', this)">${catLabels[c] || c} (${count})</button>`;
    }).join('');

  state.currentSizeRangeTab = 'all';
  renderSizeRangeGrid();
  document.getElementById('sizeRangeResults').style.display = 'block';

  setTimeout(() => {
    document.getElementById('sizeRangeResults').scrollIntoView({ behavior:'smooth', block:'start' });
  }, 100);
}

function filterSizeRangeTab(cat, btn) {
  state.currentSizeRangeTab = cat;
  document.querySelectorAll('#sizeRangeTabs .tab-btn').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderSizeRangeGrid();
}

function renderSizeRangeGrid() {
  const container = document.getElementById('sizeRangeGrid');
  let patterns = TOP_PATTERNS[state.currentSizeRangeGender] || [];

  if (state.currentSizeRangeTab !== 'all') {
    patterns = patterns.filter(p => p.cat === state.currentSizeRangeTab);
  }

  container.innerHTML = patterns.map((p, i) => {
    const svgIcon = GarmentSVG.catalogIcon(p.image);
    const diffClass = p.difficulty.toLowerCase();
    return `
      <div class="pattern-card">
        <div class="pattern-card-img" style="background:linear-gradient(135deg, var(--warm-cream), var(--linen))">
          ${svgIcon}
          <span class="difficulty-badge ${diffClass}">${p.difficulty}</span>
        </div>
        <div class="pattern-card-body">
          <h4>${p.name}</h4>
          <p>${p.desc}</p>
          <div class="fabric-tags">
            <span class="fabric-tag">${p.cat}</span>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ─── INIT ──────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initGenderSelect();
  initBuilderGarmentTypes();
  initHomeSizeGrid();

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePrintModal();
  });

  document.getElementById('printOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePrintModal();
  });
});
