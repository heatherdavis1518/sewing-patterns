/* ═══════════════════════════════════════
   STITCH & SEW — Application Logic
   ═══════════════════════════════════════ */

// ─── STATE ─────────────────────────────

const state = {
  // Pattern browser
  selectedGender: null,
  selectedAgeGroup: null,
  selectedSize: null,
  selectedSizeData: null,
  currentCatalogTab: 'tops',
  activeFabricFilter: 'all',

  // Builder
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

// ─── ICON MAP ──────────────────────────

const PATTERN_ICONS = {
  tshirt:'&#128085;', tank:'&#127939;', henley:'&#128085;', buttonup:'&#128084;',
  blouse:'&#128090;', hoodie:'&#129509;', raglan:'&#128085;', peplum:'&#128087;',
  tunic:'&#128087;', vest:'&#129508;', jacket:'&#129509;', onesie:'&#128118;',
  elasticpants:'&#128086;', joggers:'&#128086;', leggings:'&#128086;',
  jeans:'&#128086;', shorts:'&#129507;', gatheredskirt:'&#128089;',
  alineskirt:'&#128089;', overalls:'&#128086;', bloomers:'&#128118;', dress:'&#128087;'
};

// ─── NAVIGATION ────────────────────────

function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  // Update active nav link
  document.querySelectorAll('.nav-links a, .nav-links button').forEach(a => a.classList.remove('active'));
  document.querySelectorAll(`[data-page="${pageId}"]`).forEach(a => a.classList.add('active'));

  // Close mobile nav & dropdowns
  document.getElementById('navLinks').classList.remove('open');
  document.querySelectorAll('.dropdown-menu').forEach(d => d.classList.remove('show'));

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

function toggleDropdown(btn) {
  const menu = btn.nextElementSibling;
  document.querySelectorAll('.dropdown-menu').forEach(d => {
    if (d !== menu) d.classList.remove('show');
  });
  menu.classList.toggle('show');
}

// Close dropdowns on outside click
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

function selectGender(gender) {
  state.selectedGender = gender;
  state.selectedAgeGroup = null;
  state.selectedSize = null;

  // Highlight button
  document.querySelectorAll('#genderSelect .option-btn').forEach(b => b.classList.remove('selected'));
  event.target.classList.add('selected');

  // Populate age groups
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

  document.querySelectorAll('#ageGroupSelect .option-btn').forEach(b => b.classList.remove('selected'));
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

  document.querySelectorAll('#sizeSelect .option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  state.activeFabricFilter = 'all';
  state.currentCatalogTab = 'tops';

  // Build fabric filter chips
  buildFabricFilter();

  // Show results
  document.getElementById('catalogResults').style.display = 'block';
  renderPatternGrid();

  // Reset tab UI
  document.querySelectorAll('.tabs .tab-btn').forEach((t, i) => {
    t.classList.toggle('active', i === 0);
  });

  setTimeout(() => {
    document.getElementById('catalogResults').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function buildFabricFilter() {
  const container = document.getElementById('fabricFilter');
  const allFabrics = new Set();

  PATTERN_CATALOG[state.currentCatalogTab].forEach(p => {
    p.fabrics.forEach(f => allFabrics.add(f));
  });

  let html = '<span class="filter-label">Filter by fabric:</span>';
  html += `<button class="filter-chip active" onclick="filterByFabric('all', this)">All</button>`;
  allFabrics.forEach(f => {
    const label = FABRIC_ADJUSTMENTS[f]?.label.split('(')[0].trim() || f;
    html += `<button class="filter-chip" onclick="filterByFabric('${f}', this)">${label}</button>`;
  });
  container.innerHTML = html;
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
  const ageGroup = MEASUREMENTS[state.selectedAgeGroup]?.ageGroup;
  let patterns = PATTERN_CATALOG[state.currentCatalogTab];

  // Filter by age limit
  patterns = patterns.filter(p => {
    if (!p.ageLimit) return true;
    return p.ageLimit.includes(ageGroup);
  });

  // Also show non-age-limited patterns
  patterns = PATTERN_CATALOG[state.currentCatalogTab].filter(p => {
    if (p.ageLimit && !p.ageLimit.includes(ageGroup)) return false;
    return true;
  });

  // Filter by fabric
  if (state.activeFabricFilter !== 'all') {
    patterns = patterns.filter(p => p.fabrics.includes(state.activeFabricFilter));
  }

  if (patterns.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:var(--dusty-rose); padding:2rem">No patterns match this filter. Try a different fabric type.</p>';
    return;
  }

  container.innerHTML = patterns.map(p => {
    const icon = PATTERN_ICONS[p.image] || '&#128085;';
    const diffClass = p.difficulty.toLowerCase();
    const fabricTags = p.fabrics.map(f => {
      const name = FABRIC_ADJUSTMENTS[f]?.label.split('(')[0].trim().split('/')[0].trim() || f;
      return `<span class="fabric-tag">${name}</span>`;
    }).join('');

    return `
      <div class="pattern-card" onclick="showToast('Pattern: ${p.name} — Size ${state.selectedSize}')">
        <div class="pattern-card-img">
          ${icon}
          <span class="difficulty-badge ${diffClass}">${p.difficulty}</span>
        </div>
        <div class="pattern-card-body">
          <h4>${p.name}</h4>
          <p>${p.description}</p>
          <div class="fabric-tags">${fabricTags}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ─── BUILDER ───────────────────────────

function populateBuilderOptions(containerId, options, optionKey, multi) {
  const container = document.getElementById(containerId);
  container.innerHTML = options.map(opt =>
    `<button class="option-btn" onclick="selectBuilderOption('${optionKey}','${opt.replace(/'/g,"\\'")}',this,${!!multi})">${opt}</button>`
  ).join('');
}

function selectBuilderOption(key, value, btn, multi) {
  if (multi) {
    // Toggle for embellishments
    btn.classList.toggle('selected');
    const idx = state.builder.embellishments.indexOf(value);
    if (idx >= 0) {
      state.builder.embellishments.splice(idx, 1);
    } else {
      state.builder.embellishments.push(value);
    }
  } else {
    // Single select
    const siblings = btn.parentElement.querySelectorAll('.option-btn');
    siblings.forEach(s => s.classList.remove('selected'));
    btn.classList.add('selected');
    state.builder[key] = value;
  }

  // Show/hide relevant sections based on garment type
  if (key === 'garmentType') {
    const isTop = value === 'Top';
    document.getElementById('builderNecklineGroup').style.display   = isTop ? 'block' : 'none';
    document.getElementById('builderBodiceGroup').style.display     = isTop ? 'block' : 'none';
    document.getElementById('builderSleeveGroup').style.display     = isTop ? 'block' : 'none';
    document.getElementById('builderTopLengthGroup').style.display  = isTop ? 'block' : 'none';
    document.getElementById('builderBottomStyleGroup').style.display  = isTop ? 'none' : 'block';
    document.getElementById('builderWaistbandGroup').style.display    = isTop ? 'none' : 'block';
    document.getElementById('builderBottomLengthGroup').style.display = isTop ? 'none' : 'block';
    document.getElementById('builderClosureGroup').style.display   = 'block';
    document.getElementById('builderHemGroup').style.display       = 'block';
    document.getElementById('builderEmbellishGroup').style.display = 'block';
    document.getElementById('builderFabricGroup').style.display    = 'block';

    // Populate sub-options
    if (isTop) {
      populateBuilderOptions('builderNeckline', BUILDER_OPTIONS.neckline, 'neckline');
      populateBuilderOptions('builderBodice', BUILDER_OPTIONS.bodiceStyle, 'bodiceStyle');
      populateBuilderOptions('builderSleeve', BUILDER_OPTIONS.sleeveStyle, 'sleeveStyle');
      populateBuilderOptions('builderTopLength', BUILDER_OPTIONS.length.top, 'length');
    } else {
      populateBuilderOptions('builderBottomStyle', BUILDER_OPTIONS.bottomStyle, 'bottomStyle');
      populateBuilderOptions('builderWaistband', BUILDER_OPTIONS.waistband, 'waistband');
      populateBuilderOptions('builderBottomLength', BUILDER_OPTIONS.length.bottom, 'length');
    }
    populateBuilderOptions('builderClosure', BUILDER_OPTIONS.closure, 'closure');
    populateBuilderOptions('builderHem', BUILDER_OPTIONS.hemFinish, 'hemFinish');
    populateBuilderOptions('builderEmbellish', BUILDER_OPTIONS.embellishments, 'embellishments', true);

    // Fabric options
    const fabricContainer = document.getElementById('builderFabric');
    fabricContainer.innerHTML = Object.entries(FABRIC_ADJUSTMENTS).map(([key, v]) =>
      `<button class="option-btn" onclick="selectBuilderFabric('${key}', this)">${v.label.split('(')[0].trim()}</button>`
    ).join('');

    // Reset builder state for new type
    state.builder.neckline = null;
    state.builder.bodiceStyle = null;
    state.builder.sleeveStyle = null;
    state.builder.bottomStyle = null;
    state.builder.waistband = null;
    state.builder.closure = null;
    state.builder.hemFinish = null;
    state.builder.length = null;
    state.builder.fabric = null;
    state.builder.embellishments = [];
  }

  updateBuilderPreview();
}

function selectBuilderFabric(fabricKey, btn) {
  btn.parentElement.querySelectorAll('.option-btn').forEach(s => s.classList.remove('selected'));
  btn.classList.add('selected');
  state.builder.fabric = fabricKey;

  const fab = FABRIC_ADJUSTMENTS[fabricKey];
  const notesDiv = document.getElementById('fabricNotes');
  const notesTitle = document.getElementById('fabricNotesTitle');
  const notesText = document.getElementById('fabricNotesText');

  notesDiv.style.display = 'block';
  notesTitle.textContent = fab.description;
  notesText.textContent = fab.notes;

  updateBuilderPreview();
}

function updateBuilderSizes() {
  const gender = document.getElementById('builderGender').value;
  const ageGroupSelect = document.getElementById('builderAgeGroup');
  ageGroupSelect.innerHTML = '<option value="">Age Group...</option>';
  document.getElementById('builderSize').innerHTML = '<option value="">Size...</option>';

  if (!gender) return;

  const groups = getGroupsForGender(gender);
  groups.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.key;
    opt.textContent = g.label;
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
    opt.value = s;
    opt.textContent = s;
    sizeSelect.appendChild(opt);
  });
}

function updateBuilderPreview() {
  const b = state.builder;
  const sizeSelect = document.getElementById('builderSize');
  const sizeLabel = sizeSelect.value || '—';

  document.getElementById('pvType').textContent     = b.garmentType || '—';
  document.getElementById('pvSize').textContent      = sizeLabel;
  document.getElementById('pvNeckline').textContent  = b.neckline || '—';
  document.getElementById('pvBodice').textContent    = b.bodiceStyle || '—';
  document.getElementById('pvSleeves').textContent   = b.sleeveStyle || '—';
  document.getElementById('pvLength').textContent    = b.length || (b.bottomStyle || '—');
  document.getElementById('pvClosure').textContent   = b.closure || '—';
  document.getElementById('pvHem').textContent       = b.hemFinish || '—';
  document.getElementById('pvFabric').textContent    = b.fabric ? FABRIC_ADJUSTMENTS[b.fabric].label.split('(')[0].trim() : '—';
  document.getElementById('pvExtras').textContent    = b.embellishments.length > 0 ? b.embellishments.join(', ') : '—';

  // Update sketch icon
  const sketch = document.getElementById('previewSketch');
  if (b.garmentType === 'Top') {
    sketch.innerHTML = '<span>&#128085;</span>';
  } else if (b.garmentType === 'Bottom') {
    sketch.innerHTML = '<span>&#128086;</span>';
  }
}

function viewPatternMeasurements() {
  const groupKey = document.getElementById('builderAgeGroup').value;
  const sizeKey = document.getElementById('builderSize').value;

  if (!groupKey || !sizeKey) {
    showToast('Please select your gender, age group, and size first.');
    return;
  }

  // Switch to measurements page with the right selection
  navigateTo('measurements');

  const gender = document.getElementById('builderGender').value;
  document.getElementById('chartGender').value = gender;
  updateChartGroups();
  document.getElementById('chartGroup').value = groupKey;
  renderSizeChart();

  showToast(`Showing measurements for size ${sizeKey}`);
}

// ─── SIZE CHARTS PAGE ──────────────────

function updateChartGroups() {
  const gender = document.getElementById('chartGender').value;
  const groupSelect = document.getElementById('chartGroup');
  groupSelect.innerHTML = '<option value="">Select Age Group...</option>';
  document.getElementById('chartOutput').innerHTML = '';

  if (!gender) return;

  const groups = getGroupsForGender(gender);
  groups.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g.key;
    opt.textContent = g.label;
    groupSelect.appendChild(opt);
  });
}

function renderSizeChart() {
  const groupKey = document.getElementById('chartGroup').value;
  const output = document.getElementById('chartOutput');

  if (!groupKey || !MEASUREMENTS[groupKey]) {
    output.innerHTML = '';
    return;
  }

  const group = MEASUREMENTS[groupKey];
  const sizes = Object.keys(group.sizes);
  const sampleData = group.sizes[sizes[0]];
  const measurementKeys = Object.keys(sampleData).filter(k =>
    !['age','weight','height'].includes(k)
  );

  const SA = SEAM_ALLOWANCES.standard;

  // Format measurement names nicely
  const nameMap = {
    chest:'Chest', waist:'Waist', hip:'Hip', bust:'Bust',
    backWaistLength:'Back Waist Length', frontWaistLength:'Front Waist Length',
    shoulder:'Shoulder Width', neck:'Neck Circ.', armholeDepth:'Armhole Depth',
    sleeveLength:'Sleeve Length', upperArm:'Upper Arm Circ.', wrist:'Wrist Circ.',
    acrossBack:'Across Back', acrossFront:'Across Front',
    inseam:'Inseam', outseam:'Outseam',
    frontRise:'Front Rise', backRise:'Back Rise',
    thigh:'Thigh Circ.', knee:'Knee Circ.'
  };

  // Build body measurement table
  let html = `<h3 style="margin:2rem 0 1rem">Body Measurements — ${group.label}</h3>`;
  html += '<div class="measurement-table-wrap"><table class="measurement-table">';
  html += `<thead><tr><th>Measurement</th>${sizes.map(s => `<th>${s}</th>`).join('')}</tr></thead><tbody>`;

  // Add age/weight/height rows first
  if (sampleData.age) {
    html += `<tr><td><strong>Age</strong></td>${sizes.map(s => `<td>${group.sizes[s].age || ''}</td>`).join('')}</tr>`;
  }
  if (sampleData.weight) {
    html += `<tr><td><strong>Weight</strong></td>${sizes.map(s => `<td>${group.sizes[s].weight || ''}</td>`).join('')}</tr>`;
  }
  if (sampleData.height) {
    html += `<tr><td><strong>Height</strong></td>${sizes.map(s => `<td>${group.sizes[s].height || ''}</td>`).join('')}</tr>`;
  }

  measurementKeys.forEach(key => {
    const label = nameMap[key] || key;
    html += `<tr><td><strong>${label}</strong></td>`;
    html += sizes.map(s => `<td>${group.sizes[s][key]}"</td>`).join('');
    html += '</tr>';
  });

  html += '</tbody></table></div>';

  // Build pattern cut measurement table
  html += `<h3 style="margin:2rem 0 1rem">Pattern Cutting Measurements (with 5/8" SA + Ease)</h3>`;
  html += '<div class="measurement-table-wrap"><table class="measurement-table">';
  html += `<thead><tr><th>Pattern Piece Measurement</th>${sizes.map(s => `<th>${s}</th>`).join('')}</tr></thead><tbody>`;

  // Calculate pattern measurements
  const patternRows = [
    { label:'Half Chest (fold to side, +ease +SA)', calc: d => toFrac((d.chest || d.bust)/4 + 0.5 + SA.seam) },
    { label:'Half Waist (+ease +SA)', calc: d => toFrac(d.waist/4 + 0.25 + SA.seam) },
    { label:'Half Hip (+ease +SA)', calc: d => toFrac(d.hip/4 + 0.5 + SA.seam) },
    { label:'Bodice Length (neck SA + BWL + hem)', calc: d => toFrac(d.backWaistLength + SA.neckline + SA.hemTop) },
    { label:'Half Shoulder (+SA)', calc: d => toFrac(d.shoulder/2 + SA.seam) },
    { label:'Armhole Depth (+SA)', calc: d => toFrac(d.armholeDepth + SA.seam) },
    { label:'Sleeve Length (cap SA + length + hem)', calc: d => toFrac(d.sleeveLength + SA.seam + SA.hemSleeve) },
    { label:'Half Upper Arm (+ease +SA)', calc: d => toFrac(d.upperArm/2 + 0.75 + SA.seam) },
    { label:'Half Wrist (+SA)', calc: d => toFrac(d.wrist/2 + SA.seam) },
    { label:'Inseam (+SA +hem)', calc: d => toFrac(d.inseam + SA.seam + SA.hemBottom) },
    { label:'Front Rise (+waist SA +crotch SA)', calc: d => toFrac(d.frontRise + SA.seam * 2) },
    { label:'Back Rise (+waist SA +crotch SA)', calc: d => toFrac(d.backRise + SA.seam * 2) },
    { label:'Half Thigh (+ease +SA)', calc: d => toFrac(d.thigh/2 + 1 + SA.seam) },
    { label:'Outseam (+waist SA +hem)', calc: d => toFrac(d.outseam + SA.seam + SA.hemBottom) },
  ];

  patternRows.forEach(row => {
    html += `<tr><td><strong>${row.label}</strong></td>`;
    html += sizes.map(s => {
      const d = group.sizes[s];
      return `<td>${row.calc(d)}"</td>`;
    }).join('');
    html += '</tr>';
  });

  html += '</tbody></table></div>';

  // Seam allowance reference
  html += `
    <div class="selector-section" style="margin-top:2rem">
      <h3>Seam Allowance Built Into These Measurements</h3>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:1rem; margin-top:1rem">
        <div><strong>Construction seams:</strong> 5/8"</div>
        <div><strong>Neckline:</strong> 3/8"</div>
        <div><strong>Top/sleeve hem:</strong> 1"</div>
        <div><strong>Pants/skirt hem:</strong> 1-1/2"</div>
        <div><strong>Chest ease:</strong> 2" total</div>
        <div><strong>Hip ease:</strong> 2" total</div>
      </div>
    </div>
  `;

  output.innerHTML = html;
}

// ─── FRACTION HELPER ───────────────────

function toFrac(n) {
  const whole = Math.floor(n);
  const decimal = n - whole;

  const fractions = [
    { val: 0,      str: '' },
    { val: 0.125,  str: '1/8' },
    { val: 0.25,   str: '1/4' },
    { val: 0.375,  str: '3/8' },
    { val: 0.5,    str: '1/2' },
    { val: 0.625,  str: '5/8' },
    { val: 0.75,   str: '3/4' },
    { val: 0.875,  str: '7/8' },
    { val: 1.0,    str: '' }
  ];

  let closest = fractions[0];
  let minDiff = Math.abs(decimal - fractions[0].val);

  for (const f of fractions) {
    const diff = Math.abs(decimal - f.val);
    if (diff < minDiff) {
      minDiff = diff;
      closest = f;
    }
  }

  if (closest.val === 1.0) {
    return (whole + 1).toString();
  } else if (closest.str === '') {
    return whole.toString();
  } else {
    return whole > 0 ? `${whole}-${closest.str}` : closest.str;
  }
}

// ─── INIT ──────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Nothing special needed — SPA is ready
  console.log('Stitch & Sew loaded successfully.');
});
