/* =========================================================
   Clear Lines — shared header, footer, icons and helpers
   ========================================================= */

const ICONS = {
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  warning: '<path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
  fileCheck: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 14.5 2 2 4-4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  chatLock: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><rect x="9" y="9" width="6" height="4" rx="1"/><path d="M10 9V7.5a2 2 0 0 1 4 0V9"/>',
  quote: '<path d="M7 7h4v4c0 3-1.5 5-4 6"/><path d="M15 7h4v4c0 3-1.5 5-4 6"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
  cap: '<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>',
  refresh: '<path d="M20 11A8 8 0 1 0 18 16.5"/><path d="M20 4v7h-7"/>'
};

function icon(name, extra = '') {
  return `<svg class="icon ${extra}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
}

const LOGO = `<svg class="brand-logo" viewBox="0 0 36 40" aria-hidden="true">
  <defs><clipPath id="shieldClip"><path d="M18 1 2 7v11c0 10 7 17.5 16 21 9-3.5 16-11 16-21V7z"/></clipPath></defs>
  <g clip-path="url(#shieldClip)">
    <rect width="36" height="40" fill="#14185B"/>
    <path d="M36 0V40H4z" fill="#6D5BD0"/>
  </g>
  <path d="M18 5.5 6 10v8c0 7.5 5 13 12 15.8 7-2.8 12-8.3 12-15.8v-8z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4"/>
</svg>`;

const CATEGORIES = {
  allowed: { label: 'Allowed', icon: 'checkCircle', cls: 'allowed' },
  disclosure: { label: 'Allowed with disclosure', icon: 'warning', cls: 'disclosure' },
  not: { label: 'Not allowed', icon: 'xCircle', cls: 'not' }
};

function catBadge(cat, large = false) {
  const c = CATEGORIES[cat];
  return `<span class="badge cat-${c.cls}${large ? ' badge-lg' : ''}">${icon(c.icon)}${c.label}</span>`;
}

const NAV = [
  { href: 'index.html', label: 'Home', key: 'home', accent: 'var(--indigo)' },
  { href: 'guidelines.html', label: 'AI Use Guidelines', key: 'guidelines', accent: 'var(--purple)' },
  { href: 'check-it-first.html', label: 'Check It First', key: 'check', accent: 'var(--teal)' },
  { href: 'resources.html', label: 'AI Resources', key: 'resources', accent: 'var(--sky-bright)' },
  { href: 'project.html', label: 'Our Project', key: 'project', accent: 'var(--navy)' }
];

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const current = document.body.dataset.page;
  const links = NAV.map(n => `
    <li><a class="nav-link${n.key === current ? ' active' : ''}" href="${n.href}" style="--nav-accent:${n.accent}"${n.key === current ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  el.outerHTML = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Clear Lines home">
        ${LOGO}
        <span class="brand-text"><span class="brand-name">Clear Lines</span><span class="brand-tag">Know. Check. Decide.</span></span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('menu')}</button>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul class="nav-list">${links}</ul>
      </nav>
    </div>
  </header>`;

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = icon(open ? 'close' : 'menu');
  });
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  const year = new Date().getFullYear();
  el.outerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" aria-label="Clear Lines home">
            ${LOGO}
            <span class="brand-text"><span class="brand-name">Clear Lines</span><span class="brand-tag">Know. Check. Decide.</span></span>
          </a>
          <p class="footer-text" style="margin-top:16px">AI literacy support for UTM undergraduates.</p>
        </div>
        <div>
          <p class="footer-title">Explore</p>
          <ul class="footer-links">
            ${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
          </ul>
        </div>
        <div>
          <p class="footer-title">About this site</p>
          <p class="footer-text">Clear Lines is a student project created for CCT333 Social Innovation at the University of Toronto Mississauga. It is not an official University of Toronto website. Clear Lines gives general guidance only. Your course syllabus and your instructor always have the final say.</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Created by Adesuwa Azenabor &amp; Haniya Masood</span>
        <span>© ${year} Clear Lines</span>
      </div>
    </div>
  </footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}

function showToast(message) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.innerHTML = icon('checkCircle') + `<span>${message}</span>`;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'absolute';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }
}

const DECIDE_ITEMS = [
  'Check your course syllabus and assignment instructions',
  'Confirm your professor allows the type of AI help you want to use',
  'Follow any disclosure or citation requirements',
  'Verify AI-generated information before relying on it'
];

function checklistHTML(prefix) {
  return `<ul class="checklist">${DECIDE_ITEMS.map((t, i) => `
    <li><label class="check-item">
      <input type="checkbox" id="${prefix}-${i}">
      <span class="check-box">${icon('check')}</span>
      <span class="check-text">${t}</span>
    </label></li>`).join('')}</ul>`;
}

function fillIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = icon(el.dataset.icon) + el.innerHTML;
  });
  document.querySelectorAll('[data-checklist]').forEach(el => {
    el.innerHTML = checklistHTML(el.dataset.checklist);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  fillIcons();
});
