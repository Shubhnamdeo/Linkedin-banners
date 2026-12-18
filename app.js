const canvas = document.getElementById('bannerCanvas');
const ctx = canvas.getContext('2d');
const W = 1584;
const H = 396;

const presets = {
  sde: {
    name: 'Shubh Namdeo',
    role: 'SOFTWARE ENGINEER',
    headline: 'Architecting Systems. Shipping AI.',
    subline: 'Building resilient backend APIs, Salesforce CRM workflows & production GenAI.',
    stack: 'Python, Node.js, Salesforce, AWS, MongoDB, GenAI',
    quote: 'Build with intent. Solve with empathy.',
    site: 'shubh15.is-a.dev',
    badge: '19+ Certs'
  },
  salesforce: {
    name: 'Shubh Namdeo',
    role: 'SALESFORCE & CLOUD DEVELOPER',
    headline: 'Automating Enterprise Workflows.',
    subline: 'Apex, Lightning Web Components, Agentforce AI Agents & scalable CRM integrations.',
    stack: 'Salesforce, Apex, LWC, Agentforce, Node.js, REST APIs',
    quote: 'Agentblazer Champion · Cloud-first engineering.',
    site: 'shubh15.is-a.dev',
    badge: 'Agentblazer'
  },
  ai: {
    name: 'Shubh Namdeo',
    role: 'GENERATIVE AI ENGINEER',
    headline: 'From Prompts to Production Agents.',
    subline: 'Designing multimodal RAG pipelines, Vertex AI agents & low-latency LLM backends.',
    stack: 'Gemini AI, Vertex AI, Python, RAG, ADK, FastAPI',
    quote: 'Turning intelligence into reliable products.',
    site: 'shubh15.is-a.dev',
    badge: '3× GCP AI'
  },
  designer: {
    name: 'Aarav Mehta',
    role: 'PRODUCT & UI/UX DESIGNER',
    headline: 'Interfaces That Feel Effortless.',
    subline: 'Design systems, interactive prototyping, and human-centered web experiences.',
    stack: 'Figma, Design Systems, Motion, Framer, React, CSS',
    quote: 'Clarity is the ultimate sophistication.',
    site: 'aarav.design',
    badge: '40+ Launches'
  }
};

const inputs = {
  name: document.getElementById('inpName'),
  role: document.getElementById('inpRole'),
  headline: document.getElementById('inpHeadline'),
  subline: document.getElementById('inpSubline'),
  stack: document.getElementById('inpStack'),
  quote: document.getElementById('inpQuote'),
  site: document.getElementById('inpSite'),
  badge: document.getElementById('inpBadge')
};

const themes = {
  light: {
    bg: '#fafaf9', cardBg: 'rgba(255, 255, 255, 0.90)', cardBorder: 'rgba(24, 24, 27, 0.11)',
    grid: 'rgba(24, 24, 27, 0.032)', orb1: 'rgba(214, 199, 178, 0.36)', orb2: 'rgba(154, 107, 76, 0.14)',
    tag: '#9a6b4c', title: '#18181b', sub: '#3f3f46', muted: '#71717a',
    chipBg: 'rgba(24, 24, 27, 0.045)', chipBorder: 'rgba(24, 24, 27, 0.14)', chipText: '#18181b',
    divider: 'rgba(24, 24, 27, 0.11)', pillBg: '#18181b', pillText: '#fafaf9',
    termBar: '#ededeb', termKey: '#9a6b4c', termStr: '#15803d',
    geo1: '#d6c7b2', geo2: '#9a6b4c', geo3: '#18181b'
  },
  dark: {
    bg: '#0a0a0b', cardBg: 'rgba(20, 20, 23, 0.90)', cardBorder: 'rgba(255, 255, 255, 0.11)',
    grid: 'rgba(255, 255, 255, 0.03)', orb1: 'rgba(214, 199, 178, 0.10)', orb2: 'rgba(255, 255, 255, 0.07)',
    tag: '#d6c7b2', title: '#f5f5f4', sub: '#a1a1aa', muted: '#71717a',
    chipBg: 'rgba(255, 255, 255, 0.06)', chipBorder: 'rgba(255, 255, 255, 0.16)', chipText: '#f5f5f4',
    divider: 'rgba(255, 255, 255, 0.12)', pillBg: '#f5f5f4', pillText: '#0a0a0b',
    termBar: '#1c1c21', termKey: '#d6c7b2', termStr: '#86efac',
    geo1: '#27272a', geo2: '#d6c7b2', geo3: '#f5f5f4'
  },
  salesforce: {
    bg: '#032d60', cardBg: 'rgba(6, 56, 117, 0.78)', cardBorder: 'rgba(116, 202, 255, 0.25)',
    grid: 'rgba(116, 202, 255, 0.045)', orb1: 'rgba(1, 118, 211, 0.35)', orb2: 'rgba(27, 150, 255, 0.22)',
    tag: '#74caff', title: '#ffffff', sub: '#cde6ff', muted: '#8ec5fc',
    chipBg: 'rgba(255, 255, 255, 0.09)', chipBorder: 'rgba(116, 202, 255, 0.30)', chipText: '#ffffff',
    divider: 'rgba(116, 202, 255, 0.22)', pillBg: '#ffffff', pillText: '#032d60',
    termBar: '#022249', termKey: '#74caff', termStr: '#bae6fd',
    geo1: '#0176d3', geo2: '#74caff', geo3: '#ffffff'
  },
  emerald: {
    bg: '#07110e', cardBg: 'rgba(12, 27, 22, 0.88)', cardBorder: 'rgba(16, 185, 129, 0.22)',
    grid: 'rgba(16, 185, 129, 0.035)', orb1: 'rgba(16, 185, 129, 0.18)', orb2: 'rgba(52, 211, 153, 0.10)',
    tag: '#34d399', title: '#ecfdf5', sub: '#a7f3d0', muted: '#6ee7b7',
    chipBg: 'rgba(16, 185, 129, 0.10)', chipBorder: 'rgba(52, 211, 153, 0.26)', chipText: '#ecfdf5',
    divider: 'rgba(52, 211, 153, 0.18)', pillBg: '#10b981', pillText: '#042f2e',
    termBar: '#0a1914', termKey: '#34d399', termStr: '#d1fae5',
    geo1: '#065f46', geo2: '#34d399', geo3: '#ecfdf5'
  },
  nordic: {
    bg: '#f0f7ff', cardBg: 'rgba(255, 255, 255, 0.92)', cardBorder: 'rgba(2, 132, 199, 0.14)',
    grid: 'rgba(2, 132, 199, 0.04)', orb1: 'rgba(56, 189, 248, 0.20)', orb2: 'rgba(14, 165, 233, 0.12)',
    tag: '#0284c7', title: '#0f172a', sub: '#334155', muted: '#64748b',
    chipBg: 'rgba(2, 132, 199, 0.07)', chipBorder: 'rgba(2, 132, 199, 0.20)', chipText: '#0369a1',
    divider: 'rgba(15, 23, 42, 0.10)', pillBg: '#0f172a', pillText: '#f8fafc',
    termBar: '#e2effc', termKey: '#0284c7', termStr: '#0f766e',
    geo1: '#bae6fd', geo2: '#0284c7', geo3: '#0f172a'
  },
  espresso: {
    bg: '#16110f', cardBg: 'rgba(32, 24, 21, 0.90)', cardBorder: 'rgba(224, 122, 95, 0.22)',
    grid: 'rgba(244, 241, 222, 0.025)', orb1: 'rgba(224, 122, 95, 0.18)', orb2: 'rgba(242, 204, 143, 0.12)',
    tag: '#e07a5f', title: '#f5ebe0', sub: '#d5bdaf', muted: '#a99285',
    chipBg: 'rgba(224, 122, 95, 0.10)', chipBorder: 'rgba(224, 122, 95, 0.26)', chipText: '#f5ebe0',
    divider: 'rgba(245, 235, 224, 0.14)', pillBg: '#e07a5f', pillText: '#16110f',
    termBar: '#211916', termKey: '#f2cc8f', termStr: '#e07a5f',
    geo1: '#3d2c26', geo2: '#e07a5f', geo3: '#f2cc8f'
  },
  cyber: {
    bg: '#0b0716', cardBg: 'rgba(21, 14, 42, 0.88)', cardBorder: 'rgba(167, 139, 250, 0.25)',
    grid: 'rgba(167, 139, 250, 0.045)', orb1: 'rgba(124, 58, 237, 0.28)', orb2: 'rgba(236, 72, 153, 0.16)',
    tag: '#a78bfa', title: '#f5f3ff', sub: '#c4b5fd', muted: '#8b5cf6',
    chipBg: 'rgba(139, 92, 246, 0.12)', chipBorder: 'rgba(167, 139, 250, 0.30)', chipText: '#f5f3ff',
    divider: 'rgba(167, 139, 250, 0.20)', pillBg: '#a78bfa', pillText: '#0b0716',
    termBar: '#17102e', termKey: '#f472b6', termStr: '#a78bfa',
    geo1: '#2e1a5e', geo2: '#a78bfa', geo3: '#ec4899'
  },
  crimson: {
    bg: '#14090e', cardBg: 'rgba(30, 14, 21, 0.90)', cardBorder: 'rgba(244, 63, 94, 0.25)',
    grid: 'rgba(244, 63, 94, 0.04)', orb1: 'rgba(244, 63, 94, 0.22)', orb2: 'rgba(251, 113, 133, 0.12)',
    tag: '#fb7185', title: '#fff1f2', sub: '#fecdd3', muted: '#9f1239',
    chipBg: 'rgba(244, 63, 94, 0.10)', chipBorder: 'rgba(251, 113, 133, 0.28)', chipText: '#fff1f2',
    divider: 'rgba(244, 63, 94, 0.22)', pillBg: '#fb7185', pillText: '#14090e',
    termBar: '#221018', termKey: '#fda4af', termStr: '#fb7185',
    geo1: '#4c1626', geo2: '#fb7185', geo3: '#fda4af'
  },
  amber: {
    bg: '#130f07', cardBg: 'rgba(28, 22, 11, 0.90)', cardBorder: 'rgba(245, 158, 11, 0.25)',
    grid: 'rgba(245, 158, 11, 0.04)', orb1: 'rgba(245, 158, 11, 0.20)', orb2: 'rgba(251, 191, 36, 0.12)',
    tag: '#fbbf24', title: '#fffbeb', sub: '#fde68a', muted: '#b45309',
    chipBg: 'rgba(245, 158, 11, 0.10)', chipBorder: 'rgba(251, 191, 36, 0.28)', chipText: '#fffbeb',
    divider: 'rgba(245, 158, 11, 0.22)', pillBg: '#fbbf24', pillText: '#130f07',
    termBar: '#211a0d', termKey: '#fcd34d', termStr: '#fbbf24',
    geo1: '#45310f', geo2: '#fbbf24', geo3: '#f59e0b'
  },
  mint: {
    bg: '#f0fdfa', cardBg: 'rgba(255, 255, 255, 0.92)', cardBorder: 'rgba(13, 148, 136, 0.18)',
    grid: 'rgba(13, 148, 136, 0.04)', orb1: 'rgba(45, 212, 191, 0.22)', orb2: 'rgba(13, 148, 136, 0.12)',
    tag: '#0d9488', title: '#0f172a', sub: '#334155', muted: '#64748b',
    chipBg: 'rgba(13, 148, 136, 0.08)', chipBorder: 'rgba(13, 148, 136, 0.22)', chipText: '#0f766e',
    divider: 'rgba(13, 148, 136, 0.16)', pillBg: '#0d9488', pillText: '#ffffff',
    termBar: '#ccfbf1', termKey: '#0d9488', termStr: '#0f766e',
    geo1: '#ccfbf1', geo2: '#0d9488', geo3: '#14b8a6'
  },
  lavender: {
    bg: '#f5f3ff', cardBg: 'rgba(255, 255, 255, 0.92)', cardBorder: 'rgba(109, 40, 217, 0.16)',
    grid: 'rgba(109, 40, 217, 0.035)', orb1: 'rgba(167, 139, 250, 0.24)', orb2: 'rgba(109, 40, 217, 0.10)',
    tag: '#6d28d9', title: '#1e1b4b', sub: '#4338ca', muted: '#6366f1',
    chipBg: 'rgba(109, 40, 217, 0.07)', chipBorder: 'rgba(109, 40, 217, 0.20)', chipText: '#5b21b6',
    divider: 'rgba(109, 40, 217, 0.15)', pillBg: '#6d28d9', pillText: '#ffffff',
    termBar: '#ede9fe', termKey: '#6d28d9', termStr: '#4338ca',
    geo1: '#ddd6fe', geo2: '#6d28d9', geo3: '#a78bfa'
  },
  ocean: {
    bg: '#041524', cardBg: 'rgba(8, 33, 56, 0.88)', cardBorder: 'rgba(6, 182, 212, 0.25)',
    grid: 'rgba(6, 182, 212, 0.045)', orb1: 'rgba(6, 182, 212, 0.24)', orb2: 'rgba(59, 130, 246, 0.16)',
    tag: '#22d3ee', title: '#ecfeff', sub: '#a5f3fc', muted: '#0891b2',
    chipBg: 'rgba(6, 182, 212, 0.10)', chipBorder: 'rgba(34, 211, 238, 0.28)', chipText: '#ecfeff',
    divider: 'rgba(6, 182, 212, 0.22)', pillBg: '#22d3ee', pillText: '#041524',
    termBar: '#0a2942', termKey: '#67e8f9', termStr: '#22d3ee',
    geo1: '#0e3a5c', geo2: '#22d3ee', geo3: '#3b82f6'
  }
};

let currentStyle = 'manifesto';
let currentTheme = 'light';

// ─── Banners Generated Counter ──────────────────────────────────
const counterEl = document.getElementById('bannerCount');
let localCount = parseInt(localStorage.getItem('banner_gen_count') || '128', 10);
if (counterEl) counterEl.textContent = localCount.toLocaleString();

async function syncCounter(increment = false) {
  const endpoint = increment
    ? 'https://counterapi.com/api/shubhnamdeo-banner-gen/downloads/up'
    : 'https://counterapi.com/api/shubhnamdeo-banner-gen/downloads';
  try {
    const res = await fetch(endpoint);
    if (res.ok) {
      const data = await res.json();
      if (typeof data.count === 'number') {
        localCount = Math.max(localCount, data.count + 128);
        localStorage.setItem('banner_gen_count', String(localCount));
        if (counterEl) counterEl.textContent = localCount.toLocaleString();
        return;
      }
    }
  } catch (e) {
    // Graceful offline/CORS fallback
  }
  if (increment) {
    localCount += 1;
    localStorage.setItem('banner_gen_count', String(localCount));
    if (counterEl) counterEl.textContent = localCount.toLocaleString();
  }
}
syncCounter(false);

function getData() {
  const chips = inputs.stack.value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 6);
  return {
    name: inputs.name.value.trim() || 'Your Name',
    role: inputs.role.value.trim() || 'SOFTWARE ENGINEER',
    headline: inputs.headline.value.trim() || 'Architecting Systems. Shipping AI.',
    subline: inputs.subline.value.trim() || '',
    chips,
    quote: inputs.quote.value.trim() || '',
    site: inputs.site.value.trim() || 'portfolio.dev',
    badge: inputs.badge.value.trim() || 'Open to Work'
  };
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, 2);
}

function drawBase(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = t.bg;
  ctx.fillRect(0, 0, W, H);

  const g1 = ctx.createRadialGradient(340, 80, 0, 340, 80, 380);
  g1.addColorStop(0, t.orb1); g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(1320, 330, 0, 1320, 330, 360);
  g2.addColorStop(0, t.orb2); g2.addColorStop(1, 'transparent');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = t.grid;
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y <= H; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}

function drawChips(chips, startX, y, t) {
  let x = startX;
  ctx.font = '600 14px "Inter", sans-serif';
  for (const label of chips) {
    const tw = ctx.measureText(label).width;
    const pw = tw + 24;
    if (x + pw > W - 80) break;
    roundRect(x, y, pw, 32, 16);
    ctx.fillStyle = t.chipBg; ctx.fill();
    ctx.strokeStyle = t.chipBorder; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = t.chipText;
    ctx.fillText(label, x + 12, y + 21);
    x += pw + 9;
  }
}

// 1. Manifesto
function drawManifesto(t, d) {
  const cx = 315, cy = 38, cw = W - cx - 44, ch = H - 76;
  roundRect(cx, cy, cw, ch, 24);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  const lx = cx + 44;
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText('// ENGINEERING MANIFESTO', lx, cy + 54);

  ctx.font = '800 44px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, lx, cy + 110, 680);

  ctx.font = '400 19px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  wrapLines(d.subline, 680).forEach((ln, idx) => ctx.fillText(ln, lx, cy + 156 + idx * 28));

  drawChips(d.chips, lx, cy + 230, t);

  const divX = cx + 760;
  ctx.strokeStyle = t.divider;
  ctx.beginPath(); ctx.moveTo(divX, cy + 36); ctx.lineTo(divX, cy + ch - 36); ctx.stroke();

  const rx = divX + 40;
  ctx.font = '800 32px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.name, rx, cy + 72, 360);

  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.role, rx, cy + 104, 360);

  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillStyle = t.title;
  wrapLines(`“${d.quote}”`, 350).forEach((ln, idx) => ctx.fillText(ln, rx, cy + 168 + idx * 30));

  ctx.font = '600 14px "JetBrains Mono", monospace';
  const dw = Math.min(350, ctx.measureText(d.site).width + 32);
  roundRect(rx, cy + 234, dw, 34, 17);
  ctx.fillStyle = t.pillBg; ctx.fill();
  ctx.fillStyle = t.pillText;
  ctx.fillText(d.site, rx + 16, cy + 256, dw - 24);
}

// 2. Terminal CLI
function drawTerminal(t, d) {
  const cx = 315, cy = 34, cw = W - cx - 44, ch = H - 68;
  roundRect(cx, cy, cw, ch, 20);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.save();
  roundRect(cx, cy, cw, 44, 20);
  ctx.clip();
  ctx.fillStyle = t.termBar;
  ctx.fillRect(cx, cy, cw, 44);
  ctx.restore();

  ['#ef4444', '#f59e0b', '#22c55e'].forEach((c, i) => {
    ctx.beginPath(); ctx.arc(cx + 26 + i * 20, cy + 22, 6, 0, Math.PI * 2);
    ctx.fillStyle = c; ctx.fill();
  });

  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.muted;
  ctx.fillText(`${d.name.toLowerCase().replace(/\s+/g, '')}@portfolio — ~/profile`, cx + 105, cy + 27);

  const lx = cx + 40;
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText('$ cat profile.json', lx, cy + 86);

  const lines = [
    ['"name":', `"${d.name}",`],
    ['"role":', `"${d.role}",`],
    ['"stack":', `${JSON.stringify(d.chips)},`],
    ['"motto":', `"${d.quote}",`],
    ['"site":', `"${d.site}"`]
  ];

  ctx.font = '500 18px "JetBrains Mono", monospace';
  lines.forEach(([k, v], idx) => {
    const y = cy + 132 + idx * 38;
    ctx.fillStyle = t.termKey;
    ctx.fillText(k, lx + 16, y);
    const kw = ctx.measureText(k).width;
    ctx.fillStyle = t.termStr;
    ctx.fillText(v, lx + 28 + kw, y, cw - 110 - kw);
  });
}

// 3. Bento Grid
function drawBento(t, d) {
  const startX = 315, topY = 34, h = H - 68, w1 = 760;
  roundRect(startX, topY, w1, h, 22);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`${d.name.toUpperCase()} · ${d.role}`, startX + 38, topY + 52, w1 - 76);

  ctx.font = '800 42px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, startX + 38, topY + 110, w1 - 76);

  ctx.font = '400 18px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  wrapLines(d.subline, w1 - 76).forEach((ln, idx) => ctx.fillText(ln, startX + 38, topY + 154 + idx * 26));

  drawChips(d.chips, startX + 38, topY + 236, t);

  const rx = startX + w1 + 20, w2 = W - rx - 44, hTop = 154;
  roundRect(rx, topY, w2, hTop, 22);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.stroke();

  ctx.font = '800 38px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.badge, rx + 30, topY + 66, w2 - 60);

  ctx.font = '500 15px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.chips.slice(0, 3).join(' · '), rx + 30, topY + 102, w2 - 60);
  ctx.fillStyle = t.tag;
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText(d.role, rx + 30, topY + 128, w2 - 60);

  const botY = topY + hTop + 20, hBot = h - hTop - 20;
  roundRect(rx, botY, w2, hBot, 22);
  ctx.fillStyle = t.pillBg; ctx.fill();

  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.muted;
  ctx.fillText('PORTFOLIO & WORK', rx + 30, botY + 50);

  ctx.font = '700 24px "JetBrains Mono", monospace';
  ctx.fillStyle = t.pillText;
  ctx.fillText(`${d.site} ↗`, rx + 30, botY + 96, w2 - 60);
}

// 4. Swiss Minimal
function drawSwiss(t, d) {
  const lx = 335;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`01 / ${d.role}`, lx, 88);

  ctx.font = '900 58px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, lx, 166, W - lx - 60);

  ctx.font = '700 24px "Inter", sans-serif';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.quote, lx, 224, W - lx - 60);

  ctx.strokeStyle = t.divider;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(lx, 274); ctx.lineTo(W - 60, 274); ctx.stroke();

  ctx.font = '600 17px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.chips.join('  ·  '), lx, 316, 700);

  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillStyle = t.title;
  const rightText = `${d.name}  |  ${d.site}`;
  const rw = Math.min(460, ctx.measureText(rightText).width);
  ctx.fillText(rightText, W - 60 - rw, 316, 460);
}

// 5. Designer Layout: Editorial Magazine (Serif + Accent Bar)
function drawEditorial(t, d) {
  const lx = 335;
  // Vertical Designer Accent Bar
  ctx.fillStyle = t.tag;
  ctx.fillRect(lx, 54, 6, 286);

  const tx = lx + 34;
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`${d.name.toUpperCase()}  —  ${d.role}`, tx, 78);

  ctx.font = 'italic 56px Georgia, serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, tx, 154, W - tx - 70);

  ctx.font = '400 20px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  wrapLines(d.subline, W - tx - 100).forEach((ln, idx) => ctx.fillText(ln, tx, 206 + idx * 30));

  drawChips(d.chips, tx, 294, t);

  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.title;
  const sw = ctx.measureText(d.site).width;
  ctx.fillText(d.site, W - 64 - sw, 78);
}

// 6. Designer Layout: Aurora Glass Cards
function drawAurora(t, d) {
  // Overlapping soft glowing orbs for glass depth
  const a1 = ctx.createRadialGradient(540, 120, 10, 540, 120, 320);
  a1.addColorStop(0, t.geo2); a1.addColorStop(1, 'transparent');
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = a1; ctx.fillRect(0, 0, W, H); ctx.restore();

  const a2 = ctx.createRadialGradient(1250, 260, 10, 1250, 260, 340);
  a2.addColorStop(0, t.geo1); a2.addColorStop(1, 'transparent');
  ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = a2; ctx.fillRect(0, 0, W, H); ctx.restore();

  // Floating Main Glass Pill
  const cx = 320, cy = 44, cw = 820, ch = 308;
  roundRect(cx, cy, cw, ch, 28);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.role, cx + 42, cy + 54);

  ctx.font = '800 44px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, cx + 42, cy + 114, cw - 84);

  ctx.font = '400 18px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  wrapLines(d.subline, cw - 84).forEach((ln, idx) => ctx.fillText(ln, cx + 42, cy + 158 + idx * 28));

  drawChips(d.chips, cx + 42, cy + 236, t);

  // Floating Side Badge Card
  const sx = cx + cw + 22, sw = W - sx - 44;
  roundRect(sx, cy + 24, sw, ch - 48, 26);
  ctx.fillStyle = t.pillBg; ctx.fill();

  ctx.font = '800 28px "Inter", sans-serif';
  ctx.fillStyle = t.pillText;
  ctx.fillText(d.name, sx + 28, cy + 84, sw - 56);

  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillStyle = t.pillText;
  ctx.save(); ctx.globalAlpha = 0.82;
  wrapLines(`“${d.quote}”`, sw - 56).forEach((ln, idx) => ctx.fillText(ln, sx + 28, cy + 134 + idx * 26));
  ctx.restore();

  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.site, sx + 28, cy + 232, sw - 56);
}

// 7. Designer Layout: Geometric Bauhaus
function drawBauhaus(t, d) {
  // Bold geometric shapes on the far right (clear of text & bottom-left avatar)
  ctx.save();
  ctx.fillStyle = t.geo1;
  ctx.beginPath(); ctx.arc(1400, 198, 130, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = t.geo2;
  ctx.beginPath(); ctx.arc(1480, 90, 56, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = t.geo3;
  roundRect(1260, 235, 96, 96, 18); ctx.fill();
  ctx.restore();

  const lx = 325;
  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`${d.name.toUpperCase()}  //  ${d.role}`, lx, 84);

  ctx.font = '900 50px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, lx, 152, 860);

  ctx.font = '400 19px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  wrapLines(d.subline, 840).forEach((ln, idx) => ctx.fillText(ln, lx, 198 + idx * 28));

  drawChips(d.chips, lx, 276, t);

  ctx.font = '700 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.site, lx, 344);
}

function drawSplit(t, d) {
  const lx = 325;
  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.role.toUpperCase(), lx, 86);

  ctx.font = '800 50px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  const hLines = wrapText(d.headline, 620);
  hLines.forEach((line, i) => ctx.fillText(line, lx, 144 + i * 56, 620));

  const subY = 144 + hLines.length * 56 + 10;
  ctx.font = '500 20px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.subline, lx, subY, 620);

  ctx.font = '600 16px "Inter", sans-serif';
  ctx.fillStyle = t.tag;
  ctx.fillText(`"${d.quote}"`, lx, 336, 620);

  const rx = 985, ry = 42, rw = W - rx - 44, rh = H - 84;
  roundRect(rx, ry, rw, rh, 22);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.font = '800 26px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.name, rx + 28, ry + 54, rw - 56);

  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.site, rx + 28, ry + 82, rw - 56);

  ctx.strokeStyle = t.divider; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(rx + 28, ry + 104); ctx.lineTo(rx + rw - 28, ry + 104); ctx.stroke();

  ctx.font = '700 12px "JetBrains Mono", monospace';
  ctx.fillStyle = t.sub;
  ctx.fillText('STACK & FOCUS', rx + 28, ry + 132);

  let cx = rx + 28, cy = ry + 150;
  ctx.font = '600 13px "Inter", sans-serif';
  for (const label of d.chips.slice(0, 6)) {
    const pw = ctx.measureText(label).width + 22;
    if (cx + pw > rx + rw - 24) { cx = rx + 28; cy += 38; }
    if (cy + 30 > ry + rh - 54) break;
    roundRect(cx, cy, pw, 28, 14);
    ctx.fillStyle = t.chipBg; ctx.fill();
    ctx.strokeStyle = t.chipBorder; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = t.chipText;
    ctx.fillText(label, cx + 11, cy + 19);
    cx += pw + 8;
  }

  ctx.font = '700 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.badge, rx + 28, ry + rh - 24, rw - 56);
}

function drawBlueprint(t, d) {
  const fx = 315, fy = 36, fw = W - fx - 44, fh = H - 72;
  ctx.strokeStyle = t.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(fx, fy, fw, fh);

  const m = 12;
  ctx.strokeStyle = t.tag;
  ctx.lineWidth = 2;
  [[fx, fy], [fx + fw, fy], [fx, fy + fh], [fx + fw, fy + fh]].forEach(([px, py]) => {
    ctx.beginPath(); ctx.moveTo(px - m, py); ctx.lineTo(px + m, py); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px, py - m); ctx.lineTo(px, py + m); ctx.stroke();
  });

  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`SPEC // ${d.role.toUpperCase()}`, fx + 28, fy + 34);
  const dimText = '1584 × 396 PX';
  const dw = ctx.measureText(dimText).width;
  ctx.fillText(dimText, fx + fw - 28 - dw, fy + 34);

  ctx.strokeStyle = t.divider; ctx.lineWidth = 1;
  ctx.setLineDash([6, 6]);
  ctx.beginPath(); ctx.moveTo(fx, fy + 52); ctx.lineTo(fx + fw, fy + 52); ctx.stroke();
  ctx.setLineDash([]);

  ctx.font = '800 46px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, fx + 28, fy + 124, fw - 56);

  ctx.font = '500 20px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.subline, fx + 28, fy + 168, fw - 56);

  drawChips(d.chips, fx + 28, fy + 198, t);

  const by = fy + fh - 64;
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(fx, by); ctx.lineTo(fx + fw, by); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx + 520, by); ctx.lineTo(fx + 520, fy + fh); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx + 880, by); ctx.lineTo(fx + 880, fy + fh); ctx.stroke();

  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.quote, fx + 28, by + 38, 470);

  ctx.font = '700 16px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.name, fx + 544, by + 38, 316);

  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.site, fx + 904, by + 38, fw - 928);
}

function drawGlass(t, d) {
  roundRect(345, 56, W - 345 - 32, H - 92, 26);
  ctx.fillStyle = t.chipBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1; ctx.stroke();

  const cx = 315, cy = 36, cw = W - cx - 54, ch = H - 84;
  roundRect(cx, cy, cw, ch, 26);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  roundRect(cx + 28, cy + 32, 6, ch - 64, 3);
  ctx.fillStyle = t.tag; ctx.fill();

  const lx = cx + 56;
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`${d.name}  ·  ${d.role}`, lx, cy + 54, cw - 90);

  ctx.font = '800 46px "Inter", sans-serif';
  ctx.fillStyle = t.title;
  ctx.fillText(d.headline, lx, cy + 118, cw - 90);

  ctx.font = '500 20px "Inter", sans-serif';
  ctx.fillStyle = t.sub;
  ctx.fillText(d.subline, lx, cy + 158, cw - 90);

  drawChips(d.chips, lx, cy + 188, t);

  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(d.quote, lx, cy + ch - 28, cw - 360);

  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = t.sub;
  const sw = ctx.measureText(d.site).width;
  ctx.fillText(d.site, cx + cw - 32 - sw, cy + ch - 28);
}

function drawEditor(t, d) {
  const cx = 315, cy = 34, cw = W - cx - 44, ch = H - 68;
  roundRect(cx, cy, cw, ch, 18);
  ctx.fillStyle = t.cardBg; ctx.fill();
  ctx.strokeStyle = t.cardBorder; ctx.lineWidth = 1.5; ctx.stroke();

  ctx.fillStyle = t.divider;
  ctx.fillRect(cx + 1, cy + 42, cw - 2, 1);
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillStyle = t.title;
  ctx.fillText('profile.config.ts', cx + 24, cy + 27);
  ctx.fillStyle = t.sub;
  ctx.fillText(d.site, cx + cw - 24 - ctx.measureText(d.site).width, cy + 27);

  ctx.fillStyle = t.divider;
  ctx.fillRect(cx + 62, cy + 43, 1, ch - 82);

  const lines = [
    { k: 'export const ', v: `${d.name.replace(/\s+/g, '')} = {`, isHeader: true },
    { k: '  role:      ', v: `"${d.role}",` },
    { k: '  headline:  ', v: `"${d.headline}",` },
    { k: '  focus:     ', v: `"${d.subline}",` },
    { k: '  stack:     ', v: `[${d.chips.slice(0, 5).map(c => `"${c}"`).join(', ')}],` },
    { k: '  motto:     ', v: `"${d.quote}"` },
    { k: '};', v: '', isHeader: true }
  ];

  lines.forEach((ln, i) => {
    const y = cy + 78 + i * 32;
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillStyle = t.sub;
    ctx.fillText(String(i + 1).padStart(2, '0'), cx + 22, y);

    ctx.font = ln.isHeader ? '700 17px "JetBrains Mono", monospace' : '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = t.tag;
    ctx.fillText(ln.k, cx + 82, y);
    const kw = ctx.measureText(ln.k).width;
    ctx.fillStyle = ln.isHeader ? t.title : t.sub;
    ctx.fillText(ln.v, cx + 82 + kw, y, cw - 110 - kw);
  });

  ctx.fillStyle = t.divider;
  ctx.fillRect(cx + 1, cy + ch - 38, cw - 2, 1);
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillStyle = t.tag;
  ctx.fillText(`UTF-8  ·  TypeScript  ·  ${d.badge}`, cx + 24, cy + ch - 14, cw - 48);
}

let hitRegions = [];
const origFillText = ctx.fillText.bind(ctx);
ctx.fillText = function(text, x, y, maxW) {
  origFillText(text, x, y, maxW);
  if (!render._data) return;
  const d = render._data;
  const str = String(text);
  let inputId = null;
  if (d.headline && (str.includes(d.headline) || (d.headline.includes(str) && str.length > 4))) inputId = 'inpHeadline';
  else if (d.subline && str.includes(d.subline)) inputId = 'inpSubline';
  else if (d.quote && str.includes(d.quote)) inputId = 'inpQuote';
  else if (d.role && str.toUpperCase().includes(d.role.toUpperCase())) inputId = 'inpRole';
  else if (d.name && (str.includes(d.name) || str.includes(d.name.replace(/\s+/g, '')))) inputId = 'inpName';
  else if (d.site && str.includes(d.site)) inputId = 'inpSite';
  else if (d.badge && str.includes(d.badge)) inputId = 'inpBadge';
  else if (d.chips.some(c => str.includes(c))) inputId = 'inpStack';
  if (inputId) {
    const fs = parseInt((ctx.font.match(/(\d+)px/) || [])[1] || '18', 10);
    const w = Math.min(ctx.measureText(str).width, maxW || Infinity);
    hitRegions.push({ x, y: y - fs, w, h: fs * 1.3, inputId });
  }
};

let contentScale = 1;
let alignCenter = false;
const inpScale = document.getElementById('inpScale');
const scaleVal = document.getElementById('scaleVal');
const btnAlignCenter = document.getElementById('btnAlignCenter');

inpScale.addEventListener('input', () => {
  contentScale = parseFloat(inpScale.value);
  scaleVal.textContent = `${Math.round(contentScale * 100)}%`;
  render();
});

btnAlignCenter.addEventListener('click', () => {
  alignCenter = !alignCenter;
  btnAlignCenter.classList.toggle('active', alignCenter);
  render();
});

function render() {
  hitRegions = [];
  const t = themes[currentTheme];
  const d = getData();
  render._data = d;
  drawBase(t);

  const shiftX = alignCenter ? -135 : 0;
  const ox = alignCenter ? W * 0.5 : W * 0.58;
  const oy = H * 0.5;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(contentScale, contentScale);
  ctx.translate(-ox + shiftX, -oy);

  if (currentStyle === 'manifesto') drawManifesto(t, d);
  else if (currentStyle === 'terminal') drawTerminal(t, d);
  else if (currentStyle === 'bento') drawBento(t, d);
  else if (currentStyle === 'swiss') drawSwiss(t, d);
  else if (currentStyle === 'editorial') drawEditorial(t, d);
  else if (currentStyle === 'aurora') drawAurora(t, d);
  else if (currentStyle === 'bauhaus') drawBauhaus(t, d);
  else if (currentStyle === 'split') drawSplit(t, d);
  else if (currentStyle === 'blueprint') drawBlueprint(t, d);
  else if (currentStyle === 'glass') drawGlass(t, d);
  else if (currentStyle === 'editor') drawEditor(t, d);

  ctx.restore();

  if (contentScale !== 1 || shiftX !== 0) {
    hitRegions = hitRegions.map(r => ({
      x: ox + (r.x + shiftX - ox) * contentScale,
      y: oy + (r.y - oy) * contentScale,
      w: r.w * contentScale,
      h: r.h * contentScale,
      inputId: r.inputId
    }));
  }
}

function getCanvasCoords(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (W / rect.width),
    y: (e.clientY - rect.top) * (H / rect.height)
  };
}

function findHit(x, y) {
  for (let i = hitRegions.length - 1; i >= 0; i--) {
    const r = hitRegions[i];
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
  }
  return null;
}

canvas.addEventListener('mousemove', (e) => {
  const { x, y } = getCanvasCoords(e);
  canvas.style.cursor = findHit(x, y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (e) => {
  const { x, y } = getCanvasCoords(e);
  const hit = findHit(x, y);
  if (!hit) return;
  const el = document.getElementById(hit.inputId);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.focus();
  el.select();
  el.classList.add('highlight-pulse');
  setTimeout(() => el.classList.remove('highlight-pulse'), 1200);
});

document.fonts.ready.then(render);
Object.values(inputs).forEach(inp => inp.addEventListener('input', render));

document.querySelectorAll('.style-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentStyle = btn.dataset.style;
    render();
  });
});

document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTheme = btn.dataset.theme;
    render();
  });
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const p = presets[btn.dataset.preset];
    if (p) {
      Object.entries(p).forEach(([k, v]) => { if (inputs[k]) inputs[k].value = v; });
      render();
    }
  });
});

document.getElementById('btnAvatarGuide').addEventListener('click', (e) => {
  const guide = document.getElementById('avatarGuide');
  guide.classList.toggle('hidden');
  e.currentTarget.classList.toggle('active');
});

document.getElementById('avatarUpload').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const guide = document.getElementById('avatarGuide');
    guide.style.backgroundImage = `url(${ev.target.result})`;
    guide.classList.add('has-photo');
    guide.classList.remove('hidden');
    document.getElementById('btnAvatarGuide').classList.add('active');
  };
  reader.readAsDataURL(file);
});

document.getElementById('btnReset').addEventListener('click', () => {
  Object.entries(presets.sde).forEach(([k, v]) => { inputs[k].value = v; });
  render();
});

// ─── Multi-Format Export (PNG, JPG, WebP, PDF) ──────────────────
document.getElementById('btnDownload').addEventListener('click', () => {
  render();
  const fmt = document.getElementById('exportFormat').value;
  const slug = (inputs.name.value.trim() || 'banner').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const baseName = `${slug}-linkedin-${currentStyle}-${currentTheme}`;

  if (fmt === 'pdf') {
    const imgData = canvas.toDataURL('image/png');
    if (window.jspdf && window.jspdf.jsPDF) {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'px', format: [W, H] });
      pdf.addImage(imgData, 'PNG', 0, 0, W, H);
      pdf.save(`${baseName}.pdf`);
    } else {
      const win = window.open('', '_blank');
      if (win) {
        win.document.write(`<img src="${imgData}" style="width:100%;height:auto;" onload="window.print()" />`);
      }
    }
  } else {
    const mime = fmt === 'jpg' ? 'image/jpeg' : fmt === 'webp' ? 'image/webp' : 'image/png';
    const link = document.createElement('a');
    link.download = `${baseName}.${fmt}`;
    link.href = canvas.toDataURL(mime, 0.96);
    link.click();
  }

  syncCounter(true);
});
