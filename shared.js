(function () {
  const saved = localStorage.getItem('qt_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  const TOOLS = [
    { slug: 'tools/json-csv.html', name: 'JSON ↔ CSV', cat: 'Data' },
    { slug: 'tools/regex-tester.html', name: 'Regex Tester', cat: 'Dev' },
    { slug: 'tools/cron-parser.html', name: 'Cron Parser', cat: 'Dev' },
    { slug: 'tools/jwt-decoder.html', name: 'JWT Decoder', cat: 'Auth' },
    { slug: 'tools/base64-url.html', name: 'Base64 & URL', cat: 'Encoding' },
    { slug: 'tools/timestamp-converter.html', name: 'Unix Timestamp', cat: 'Time' },
    { slug: 'tools/image-optimizer.html', name: 'Image Optimizer', cat: 'Media' },
    { slug: 'tools/qr-generator.html', name: 'QR & WiFi QR', cat: 'Utility' },
    { slug: 'tools/markdown-html.html', name: 'Markdown Studio', cat: 'Docs' },
    { slug: 'tools/security-gen.html', name: 'Password & Hash', cat: 'Security' },
    { slug: 'tools/text-diff.html', name: 'Text Diff', cat: 'Text' },
    { slug: 'tools/color-converter.html', name: 'Color Converter', cat: 'CSS' }
  ];

  const isToolPage = window.location.pathname.includes('/tools/');
  const prefix = isToolPage ? '../' : '';

  window.qtToggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('qt_theme', next);
  };

  window.qtCopy = async function (text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      qtToast('Copied to clipboard');
    } catch (e) {
      qtToast('Copy failed — select and press Ctrl+C');
    }
  };

  window.qtToast = function (msg) {
    let el = document.getElementById('qt-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'qt-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._qtToastTimer);
    window._qtToastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  };

  // Inject unified header across every page so navigation is always 100% consistent
  const header = document.querySelector('header.site-header');
  if (header) {
    const currentPath = window.location.pathname;
    const menuItems = TOOLS.map(t => {
      const active = currentPath.endsWith(t.slug) ? ' style="color:var(--accent);font-weight:600;"' : '';
      return `<a href="${prefix}${t.slug}"${active}><span>${t.name}</span><span class="cat">${t.cat}</span></a>`;
    }).join('');

    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="${prefix}index.html">
          <span class="brand-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          </span>
          <span>QuickTools</span>
        </a>
        <nav class="nav-links">
          <a href="${prefix}tools/json-csv.html">JSON/CSV</a>
          <a href="${prefix}tools/regex-tester.html">Regex</a>
          <a href="${prefix}tools/image-optimizer.html">Image</a>
          <a href="${prefix}tools/jwt-decoder.html">JWT</a>
          <div class="nav-dropdown">
            <button type="button" class="nav-dropdown-btn" id="qt-all-btn">All 12 Tools ▾</button>
            <div class="nav-menu" id="qt-all-menu">${menuItems}</div>
          </div>
          <a class="nav-pro" href="${prefix}pro-bundle.html">Offline Pack</a>
          <button class="theme-btn" type="button" onclick="qtToggleTheme()" title="Toggle light/dark theme">Theme</button>
        </nav>
      </div>
    `;

    const btn = document.getElementById('qt-all-btn');
    const menu = document.getElementById('qt-all-menu');
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('open');
      });
      document.addEventListener('click', () => menu.classList.remove('open'));
    }
  }
})();
