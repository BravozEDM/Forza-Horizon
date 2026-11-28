const ADMIN_SECRET_KEY = 'gmr2026';
const STORAGE_KEY = 'blanco_gmr_goliath_fh6_v7';
const GOLIATH_MAP_SRC = './assets/goliath-map.jpg';

let entries = loadInitialData();
let currentStatusFilter = 'all';

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn('No se pudo leer localStorage, usando datos base.', e);
  }
  return JSON.parse(JSON.stringify(GOLIATH_DATA));
}

function parseTimeToMs(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const clean = timeStr.trim();
  const parts = clean.split(':');
  if (parts.length === 2) {
    const mins = parseInt(parts[0], 10);
    const secs = parseFloat(parts[1]);
    if (isNaN(mins) || isNaN(secs)) return null;
    return Math.round((mins * 60 + secs) * 1000);
  } else if (parts.length === 3) {
    const hours = parseInt(parts[0], 10);
    const mins = parseInt(parts[1], 10);
    const secs = parseFloat(parts[2]);
    if (isNaN(hours) || isNaN(mins) || isNaN(secs)) return null;
    return Math.round((hours * 3600 + mins * 60 + secs) * 1000);
  }
  return null;
}

function formatMsToTime(ms, includePlus = false) {
  if (ms === null || isNaN(ms)) return '—';
  const prefix = includePlus ? '+' : '';
  const totalSeconds = Math.floor(ms / 1000);
  const millis = Math.floor(ms % 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad2 = (n) => String(n).padStart(2, '0');
  const pad3 = (n) => String(n).padStart(3, '0');

  if (hours > 0) {
    return `${prefix}${hours}:${pad2(minutes)}:${pad2(seconds)}.${pad3(millis)}`;
  }
  return `${prefix}${pad2(minutes)}:${pad2(seconds)}.${pad3(millis)}`;
}

function getPilotBadgeStyle(pilot) {
  const p = (pilot || '').toLowerCase();
  if (p.includes('iván') || p.includes('ivan')) return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
  if (p.includes('santi')) return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
  if (p.includes('blanco')) return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
  if (p.includes('jaison')) return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
  if (p.includes('helbert')) return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
  if (p.includes('kate')) return 'bg-pink-500/15 text-pink-300 border-pink-500/30';
  return 'bg-slate-500/15 text-slate-300 border-slate-500/30';
}

function getSortedEntries() {
  return [...entries]
    .map(item => ({
      ...item,
      ms: parseTimeToMs(item.time)
    }))
    .sort((a, b) => {
      if (a.ms !== null && b.ms !== null) return a.ms - b.ms;
      if (a.ms !== null) return -1;
      if (b.ms !== null) return 1;
      return a.id - b.id;
    });
}

function updateKPIs(sorted) {
  const completed = sorted.filter(item => item.ms !== null);
  const totalCars = sorted.length;

  if (completed.length > 0) {
    const best = completed[0];
    const worst = completed[completed.length - 1];

    document.getElementById('kpi-best-time').textContent = best.time;
    document.getElementById('kpi-best-car').textContent = `${best.car} (${best.pilot})`;

    document.getElementById('kpi-worst-time').textContent = worst.time;
    document.getElementById('kpi-worst-car').textContent = `${worst.car} (${worst.pilot})`;
  } else {
    document.getElementById('kpi-best-time').textContent = '--:--.---';
    document.getElementById('kpi-best-car').textContent = 'Sin registros';

    document.getElementById('kpi-worst-time').textContent = '--:--.---';
    document.getElementById('kpi-worst-car').textContent = 'Sin registros';
  }

  document.getElementById('kpi-total-cars').textContent = String(totalCars);
  document.getElementById('kpi-total-cars-sub').textContent =
    `${completed.length} con tiempo • ${totalCars - completed.length} pendientes`;
}

function renderTable() {
  const sorted = getSortedEntries();
  updateKPIs(sorted);

  const leaderMs = sorted.length > 0 && sorted[0].ms !== null ? sorted[0].ms : null;
  const searchQuery = (document.getElementById('search-input').value || '').toLowerCase().trim();

  let rankCounter = 0;
  const ranked = sorted.map(item => {
    if (item.ms !== null) {
      rankCounter += 1;
      return { ...item, rank: rankCounter };
    }
    return { ...item, rank: null };
  });

  const filtered = ranked.filter(item => {
    if (currentStatusFilter === 'completed' && item.ms === null) return false;
    if (currentStatusFilter === 'pending' && item.ms !== null) return false;

    if (searchQuery) {
      const haystack = `${item.pilot} ${item.car}`.toLowerCase();
      if (!haystack.includes(searchQuery)) return false;
    }
    return true;
  });

  const tbody = document.getElementById('leaderboard-body');
  const emptyState = document.getElementById('empty-state');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  tbody.innerHTML = filtered.map(item => {
    const isCompleted = item.ms !== null;

    let posHtml = `<span class="text-slate-600 font-mono text-xs">—</span>`;
    let rowHighlight = 'hover:bg-white/[0.03]';
    if (item.rank === 1) {
      posHtml = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 font-black text-xs shadow-sm">1º</span>`;
      rowHighlight = 'bg-amber-500/[0.04] hover:bg-amber-500/[0.07]';
    } else if (item.rank === 2) {
      posHtml = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-300/20 border border-slate-300/40 text-slate-200 font-black text-xs">2º</span>`;
    } else if (item.rank === 3) {
      posHtml = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange-600/20 border border-orange-500/40 text-orange-300 font-black text-xs">3º</span>`;
    } else if (item.rank !== null) {
      posHtml = `<span class="text-slate-300 font-mono font-bold text-xs">${item.rank}º</span>`;
    }

    const timeHtml = isCompleted
      ? `<span class="tabular-telemetry font-bold text-sm sm:text-base ${item.rank === 1 ? 'text-forza-gold' : 'text-white'}">${escapeHtml(item.time)}</span>`
      : `<span class="text-xs font-medium text-slate-500 italic">Pendiente</span>`;

    let diffHtml = `<span class="text-slate-600 font-mono text-xs">—</span>`;
    if (isCompleted && leaderMs !== null) {
      if (item.rank === 1) {
        diffHtml = `<span class="px-2 py-0.5 rounded bg-forza-gold/15 text-forza-gold font-mono text-[11px] font-bold">LÍDER</span>`;
      } else {
        const diffMs = item.ms - leaderMs;
        diffHtml = `<span class="tabular-telemetry text-xs font-semibold text-rose-400">${formatMsToTime(diffMs, true)}</span>`;
      }
    }

    let streamHtml = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-[11px] font-semibold">⏳ Pendiente</span>`;
    if (item.streamResult === 'win') {
      streamHtml = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-bold">✅ 1.º Victoria</span>`;
    } else if (item.streamResult === 'loss') {
      const posLabel = item.finishPos ? `${item.finishPos}.º` : 'Sin puesto';
      streamHtml = `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-[11px] font-bold">❌ ${escapeHtml(posLabel)}</span>`;
    }

    const videoHtml = item.videoUrl
      ? `<a href="${escapeHtml(item.videoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-forza-crimson/20 hover:bg-forza-crimson text-rose-200 hover:text-white border border-forza-crimson/40 text-xs font-bold transition" title="Ver episodio en YouTube">
          <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          <span>Ver</span>
        </a>`
      : `<span class="text-slate-600 text-xs">—</span>`;

    return `
      <tr class="${rowHighlight} transition-colors">
        <td class="py-3.5 px-4 text-center whitespace-nowrap">${posHtml}</td>
        <td class="py-3.5 px-4 whitespace-nowrap">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-md border text-xs font-bold ${getPilotBadgeStyle(item.pilot)}">
            ${escapeHtml(item.pilot)}
          </span>
        </td>
        <td class="py-3.5 px-4 font-bold text-slate-100 whitespace-nowrap">${escapeHtml(item.car)}</td>
        <td class="py-3.5 px-4 text-right whitespace-nowrap">${timeHtml}</td>
        <td class="py-3.5 px-4 text-right whitespace-nowrap">${diffHtml}</td>
        <td class="py-3.5 px-4 text-center whitespace-nowrap">${streamHtml}</td>
        <td class="py-3.5 px-4 text-center whitespace-nowrap">${videoHtml}</td>
      </tr>
    `;
  }).join('');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setStatusFilter(status) {
  currentStatusFilter = status;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-white/10', 'text-white');
    btn.classList.add('text-slate-400');
  });
  const activeBtn = document.getElementById(`filter-${status}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-white/10', 'text-white');
    activeBtn.classList.remove('text-slate-400');
  }
  renderTable();
}

function resetFilters() {
  document.getElementById('search-input').value = '';
  setStatusFilter('all');
}

function toggleFinishPosInput() {
  const streamVal = document.getElementById('admin-stream').value;
  const wrapper = document.getElementById('admin-pos-wrapper');
  if (streamVal === 'loss') {
    wrapper.classList.remove('hidden');
  } else {
    wrapper.classList.add('hidden');
  }
}

function openAdminModal() {
  populateAdminSelect();
  updateJsonExportBox();
  document.getElementById('admin-modal').classList.remove('hidden');
}

function closeAdminModal() {
  document.getElementById('admin-modal').classList.add('hidden');
}

function populateAdminSelect() {
  const select = document.getElementById('admin-select-car');
  const currentVal = select.value;
  select.innerHTML = `<option value="__NEW__">+ Añadir nuevo vehículo a la lista...</option>`;
  entries.forEach(item => {
    const statusTag = item.time ? `[${item.time}]` : '[Pendiente]';
    const opt = document.createElement('option');
    opt.value = String(item.id);
    opt.textContent = `${item.pilot} — ${item.car} ${statusTag}`;
    select.appendChild(opt);
  });
  if ([...select.options].some(o => o.value === currentVal)) {
    select.value = currentVal;
  }
  loadCarIntoForm();
}

function loadCarIntoForm() {
  const val = document.getElementById('admin-select-car').value;
  if (val === '__NEW__') {
    document.getElementById('admin-pilot').value = '';
    document.getElementById('admin-car').value = '';
    document.getElementById('admin-time').value = '';
    document.getElementById('admin-stream').value = 'pending';
    document.getElementById('admin-finish-pos').value = '2';
    document.getElementById('admin-video').value = '';
    toggleFinishPosInput();
    return;
  }
  const item = entries.find(e => String(e.id) === val);
  if (item) {
    document.getElementById('admin-pilot').value = item.pilot || '';
    document.getElementById('admin-car').value = item.car || '';
    document.getElementById('admin-time').value = item.time || '';
    document.getElementById('admin-stream').value = item.streamResult || 'pending';
    document.getElementById('admin-finish-pos').value = item.finishPos ? String(item.finishPos) : '2';
    document.getElementById('admin-video').value = item.videoUrl || '';
    toggleFinishPosInput();
  }
}

function saveAdminEntry() {
  const val = document.getElementById('admin-select-car').value;
  const pilot = document.getElementById('admin-pilot').value.trim();
  const car = document.getElementById('admin-car').value.trim();
  const rawTime = document.getElementById('admin-time').value.trim();
  const streamResult = document.getElementById('admin-stream').value;
  const finishPos = streamResult === 'loss'
    ? parseInt(document.getElementById('admin-finish-pos').value, 10)
    : (streamResult === 'win' ? 1 : null);
  const videoUrl = document.getElementById('admin-video').value.trim();

  if (!pilot || !car) {
    showToast('Escribe al menos el piloto y el nombre del coche.', '⚠️');
    return;
  }

  if (rawTime && parseTimeToMs(rawTime) === null) {
    showToast('Formato de tiempo inválido. Usa MM:SS.mmm (ej. 24:10.500)', '⚠️');
    return;
  }

  const cleanTime = rawTime ? rawTime : null;

  if (val === '__NEW__') {
    const maxId = entries.reduce((max, item) => Math.max(max, item.id), 0);
    entries.push({
      id: maxId + 1,
      pilot,
      car,
      time: cleanTime,
      streamResult,
      finishPos,
      videoUrl
    });
  } else {
    const idx = entries.findIndex(e => String(e.id) === val);
    if (idx !== -1) {
      entries[idx] = {
        ...entries[idx],
        pilot,
        car,
        time: cleanTime,
        streamResult,
        finishPos,
        videoUrl
      };
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (e) {
    console.warn('No se pudo guardar en localStorage.', e);
  }

  populateAdminSelect();
  updateJsonExportBox();
  renderTable();
  showToast('Tabla actualizada ✔', '🏁');
}

function resetLocalChanges() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  entries = JSON.parse(JSON.stringify(GOLIATH_DATA));
  populateAdminSelect();
  updateJsonExportBox();
  renderTable();
  showToast('Datos restaurados a data.js.', '🔄');
}

function updateJsonExportBox() {
  const formatted = `const GOLIATH_DATA = ${JSON.stringify(entries, null, 2)};`;
  document.getElementById('json-export-box').value = formatted;
}

function copyJsonToClipboard() {
  const box = document.getElementById('json-export-box');
  box.select();
  box.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(box.value).then(() => {
    showToast('Copiado. Pégalo en data.js en GitHub.', '📋');
  }).catch(() => {
    showToast('Selecciona el cuadro y pulsa Ctrl+C.', 'ℹ️');
  });
}

function showToast(message, icon = '✔') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = message;
  document.getElementById('toast-icon').textContent = icon;
  toast.classList.remove('translate-y-[-120%]', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-[-120%]', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 3200);
}

function injectRuntimeStyles() {
  const oldStyle = document.getElementById('goliath-runtime-styles');
  if (oldStyle) oldStyle.remove();

  const style = document.createElement('style');
  style.id = 'goliath-runtime-styles';
  style.textContent = `
    .goliath-top-grid {
      display: grid !important;
      grid-template-columns: minmax(480px, 1.75fr) minmax(300px, 1fr) !important;
      gap: 20px !important;
      align-items: stretch !important;
      width: 100% !important;
      max-width: 100% !important;
      margin-bottom: 18px !important;
    }
    .circuit-map-card {
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      gap: 14px !important;
      background: rgba(17, 21, 32, 0.9) !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 14px !important;
      padding: 16px !important;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35) !important;
      min-width: 0 !important;
      width: 100% !important;
    }
    .circuit-map-card img {
      display: block !important;
      width: 100% !important;
      height: auto !important;
      max-height: 410px !important;
      object-fit: contain !important;
      background-color: #080a0f !important;
      border-radius: 10px !important;
      border: 1px solid rgba(225, 29, 72, 0.35) !important;
    }
    .circuit-map-info h3 {
      margin: 0 0 6px 0 !important;
      font-size: 1.05rem !important;
      font-weight: 700 !important;
      color: #f8fafc !important;
    }
    .circuit-map-info p {
      margin: 0 !important;
      font-size: 0.85rem !important;
      color: #94a3b8 !important;
      line-height: 1.5 !important;
    }
    .goliath-kpis-grid {
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      gap: 12px !important;
      min-width: 0 !important;
      width: 100% !important;
      height: 100% !important;
    }
    .goliath-kpis-grid > * {
      flex: 1 1 auto !important;
      width: 100% !important;
    }
    .table-scroll-wrapper {
      max-height: 520px !important;
      overflow-y: auto !important;
      overflow-x: auto !important;
      border-radius: 12px !important;
      position: relative !important;
    }
    .table-scroll-wrapper thead th {
      position: sticky !important;
      top: 0 !important;
      z-index: 10 !important;
      background-color: #111520 !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45) !important;
    }
    body.obs-mode .goliath-top-grid {
      display: none !important;
    }
    @media (max-width: 960px) {
      .goliath-top-grid {
        grid-template-columns: 1fr !important;
      }
      .circuit-map-card img {
        max-height: 280px !important;
      }
      .goliath-kpis-grid {
        height: auto !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function initTableScrollWrapper() {
  const tbody = document.getElementById('leaderboard-body');
  const table = tbody ? tbody.closest('table') : null;
  if (!table || !table.parentElement || table.parentElement.classList.contains('table-scroll-wrapper')) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'table-scroll-wrapper';
  table.parentNode.insertBefore(wrapper, table);
  wrapper.appendChild(table);
}

function getCardElement(metricEl) {
  if (!metricEl) return null;
  let curr = metricEl.parentElement;
  while (curr && curr !== document.body && curr.parentElement) {
    const parent = curr.parentElement;
    const isGridOrFlex = /grid|flex/.test(parent.className || '');
    if (isGridOrFlex && parent.children.length >= 2 && parent.children.length <= 4) {
      return curr;
    }
    curr = parent;
  }
  return metricEl.parentElement;
}

function findFilterBarContainer() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return null;
  let curr = searchInput.parentElement;
  while (curr && curr !== document.body && curr.parentElement) {
    const txt = (curr.textContent || '').toLowerCase();
    if (txt.includes('todos') && txt.includes('completados') && txt.includes('pendientes') && !curr.querySelector('table')) {
      return curr;
    }
    curr = curr.parentElement;
  }
  return searchInput.parentElement;
}

function expandParentWidthIfNeeded(el) {
  let curr = el ? el.parentElement : null;
  let steps = 0;
  while (curr && curr !== document.body && steps < 4) {
    const cs = window.getComputedStyle(curr);
    if (cs.display === 'grid' || (cs.maxWidth && cs.maxWidth !== 'none')) {
      curr.style.maxWidth = '100%';
      curr.style.width = '100%';
      if (cs.display === 'grid') {
        curr.style.gridTemplateColumns = 'minmax(0, 1fr)';
      }
    }
    curr = curr.parentElement;
    steps += 1;
  }
}

function organizeGoliathLayout(imageSrc = GOLIATH_MAP_SRC) {
  const bestEl = document.getElementById('kpi-best-time');
  const worstEl = document.getElementById('kpi-worst-time');
  const totalEl = document.getElementById('kpi-total-cars');

  const bestCard = getCardElement(bestEl);
  const worstCard = getCardElement(worstEl);
  const totalCard = getCardElement(totalEl);

  const filterBar = findFilterBarContainer();
  const tbody = document.getElementById('leaderboard-body');
  const table = tbody ? tbody.closest('table') : null;
  const tableArea = table ? (table.closest('.table-scroll-wrapper') || table) : null;

  let mapCard = document.getElementById('goliath-map-card');
  if (!mapCard) {
    mapCard = document.createElement('section');
    mapCard.id = 'goliath-map-card';
    mapCard.className = 'circuit-map-card';
    mapCard.innerHTML = `
      <img src="${escapeHtml(imageSrc)}" alt="Mapa del circuito The Goliath - 85.4 km" loading="lazy" />
      <div class="circuit-map-info">
        <h3>Circuito Oficial: The Goliath (85.4 km)</h3>
        <p>
          Vuelta completa al perímetro del mapa. Tramos de máxima velocidad punta combinados con zonas técnicas donde la estabilidad y la gestión de rebobinados (máx. 3) marcan la diferencia.
        </p>
      </div>
    `;
  }

  const anchorCard = bestCard || worstCard || totalCard;
  if (anchorCard && anchorCard.parentElement) {
    const oldGridWrapper = anchorCard.parentElement;
    const sectionParent = oldGridWrapper.parentElement || oldGridWrapper;

    let topGrid = document.getElementById('goliath-top-grid');
    if (!topGrid) {
      topGrid = document.createElement('div');
      topGrid.id = 'goliath-top-grid';
      topGrid.className = 'goliath-top-grid hide-in-obs';
      sectionParent.insertBefore(topGrid, oldGridWrapper);
    }

    let kpisGrid = document.getElementById('goliath-kpis-grid');
    if (!kpisGrid) {
      kpisGrid = document.createElement('div');
      kpisGrid.id = 'goliath-kpis-grid';
      kpisGrid.className = 'goliath-kpis-grid';
    }

    if (bestCard) kpisGrid.appendChild(bestCard);
    if (worstCard) kpisGrid.appendChild(worstCard);
    if (totalCard) kpisGrid.appendChild(totalCard);

    topGrid.appendChild(mapCard);
    topGrid.appendChild(kpisGrid);

    expandParentWidthIfNeeded(topGrid);

    if (oldGridWrapper !== sectionParent && oldGridWrapper.children.length === 0) {
      oldGridWrapper.remove();
    }

    if (filterBar) {
      filterBar.classList.add('goliath-filter-bar');
      if (tableArea && tableArea.parentElement) {
        tableArea.parentElement.insertBefore(filterBar, tableArea);
      } else if (topGrid.nextSibling) {
        topGrid.parentNode.insertBefore(filterBar, topGrid.nextSibling);
      }
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  injectRuntimeStyles();
  initTableScrollWrapper();
  organizeGoliathLayout();

  const params = new URLSearchParams(window.location.search);
  if (params.get('admin') === ADMIN_SECRET_KEY) {
    openAdminModal();
  }
  renderTable();
});
