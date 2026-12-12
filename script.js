const ADMIN_PASS = "soundadmin";
const MAX_PALETTE_COLORS = 5;

const PANTONE_SWATCHES = [
    "#111317", "#374151", "#6b7280", "#9ca3af", "#d1d5db", "#f3f4f6", "#ffffff", "#fef3c7",
    "#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309", "#92400e", "#78350f",
    "#e8dcc8", "#d6c3a5", "#c5a882", "#b08d63", "#9b764b", "#825d38", "#694829", "#4f341c",
    "#fecaca", "#fca5a5", "#f87171", "#ef4444", "#dc2626", "#b91c1c", "#991b1b", "#7f1d1d",
    "#fbcfe8", "#f9a8d4", "#f472b6", "#ec4899", "#db2777", "#be185d", "#9d174d", "#831843",
    "#ddd6fe", "#c4b5fd", "#a78bfa", "#8b5cf6", "#7c3aed", "#6d28d9", "#5b21b6", "#4c1d95",
    "#bfdbfe", "#93c5fd", "#60a5fa", "#3b82f6", "#2563eb", "#1d4ed8", "#1e40af", "#1e3a8a",
    "#bae6fd", "#7dd3fc", "#38bdf8", "#0ea5e9", "#0284c7", "#0369a1", "#6ea8d6", "#4b83b4",
    "#a7f3d0", "#6ee7b7", "#34d399", "#10b981", "#059669", "#047857", "#065f46", "#064e3b",
    "#d9f99d", "#bef264", "#a3e635", "#84cc16", "#65a30d", "#4d7c0f", "#3f6212", "#365314"
];

const DEFAULT_PALETTE_DATES = [
    { id: "pal-1", label: "JUEVES 03", badgeColor: "#f43f5e", colors: ["#111317", "#9ca3af", "#d6c3a5", "#f3f4f6", "#6ea8d6"] },
    { id: "pal-2", label: "SÁBADO 05", badgeColor: "#0ea5e9", colors: ["#111317", "#9ca3af", "#d6c3a5", "#f3f4f6", "#78350f"] },
    { id: "pal-3", label: "DOMINGO 06", badgeColor: "#f43f5e", colors: ["#111317", "#9ca3af", "#d6c3a5", "#f3f4f6", "#6ea8d6"] },
    { id: "pal-4", label: "JUEVES 10", badgeColor: "#0ea5e9", colors: ["#111317", "#9ca3af", "#d6c3a5", "#f3f4f6", "#9b764b"] },
    { id: "pal-5", label: "DOMINGO 13", badgeColor: "#3b82f6", colors: ["#111317", "#9ca3af", "#d6c3a5", "#f3f4f6", "#6ea8d6"] }
];

const initialData = {
    monthTitle: "Diciembre 2026",
    cdmTitle: "AGRADECIDO ESTOY",
    cdmArtist: "Elevation Worship",
    cdmYoutubeUrl: "https://www.youtube.com/watch?v=4BrUReM5O4w",
    multitracksUrl: "https://mega.nz/folder/ciBHBRGj#yyDBJZrfs2wm69KkGdz0HQ",
    letrasUrl: "https://drive.google.com/drive/folders/1QyQOEzWmVDxZlGJpVvHvF6n-b1CYjxYx?usp=sharing",
    colorPalette: {
        dressNote: "Si tienes una prenda de color similar, puedes usarla. Recuerda mantener un estilo adecuado para el servicio.",
        dates: JSON.parse(JSON.stringify(DEFAULT_PALETTE_DATES))
    },
    plans: [
        {
            id: "plan-1",
            title: "MARTES 1",
            subtitle: "ADN",
            soundTechs: ["Luis"],
            assistants: [],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-2",
            title: "JUEVES 3",
            subtitle: "NOCHES DEL ESPÍRITU SANTO",
            soundTechs: ["Jhonny"],
            assistants: ["Luis"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-3",
            title: "FIN 5 Y 6",
            subtitle: "CELEBRACIONES DE FE",
            soundTechs: ["Jazmin"],
            assistants: ["Christopher", "Chuta"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-4",
            title: "JUEVES 10",
            subtitle: "NOCHES DEL ESPÍRITU SANTO",
            soundTechs: ["Jhonny"],
            assistants: ["Edgar"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-5",
            title: "FIN 12 Y 13",
            subtitle: "CELEBRACIONES DE FE",
            soundTechs: ["David"],
            assistants: ["Luis"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-6",
            title: "JUEVES 17 (CYG)",
            subtitle: "NOCHES DEL ESPÍRITU SANTO",
            soundTechs: ["Luis"],
            assistants: ["Christopher", "David", "Jostin"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-7",
            title: "FIN 19 Y 20",
            subtitle: "CELEBRACIONES DE FE",
            soundTechs: ["Luis"],
            assistants: ["David"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-8",
            title: "JUEVES 24",
            subtitle: "NOCHES DEL ESPÍRITU SANTO",
            soundTechs: ["Christopher"],
            assistants: [],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-9",
            title: "FIN 26 Y 27",
            subtitle: "CELEBRACIONES DE FE",
            soundTechs: ["Jostin"],
            assistants: ["Luis"],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        },
        {
            id: "plan-10",
            title: "JUEVES 31",
            subtitle: "NOCHES DEL ESPÍRITU SANTO",
            soundTechs: ["Luis"],
            assistants: [],
            band: [],
            talkback: "",
            multitracks: "",
            chartsUrl: "",
            ofrendas: ""
        }
    ]
};

window.initialData = initialData;
window.currentWorshipData = JSON.parse(JSON.stringify(initialData));
let currentFilterMember = "";
let tempEditingPlans = [];
let tempEditingPaletteDates = [];
let activeSwatchTarget = null;
let pendingSwatchColor = "#6ea8d6";
let ytPlayer = null;

const INSTRUMENT_OPTIONS = [
    { name: "Drums", icon: "🥁" },
    { name: "Piano", icon: "🎹" },
    { name: "Bass", icon: "🎸" },
    { name: "Electric Guitar", icon: "🎸" },
    { name: "Acoustic Guitar", icon: "🎸" },
    { name: "Violín", icon: "🎻" },
    { name: "Saxophone / Horns", icon: "🎷" },
    { name: "Percussion", icon: "🪘" },
    { name: "Synth / Keyboards", icon: "🎹" }
];

function isValidHex(hex) {
    return /^#[0-9A-Fa-f]{6}$/.test(String(hex || '').trim());
}

function sanitizeHex(hex, fallback = "#6ea8d6") {
    const trimmed = String(hex || '').trim();
    return isValidHex(trimmed) ? trimmed : fallback;
}

function sanitizeExternalUrl(url) {
    const raw = String(url || '').trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    return "https://" + raw;
}

function getNormalizedPalette(dataObj) {
    const src = dataObj?.colorPalette || initialData.colorPalette;
    const datesRaw = Array.isArray(src.dates) ? src.dates : DEFAULT_PALETTE_DATES;
    return {
        dressNote: src.dressNote || initialData.colorPalette.dressNote,
        dates: datesRaw.map((d, idx) => ({
            id: d?.id || `pal-${idx + 1}`,
            label: d?.label || `FECHA ${idx + 1}`,
            badgeColor: sanitizeHex(d?.badgeColor, idx % 2 === 0 ? "#f43f5e" : "#0ea5e9"),
            colors: (Array.isArray(d?.colors) ? d.colors : [])
                .slice(0, MAX_PALETTE_COLORS)
                .map(c => sanitizeHex(c, "#9ca3af"))
        }))
    };
}

function saveWorshipData(data) {
    window.currentWorshipData = data;
    if (window.fbDb && window.fbRef && window.fbSet) {
        const dataRef = window.fbRef(window.fbDb, 'mana_soundtech_plan_v2');
        window.fbSet(dataRef, data).catch((error) => {
            console.error("Error al guardar en Firebase:", error);
        });
    }
}

function extractYouTubeId(url) {
    if (!url) return "4BrUReM5O4w";
    let videoId = "";
    if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1]?.split("?")[0];
    } else if (url.includes("watch?v=")) {
        videoId = url.split("watch?v=")[1]?.split("&")[0];
    } else if (url.includes("embed/")) {
        videoId = url.split("embed/")[1]?.split("?")[0];
    }
    return videoId || "4BrUReM5O4w";
}

function normalizeStr(str) {
    if (!str) return "";
    return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function isMemberInText(text, member) {
    if (!text || !member) return false;
    return normalizeStr(text).includes(normalizeStr(member));
}

function getAllUniqueMembers() {
    const membersSet = new Set();
    const plans = Array.isArray(window.currentWorshipData?.plans) ? window.currentWorshipData.plans : [];
    plans.forEach(plan => {
        [...(plan.soundTechs || []), ...(plan.assistants || [])].forEach(t => {
            if (t) String(t).split(/ y | & |,/i).forEach(n => n.trim() && membersSet.add(n.trim()));
        });
        (plan.band || []).forEach(b => {
            if (b?.musician) {
                b.musician.split(/ y | & |,|EG1|EG2|\(Sáb\)|\(Dom\)/i).forEach(n => {
                    let clean = n.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, "").trim();
                    if (clean.length >= 2) membersSet.add(clean);
                });
            }
        });
    });
    return Array.from(membersSet).sort();
}

window.toggleCustomDropdown = function() {
    const list = document.getElementById('customDropdownList');
    const chevron = document.getElementById('dropdownChevron');
    if (list) {
        list.classList.toggle('hidden');
        // mientras la lista está abierta, la ventana flotante se oculta para no taparla
        document.body.classList.toggle('dd-open', !list.classList.contains('hidden'));
        if (chevron) {
            chevron.classList.toggle('rotate-180');
        }
    }
}

window.addEventListener('click', function(e) {
    const dropdownBtn = document.getElementById('customDropdownBtn');
    const dropdownList = document.getElementById('customDropdownList');
    if (dropdownBtn && dropdownList && !dropdownBtn.contains(e.target) && !dropdownList.contains(e.target)) {
        dropdownList.classList.add('hidden');
        document.body.classList.remove('dd-open');
        const chevron = document.getElementById('dropdownChevron');
        if (chevron) chevron.classList.remove('rotate-180');
    }
});

window.populateMemberDropdown = function() {
    const listContainer = document.getElementById('customDropdownList');
    if (!listContainer) return;
    const members = getAllUniqueMembers();

    let html = `<div data-member="" class="px-3.5 py-2.5 rounded-xl cursor-pointer text-gray-300 text-sm font-medium dd-item flex items-center gap-2">🔍 Ver Mi Agenda...</div>`;

    members.forEach(m => {
        const isSelected = currentFilterMember === m;
        html += `<div data-member="${escapeHtml(m)}" class="px-3.5 py-2.5 rounded-xl cursor-pointer text-sm font-medium dd-item flex items-center justify-between ${isSelected ? 'bg-coralGlow/25 text-white font-bold' : 'text-gray-200'}">
            <span style="pointer-events:none">${escapeHtml(m)}</span>
            ${isSelected ? '<i class="fa-solid fa-check text-coralLight text-xs"></i>' : ''}
        </div>`;
    });

    listContainer.innerHTML = html;

    const labelEl = document.getElementById('customDropdownLabel');
    if (labelEl) {
        labelEl.textContent = currentFilterMember ? `👤 ${currentFilterMember}` : "🔍 Ver Mi Agenda...";
    }
    const totalMembersEl = document.getElementById('totalMembersCount');
    if (totalMembersEl) totalMembersEl.textContent = String(members.length).padStart(2, '0');
}

window.selectMember = function(memberName) {
    currentFilterMember = memberName;
    filterShownAt = Date.now();
    const labelEl = document.getElementById('customDropdownLabel');
    if (labelEl) {
        labelEl.textContent = currentFilterMember ? `👤 ${currentFilterMember}` : "🔍 Ver Mi Agenda...";
    }

    const list = document.getElementById('customDropdownList');
    if (list) list.classList.add('hidden');
    document.body.classList.remove('dd-open');
    const chevron = document.getElementById('dropdownChevron');
    if (chevron) chevron.classList.remove('rotate-180');

    const clearBtn = document.getElementById('clearBtn');
    if (currentFilterMember) clearBtn.classList.remove('hidden');
    else clearBtn.classList.add('hidden');

    window.populateMemberDropdown();
    window.renderMainView();
}

window.clearFilter = function() {
    window.selectMember("");
}

/* ================= VENTANA FLOTANTE PALETA DE COLORES ================= */
function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

// Onda de puntos tipo ecualizador (dot-matrix), estable para cada servicio
function buildDotWave(seedText) {
    let seed = 0;
    for (const ch of String(seedText || 'x')) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const cols = 44, rows = 16, gapX = 6, gapY = 4.8, r = 1.25;   // 16 filas: más espacio para que la animación suba
    const hotFrom = cols - 10;
    const width = cols * gapX, height = rows * gapY;
    let dots = '';
    const levels = [];
    let prev = rows * 0.35;
    for (let c = 0; c < cols; c++) {
        const x = c * gapX + gapX / 2;
        const raw = rows * (11 / 16) * 0.9 * 0.85 * (0.2 + 0.45 * rand());   // versión estática: misma escala de antes, 15% más baja
        const level = Math.max(1, Math.round(prev * 0.45 + raw * 0.55));   // vecinos parecidos
        prev = level;
        levels.push(level);
        for (let k = 0; k < rows; k++) {
            const y = height - (k * gapY + gapY / 2);
            dots += `<circle data-c="${c}" data-k="${k}" cx="${x}" cy="${y.toFixed(1)}" r="${r}"/>`;
        }
    }
    let halos = '';
    for (let c = 0; c < cols; c++) {
        const x = c * gapX + gapX / 2;
        halos += `<ellipse class="st-halo" data-hc="${c}" cx="${x}" cy="${height}" rx="6" ry="5" fill="url(#${c >= hotFrom ? 'gH' : 'gW'})" opacity="0"/>`;
    }
    const defs = `<defs><radialGradient id="gW"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".45" stop-color="#E9E4DE" stop-opacity=".18"/><stop offset="1" stop-color="#E9E4DE" stop-opacity="0"/></radialGradient><radialGradient id="gH"><stop offset="0" stop-color="#FF8A5C" stop-opacity="1"/><stop offset=".4" stop-color="#FF4B1F" stop-opacity=".5"/><stop offset="1" stop-color="#FF4B1F" stop-opacity="0"/></radialGradient></defs>`;
    const svg = `<svg class="st-wave" data-levels="${levels.join(',')}" data-rows="${rows}" data-hot="${hotFrom}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${defs}${halos}${dots}</svg>`;
    return svg;
}

// Pinta la onda con un nivel por columna
function paintDotWave(svg, levels) {
    const rows = Number(svg.dataset.rows);
    const hotFrom = Number(svg.dataset.hot);
    // cache de puntos por columna: solo se repinta lo que cambió (más fluido en celular)
    if (!svg._dots) {
        svg._dots = [];
        svg.querySelectorAll('circle').forEach(dot => {
            const c = Number(dot.dataset.c), k = Number(dot.dataset.k);
            (svg._dots[c] = svg._dots[c] || [])[k] = dot;
        });
        svg._painted = [];
        svg._halos = [];
        svg.querySelectorAll('.st-halo').forEach(h => { svg._halos[Number(h.dataset.hc)] = h; });
        svg._cy = (k) => 0;
    }
    for (let c = 0; c < svg._dots.length; c++) {
        const lv = levels[c];
        if (svg._painted[c] === lv) continue;
        const col = svg._dots[c];
        for (let k = 0; k < col.length; k++) {
            const dot = col[k]; if (!dot) continue;
            const on = k < lv;
            const peak = on && k === lv - 1 && lv >= (svg._peakLv ? svg._peakLv[c] : rows - 3);   // el brillo solo aparece en el pico
            const hot = c >= hotFrom;
            dot.setAttribute('fill', on ? (peak ? (hot ? '#FFB08F' : '#FFFFFF') : (hot ? '#FF4B1F' : '#E9E4DE')) : 'rgba(255,255,255,0.07)');
            dot.setAttribute('opacity', on ? (peak ? '1' : (0.5 + 0.5 * (k / rows)).toFixed(2)) : '1');
            dot.setAttribute('r', peak ? (hot ? '2.1' : '1.9') : '1.25');
            if (peak) {
                const h = svg._halos && svg._halos[c];
                if (h) { h.setAttribute('cy', dot.getAttribute('cy')); h.setAttribute('rx', hot ? '8' : '7'); h.setAttribute('ry', hot ? '7' : '6'); }
            }
        }
        const hh = svg._halos && svg._halos[c];
        if (hh) hh.setAttribute('opacity', lv >= (svg._peakLv ? svg._peakLv[c] : rows - 3) ? (c >= hotFrom ? '0.65' : '1') : '0');
        if (lv < 1 && svg._halos && svg._halos[c]) svg._halos[c].setAttribute('opacity', '0');
        svg._painted[c] = lv;
    }
}

// Al pasar el mouse, la onda se mueve como un ecualizador real:
// - las columnas se agrupan en bandas de 2 (barras más anchas, sin efecto "peine")
// - cada banda sigue una señal continua (osciladores suaves), no saltos al azar
// - bombo y caja crean el pulso del ritmo, y las barras suben rápido y caen con suavidad
function attachWaveAnimation(card) {
    const svg = card.querySelector('.st-wave');
    if (!svg) return;
    const base = svg.dataset.levels.split(',').map(Number);
    const rows = Number(svg.dataset.rows);
    const cols = base.length;
    const BAND = 2;
    const bands = Math.ceil(cols / BAND);

    const osc = Array.from({ length: bands }, () => ({
        f1: 0.5 + Math.random() * 0.9,  p1: Math.random() * 6.28,
        f2: 1.3 + Math.random() * 1.6,  p2: Math.random() * 6.28,
        f3: 2.8 + Math.random() * 2.2,  p3: Math.random() * 6.28
    }));

    const BPM = 124, beat = 60 / BPM;
    // Ritmo + osciladores de cada banda en un instante dado
    const computeRaw = (clk) => {
        const phase = (clk % beat) / beat;
        const kick = Math.exp(-phase * 5.5);
        const bar = Math.floor(clk / beat) % 2;
        const snare = bar === 1 ? Math.exp(-phase * 7) : 0;
        return osc.map((o, b) => {
            const x = b / (bands - 1);
            const tilt = 0.95 - x * 0.25;
            const music = 0.42
                + 0.26 * Math.sin(clk * o.f1 * 6.28 + o.p1)
                + 0.12 * Math.sin(clk * o.f2 * 6.28 + o.p2)
                + 0.07 * Math.sin(clk * o.f3 * 6.28 + o.p3);
            const bassW = Math.max(0, 1 - x * 2.2);
            const midW = Math.exp(-Math.pow((x - 0.55) / 0.25, 2));
            return tilt * music + kick * 0.32 * bassW + snare * 0.22 * midW;
        });
    };
    const targetsAt = (raw) => raw.map((v, b) => {
        const l = raw[b - 1] ?? v, r = raw[b + 1] ?? v;
        return rows * Math.max(0.06, Math.min(0.97, 1.2 * (v * 0.72 + (l + r) * 0.14)));
    });
    // Pico real de CADA banda: se simula el movimiento y se toma lo más alto que de verdad alcanza.
    // El brillo aparece cuando la barra llega cerca de ese pico (así también las del centro).
    // Se simula la barra ya suavizada (como se ve en pantalla) y se toma su nivel más alto frecuente (percentil 98).
    const sim = Array.from({ length: bands }, () => []);
    {
        let sh = new Array(bands).fill(rows * 0.4);
        const dtS = 1 / 30;
        for (let t = 0; t < 300; t += dtS) {
            const tg = targetsAt(computeRaw(t));
            for (let b = 0; b < bands; b++) {
                const k = tg[b] > sh[b] ? 16 : 6;
                sh[b] += (tg[b] - sh[b]) * (1 - Math.exp(-k * dtS));
                if (t > 2) sim[b].push(Math.round(sh[b]));
            }
        }
    }
    const bandPeak = sim.map(arr => { arr.sort((a, b) => a - b); return arr[Math.floor(arr.length * 0.98)]; });
    svg._peakLv = [];
    for (let c = 0; c < cols; c++) svg._peakLv[c] = Math.max(4, bandPeak[Math.floor(c / BAND)]);

    let raf = null, last = 0, clock = 0;
    let shown = new Array(bands).fill(0);

    const frame = (now) => {
        if (!last) last = now;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        clock += dt;

        const raw = computeRaw(clock);

        for (let b = 0; b < bands; b++) {
            const l = raw[b - 1] ?? raw[b], r = raw[b + 1] ?? raw[b];
            const target = rows * Math.max(0.06, Math.min(0.97, 1.2 * (raw[b] * 0.72 + (l + r) * 0.14)));   // 20% más alto
            const k = target > shown[b] ? 16 : 6;                // ataque rápido, caída suave
            shown[b] += (target - shown[b]) * (1 - Math.exp(-k * dt));
        }

        const levels = [];
        for (let c = 0; c < cols; c++) levels.push(Math.round(shown[Math.floor(c / BAND)]));
        paintDotWave(svg, levels);
        raf = requestAnimationFrame(frame);
    };

    const startWave = (force) => {
        if (raf) return;
        if (force !== true && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        last = 0; clock = Math.random() * 4;
        // arranca desde la forma estática para que no haya salto inicial
        shown = Array.from({ length: bands }, (_, b) => base[b * BAND] || 1);
        raf = requestAnimationFrame(frame);
    };
    const stopWave = () => {
        if (!raf) return;
        cancelAnimationFrame(raf);
        raf = null;
        paintDotWave(svg, base);
    };
    card._waveStart = startWave;
    card._waveRunning = () => !!raf;
    card._waveStop = stopWave;

    // Hover solo con mouse real: los toques del dedo nunca disparan ni detienen el hover
    card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') startWave(); });
    card.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && card !== activeWaveCard) stopWave(); });
}

// En celulares (sin hover): la tarjeta que se toca anima su ecualizador.
// Un toque en otra tarjeta cambia la animación; tocar fuera o sacarla de pantalla la detiene.
const IS_TOUCH = window.matchMedia('(hover: none)').matches;
let activeWaveCard = null;
function setActiveWave(card) {
    if (activeWaveCard && activeWaveCard !== card && activeWaveCard._waveStop) activeWaveCard._waveStop();
    activeWaveCard = card;
    if (card && card._waveStart) card._waveStart(true);
}
// vigilante: si la tarjeta elegida con el dedo dejó de animarse por cualquier motivo, se reanuda
setInterval(() => {
    if (activeWaveCard && activeWaveCard.isConnected && activeWaveCard._waveRunning && !activeWaveCard._waveRunning()) {
        activeWaveCard._waveStart(true);
    }
}, 500);
// En cuanto el dedo toca una tarjeta, se anima su ecualizador (y se detiene el de las demás).
// Tocar fuera de las tarjetas lo detiene.
function onFingerDown(e) {
    let t = e.target;
    if (t && t.nodeType === 3) t = t.parentElement;   // si toca texto
    const card = t && t.closest ? t.closest('#plansGrid .st-card') : null;
    if (card && card !== activeWaveCard) setActiveWave(card);   // sigue animando hasta que se toque otra tarjeta
}
document.addEventListener('touchstart', onFingerDown, { passive: true, capture: true });
document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' || e.pointerType === 'pen') onFingerDown(e); }, { passive: true, capture: true });

// detener cuando la tarjeta activa sale de la pantalla (ahorra batería)
const waveObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
    entries.forEach(en => {
        // (se mantiene animando hasta que se toque otra tarjeta)
    });
}, { threshold: 0 }) : null;
function scheduleCenterWave() {
    activeWaveCard = null;   // al re-renderizar, las tarjetas son nuevas
    if (waveObserver) {
        waveObserver.disconnect();
        document.querySelectorAll('#plansGrid .st-card').forEach(c => waveObserver.observe(c));
    }
}

window.renderMainView = function() {
    if (!window.dataReady) {
        document.documentElement.classList.add('is-loading');
        return;
    }
    document.documentElement.classList.remove('is-loading');
    const data = window.currentWorshipData || initialData;
    document.getElementById('monthSubHeader').textContent = `Planificador de Servicios • ${data.monthTitle || initialData.monthTitle}`;
    const container = document.getElementById('plansGrid');
    if (!container) return;
    container.innerHTML = '';

    const plansList = Array.isArray(data.plans) ? data.plans : [];
    let matchedCardsCount = 0;
    let totalRolesForFilter = 0;
    let memberAssignments = [];

    plansList.forEach((plan, pIdx) => {
        const soundTechs = Array.isArray(plan.soundTechs) ? plan.soundTechs.filter(Boolean) : [];
        const assistants = Array.isArray(plan.assistants) ? plan.assistants.filter(Boolean) : [];
        const band = Array.isArray(plan.band) ? plan.band : [];

        const isFiltering = currentFilterMember !== "";
        let hasMemberInPlan = false;
        let planRolesDesc = [];

        if (isFiltering) {
            soundTechs.forEach(t => {
                if (isMemberInText(t, currentFilterMember)) {
                    hasMemberInPlan = true;
                    planRolesDesc.push("Sound Technician");
                }
            });
            assistants.forEach(a => {
                if (isMemberInText(a, currentFilterMember)) {
                    hasMemberInPlan = true;
                    planRolesDesc.push("Asistente");
                }
            });

            band.forEach(b => {
                if (isMemberInText(b?.musician, currentFilterMember)) {
                    hasMemberInPlan = true;
                    planRolesDesc.push(b.instrument);
                }
            });

            if (hasMemberInPlan) {
                matchedCardsCount++;
                memberAssignments.push(`${plan.title} (${planRolesDesc.join(', ')})`);
            }
        }

        const isWeekend = normalizeStr(plan.subtitle).includes("celebraciones") || normalizeStr(plan.title).startsWith("fin");

        const card = document.createElement('div');
        card.className = `glass-card st-card ${
            isFiltering ? (hasMemberInPlan ? 'highlight-card' : 'dim-card') : ''
        }`;

        const nameHtml = (name) => {
            const isMatched = isFiltering && isMemberInText(name, currentFilterMember);
            if (isMatched) totalRolesForFilter++;
            return `<span class="${isMatched ? 'highlight-person' : ''}">${escapeHtml(name)}</span>`;
        };
        const namesLine = (list) => list.length
            ? list.map(nameHtml).join('')
            : '';

        let bandRowsHtml = band.map(b => {
            if (!b?.musician) return '';
            const isMatched = isFiltering && isMemberInText(b.musician, currentFilterMember);
            if (isMatched) totalRolesForFilter++;
            return `
                <div class="fcheck fband">
                    <i class="fa-solid fa-circle"></i>
                    <span class="fband-inst">${escapeHtml(b.instrument)}</span>
                    <span class="fband-name ${isMatched ? 'highlight-person' : ''}">${escapeHtml(b.musician)}</span>
                </div>
            `;
        }).join('');

        const num = String(pIdx + 1).padStart(2, '0');
        const isReady = soundTechs.length > 0;

        card.innerHTML = `
            <div class="st-head">
                <span class="st-num">${num}</span>
                <span class="st-sub">${escapeHtml(plan.subtitle || 'Servicio')}</span>
                <span class="st-tag ${isWeekend ? 'is-weekend' : 'is-weekday'}">${isWeekend ? 'Fin de semana' : 'Entre semana'}</span>
            </div>

            <div class="st-title">${escapeHtml(plan.title || '')}</div>

            ${buildDotWave(plan.title + plan.subtitle)}

            <div class="st-grid">
                <div>
                    <div class="st-lbl"><i class="fa-solid fa-sliders"></i> Sonidista</div>
                    <div class="st-val ${soundTechs.length ? '' : 'is-empty'}">${namesLine(soundTechs) || '—'}</div>
                </div>
                <div>
                    <div class="st-lbl"><i class="fa-solid fa-headphones"></i> ${assistants.length > 1 ? 'Asistentes' : 'Asistente'}</div>
                    <div class="st-val ${assistants.length ? '' : 'is-empty'}">${namesLine(assistants) || '—'}</div>
                </div>
            </div>

            ${bandRowsHtml ? `
                <div class="fpanel">
                    <div class="fpanel-head"><span class="fpanel-lbl">Banda</span><span class="fpanel-live"><b></b>${band.filter(x => x?.musician).length}</span></div>
                    <div class="space-y-2">${bandRowsHtml}</div>
                </div>
            ` : ''}

            <div class="st-foot">
                <span class="st-pill ${isReady ? '' : 'is-pending'}">${isReady ? 'Asignado' : 'Pendiente'} <b></b></span>
                <span class="st-count">${String(soundTechs.length + assistants.length).padStart(2, '0')}</span>
            </div>
        `;

        container.appendChild(card);
        const waveSvg = card.querySelector('.st-wave');
        if (waveSvg) paintDotWave(waveSvg, waveSvg.dataset.levels.split(',').map(Number));
        attachWaveAnimation(card);
    });

    scheduleCenterWave();
    document.getElementById('totalServicesCount').textContent = String(plansList.length).padStart(2, '0');

    const filterBanner = document.getElementById('filterBanner');
    if (currentFilterMember !== "") {
        filterBanner.classList.remove('hidden');
        document.getElementById('filterMemberName').textContent = currentFilterMember;

        let scheduleText = "";
        if (memberAssignments.length > 0) {
            scheduleText = `🗓️ <strong>${currentFilterMember}</strong> está asignado(a): ${memberAssignments.join(', ')}.`;
        } else {
            scheduleText = `🗓️ ${currentFilterMember} no tiene asignaciones registradas este mes.`;
        }

        document.getElementById('filterDetailedSchedule').innerHTML = scheduleText;
        document.getElementById('filterStats').textContent = `Participa en ${matchedCardsCount} de ${plansList.length} servicios con ${totalRolesForFilter} asignación(es) total(es).`;
    } else {
        filterBanner.classList.add('hidden');
    }
    positionFilterBanner();
}

// Ventana flotante del filtro: fija debajo del header, se mantiene al hacer scroll
function positionFilterBanner() {
    const banner = document.getElementById('filterBanner');
    const main = document.querySelector('body > main');
    if (!banner) return;
    if (banner.classList.contains('hidden')) {
        if (main) main.style.paddingTop = '';
        return;
    }
    const header = document.querySelector('body > header');
    const top = header ? Math.max(0, header.getBoundingClientRect().height) + 12 : 12;
    banner.style.top = top + 'px';
    // deja espacio arriba para que al inicio no tape el resumen
    if (main) main.style.paddingTop = (banner.offsetHeight + 12) + 'px';
}
window.addEventListener('resize', positionFilterBanner);

// Cerrar la ventana flotante al hacer clic en cualquier otro lado.
// Se usa pointerdown (antes del clic) para que nunca choque con la selección de la agenda.
let filterShownAt = 0;
document.addEventListener('pointerdown', function(e) {
    if (!currentFilterMember) return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (e.pointerType !== 'mouse' && t.closest('#plansGrid .st-card')) return;   // tocar tarjeta con el dedo = animar
    if (t.closest('#filterBanner, #customDropdownBtn, #customDropdownList, #clearBtn')) return;
    window.clearFilter();
}, true);


window.openAuthModal = function() {
    document.getElementById('adminPasswordInput').value = '';
    document.getElementById('authModal').classList.remove('hidden');
    setTimeout(() => {
        document.getElementById('adminPasswordInput').focus();
    }, 50);
}

window.closeAuthModal = function() {
    document.getElementById('authModal').classList.add('hidden');
}

window.submitAuth = function() {
    const pass = document.getElementById('adminPasswordInput').value;
    if (pass === ADMIN_PASS) {
        window.closeAuthModal();
        window.openAdminModal();
    } else {
        alert('Clave incorrecta');
    }
}

window.openAdminModal = function() {
    tempEditingPlans = JSON.parse(JSON.stringify(window.currentWorshipData?.plans || []));

    document.getElementById('monthInput').value = window.currentWorshipData.monthTitle || initialData.monthTitle;
    renderWeeksBuilder();
    document.getElementById('adminModal').classList.remove('hidden');
}

window.closeAdminModal = function() {
    document.getElementById('adminModal').classList.add('hidden');
}

window.addNewWeekForm = function() {
    const newId = `plan-${Date.now()}`;
    tempEditingPlans.push({
        id: newId,
        title: `JUEVES ${tempEditingPlans.length + 1}`,
        subtitle: "NOCHES DEL ESPÍRITU SANTO",
        soundTechs: [""],
        assistants: [],
        band: [
            { instrument: "Drums", icon: "🥁", musician: "" },
            { instrument: "Piano", icon: "🎹", musician: "" },
            { instrument: "Bass", icon: "🎸", musician: "" }
        ],
        talkback: "",
        multitracks: "",
        chartsUrl: "",
        ofrendas: ""
    });
    renderWeeksBuilder();
}

window.removeWeekForm = function(index) {
    if (confirm("¿Deseas eliminar este servicio?")) {
        tempEditingPlans.splice(index, 1);
        renderWeeksBuilder();
    }
}

function renderWeeksBuilder() {
    const container = document.getElementById('weeksBuilderContainer');
    container.innerHTML = '';

    tempEditingPlans.forEach((plan, wIdx) => {
        const soundTechs = Array.isArray(plan.soundTechs) ? plan.soundTechs : [];
        const assistants = Array.isArray(plan.assistants) ? plan.assistants : [];
        const band = Array.isArray(plan.band) ? plan.band : [];

        const weekCard = document.createElement('div');
        weekCard.className = "bg-[#0B0A09] border border-white/10 rounded-3xl p-6 space-y-4 relative shadow-xl";

        const personRow = (field, label, name, idx) => `
            <div class="flex items-center gap-3 mb-3">
                <span class="w-1/2 bg-[#141210] border border-white/10 text-xs sm:text-sm rounded-2xl p-3 text-gray-300">${label}</span>
                <input type="text" placeholder="Nombre" value="${name || ''}" onchange="updateSoundPerson(${wIdx}, '${field}', ${idx}, this.value)" class="w-1/2 bg-[#141210] border border-white/10 text-xs sm:text-sm rounded-2xl p-3 text-white focus:border-coralGlow focus:outline-none">
                <button onclick="removeSoundPerson(${wIdx}, '${field}', ${idx})" class="text-gray-500 hover:text-rose-400 p-2 cursor-pointer"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        const soundRows = soundTechs.map((t, i) => personRow('soundTechs', '🎚️ Sound Technician', t, i)).join('')
            + assistants.map((a, i) => personRow('assistants', '🎧 Asistente', a, i)).join('');

        const bandRows = band.map((b, bIdx) => {
            const optionsHtml = INSTRUMENT_OPTIONS.map(opt => `
                <option value="${opt.name}" ${opt.name === b?.instrument ? 'selected' : ''}>${opt.icon} ${opt.name}</option>
            `).join('');

            return `
                <div class="flex items-center gap-3 mb-3">
                    <select onchange="updateBandInstrument(${wIdx}, ${bIdx}, this.value)" class="w-1/2 bg-[#141210] border border-white/10 text-xs sm:text-sm rounded-2xl p-3 text-white focus:border-coralGlow focus:outline-none cursor-pointer">
                        ${optionsHtml}
                    </select>
                    <input type="text" placeholder="Nombre del Músico" value="${b?.musician || ''}" onchange="updateBandMusician(${wIdx}, ${bIdx}, this.value)" class="w-1/2 bg-[#141210] border border-white/10 text-xs sm:text-sm rounded-2xl p-3 text-white focus:border-coralGlow focus:outline-none">
                    <button onclick="removeBandRow(${wIdx}, ${bIdx})" class="text-gray-500 hover:text-rose-400 p-2 cursor-pointer"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            `;
        }).join('');

        weekCard.innerHTML = `
            <div class="flex items-center justify-between pb-4 border-b border-white/10">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mr-4">
                    <input type="text" value="${plan.title || ''}" onchange="tempEditingPlans[${wIdx}].title = this.value" placeholder="Fecha (Ej: JUEVES 3)" class="bg-[#141210] border border-white/10 text-sm font-bold text-white rounded-2xl p-3 focus:outline-none">
                    <input type="text" value="${plan.subtitle || ''}" onchange="tempEditingPlans[${wIdx}].subtitle = this.value" placeholder="Tipo de Servicio" class="bg-[#141210] border border-white/10 text-xs text-coralLight rounded-2xl p-3 focus:outline-none font-medium">
                </div>
                <button onclick="removeWeekForm(${wIdx})" class="text-rose-400 hover:text-rose-300 p-2.5 text-base transition cursor-pointer" title="Eliminar semana completa">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>

            <div>
                <div class="flex items-center justify-between mb-2">
                    <label class="text-xs font-bold text-coralLight uppercase tracking-wider">Sonido</label>
                    <div class="flex gap-4">
                        <button onclick="addSoundPerson(${wIdx}, 'soundTechs')" class="text-xs text-coralLight hover:text-white font-semibold cursor-pointer">+ Sonidista</button>
                        <button onclick="addSoundPerson(${wIdx}, 'assistants')" class="text-xs text-coralLight hover:text-white font-semibold cursor-pointer">+ Asistente</button>
                    </div>
                </div>
                ${soundRows || '<span class="text-xs text-gray-500 italic">Sin técnicos asignados</span>'}
            </div>


        `;

        container.appendChild(weekCard);
    });
}

window.addSoundPerson = function(wIdx, field) {
    if (!Array.isArray(tempEditingPlans[wIdx][field])) tempEditingPlans[wIdx][field] = [];
    tempEditingPlans[wIdx][field].push("");
    renderWeeksBuilder();
}

window.removeSoundPerson = function(wIdx, field, idx) {
    if (Array.isArray(tempEditingPlans[wIdx][field])) {
        tempEditingPlans[wIdx][field].splice(idx, 1);
        renderWeeksBuilder();
    }
}

window.updateSoundPerson = function(wIdx, field, idx, val) {
    if (Array.isArray(tempEditingPlans[wIdx][field])) {
        tempEditingPlans[wIdx][field][idx] = val;
    }
}

window.addBandRow = function(wIdx) {
    if (!Array.isArray(tempEditingPlans[wIdx].band)) tempEditingPlans[wIdx].band = [];
    tempEditingPlans[wIdx].band.push({ instrument: "Electric Guitar", icon: "🎸", musician: "" });
    renderWeeksBuilder();
}

window.removeBandRow = function(wIdx, bIdx) {
    if (Array.isArray(tempEditingPlans[wIdx].band)) {
        tempEditingPlans[wIdx].band.splice(bIdx, 1);
        renderWeeksBuilder();
    }
}

window.updateBandInstrument = function(wIdx, bIdx, val) {
    if (Array.isArray(tempEditingPlans[wIdx].band) && tempEditingPlans[wIdx].band[bIdx]) {
        const match = INSTRUMENT_OPTIONS.find(o => o.name === val);
        tempEditingPlans[wIdx].band[bIdx].instrument = val;
        tempEditingPlans[wIdx].band[bIdx].icon = match ? match.icon : "🎵";
    }
}

window.updateBandMusician = function(wIdx, bIdx, val) {
    if (Array.isArray(tempEditingPlans[wIdx].band) && tempEditingPlans[wIdx].band[bIdx]) {
        tempEditingPlans[wIdx].band[bIdx].musician = val;
    }
}

window.saveAllAdminPlans = function() {
    const cleanedPlans = tempEditingPlans.map(p => ({
        ...p,
        chartsUrl: String(p?.chartsUrl || '').trim()
    }));

    // Conserva los demás campos guardados (CDM, recursos, paleta) para no borrarlos de la base de datos
    const newMonthData = {
        ...(window.currentWorshipData || {}),
        monthTitle: document.getElementById('monthInput').value || "Diciembre 2026",
        plans: cleanedPlans
    };

    saveWorshipData(newMonthData);
    window.populateMemberDropdown();
    window.renderMainView();
    window.closeAdminModal();
}

window.resetDefaultPlans = function() {
    if (confirm("¿Deseas restablecer el plan a la versión inicial de Diciembre 2026?")) {
        saveWorshipData(JSON.parse(JSON.stringify(initialData)));
        window.populateMemberDropdown();
        window.renderMainView();
        window.closeAdminModal();
    }
}

window.exportJSONBackup = function() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(window.currentWorshipData, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `MANA_Sound_Team_Plan_${Date.now()}.json`);
    dlAnchorElem.click();
}

window.populateMemberDropdown();
window.renderMainView();
window.togglePasswordVisibility = function () {
    const inp = document.getElementById('adminPasswordInput');
    const icon = document.getElementById('pwEyeIcon');
    const btn = document.getElementById('pwEyeBtn');
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    icon.className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    btn.title = show ? 'Ocultar clave' : 'Mostrar clave';
    inp.focus();
};
function resetPasswordEye() {
    const inp = document.getElementById('adminPasswordInput');
    if (inp) inp.type = 'password';
    const icon = document.getElementById('pwEyeIcon');
    if (icon) icon.className = 'fa-solid fa-eye';
}
['openAuthModal', 'closeAuthModal'].forEach(function (n) {
    const orig = window[n];
    if (typeof orig === 'function') window[n] = function () { resetPasswordEye(); return orig.apply(this, arguments); };
});
setTimeout(function () {
    if (!window.dataReady) {
        window.markDataReady();
        window.populateMemberDropdown();
        window.renderMainView();
    }
}, 8000);


// Selección en la lista de la agenda: un solo evento delegado en la lista.
// Con mouse se elige al presionar (mousedown), así nunca se pierde el clic aunque algo se repinte.
// En pantallas táctiles se elige al soltar (click), para poder hacer scroll en la lista.
(function setupAgendaList() {
    const list = document.getElementById('customDropdownList');
    if (!list) return;
    const pick = (e) => {
        const item = e.target.closest && e.target.closest('[data-member]');
        if (!item || !list.contains(item)) return;
        e.preventDefault();
        e.stopPropagation();
        window.selectMember(item.getAttribute('data-member'));
    };
    let lastType = '';
    list.addEventListener('pointerdown', (e) => {
        lastType = e.pointerType;
        if (e.pointerType === 'mouse' && e.button === 0) pick(e);
    });
    list.addEventListener('click', (e) => {
        if (lastType === 'mouse') { e.stopPropagation(); return; }   // ya se eligió al presionar
        pick(e);
    });
})();
