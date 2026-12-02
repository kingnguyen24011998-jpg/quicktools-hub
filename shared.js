(function () {
  const saved = localStorage.getItem('qt_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  const TOOLS = [
    { slug: 'tools/agents-md-generator.html', name: 'AGENTS.md / CLAUDE.md Builder', cat: 'AI Agent', kw: 'agents.md claude.md cursor rules copilot antigravity' },
    { slug: 'tools/mcp-config-builder.html', name: 'MCP Config Builder (mcp.json)', cat: 'AI Agent', kw: 'mcp model context protocol server json cursor claude' },
    { slug: 'tools/llms-txt-generator.html', name: 'llms.txt Sitemap Generator', cat: 'AI SEO', kw: 'llms.txt ai documentation crawl geo perplexity chatgpt' },
    { slug: 'tools/llm-cost-calculator.html', name: 'LLM Token & Cost Calculator', cat: 'AI Cost', kw: 'llm token pricing calculator openai claude gemini deepseek groq' },
    { slug: 'tools/json-csv.html', name: 'JSON ↔ CSV Studio', cat: 'Data', kw: 'json csv format minify validate' },
    { slug: 'tools/regex-tester.html', name: 'Regex Tester & Highlighter', cat: 'Dev', kw: 'regex match groups pattern' },
    { slug: 'tools/sql-formatter.html', name: 'SQL Query Formatter', cat: 'Dev', kw: 'sql format beautify select join' },
    { slug: 'tools/cron-parser.html', name: 'Cron Expression Parser', cat: 'Dev', kw: 'cron schedule next run' },
    { slug: 'tools/jwt-decoder.html', name: 'JWT Token Inspector', cat: 'Security', kw: 'jwt auth decode header payload expiry' },
    { slug: 'tools/utm-builder.html', name: 'URL Parser & UTM Builder', cat: 'Web', kw: 'url query params utm campaign link' },
    { slug: 'tools/image-optimizer.html', name: 'Image Compressor & WebP', cat: 'Media', kw: 'image resize webp png jpg compress' },
    { slug: 'tools/base64-url.html', name: 'Base64 & URL Codec', cat: 'Encoding', kw: 'base64 url encode decode utf8' },
    { slug: 'tools/timestamp-converter.html', name: 'Unix Timestamp Converter', cat: 'Time', kw: 'epoch unix date iso utc' },
    { slug: 'tools/qr-generator.html', name: 'QR & WiFi QR Generator', cat: 'Utility', kw: 'qr code wifi png' },
    { slug: 'tools/markdown-html.html', name: 'Markdown ↔ HTML Studio', cat: 'Docs', kw: 'markdown html preview export' },
    { slug: 'tools/security-gen.html', name: 'Password, UUID & SHA-256', cat: 'Security', kw: 'password uuid v4 sha256 crypto hash' },
    { slug: 'tools/text-diff.html', name: 'Text Diff & Word Counter', cat: 'Text', kw: 'diff compare lines words' },
    { slug: 'tools/color-converter.html', name: 'HEX ↔ RGB ↔ HSL Color', cat: 'CSS', kw: 'color picker hex rgb hsl' }
  ];

  const isSubPage = /\/(tools|guides)\//.test(window.location.pathname);
  const prefix = isSubPage ? '../' : '';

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
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window._qtToastTimer);
    window._qtToastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  };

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
          <span class="brand-mark" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
          </span>
          <span>QuickTools</span>
          <span class="brand-tag">AI + Dev</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <button type="button" class="cmdk-trigger" id="qt-cmdk-btn" aria-label="Jump to any tool (Ctrl+K)">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <span class="hide-mobile">Jump</span>
            <kbd>Ctrl K</kbd>
          </button>
          <a class="hide-mobile" href="${prefix}tools/agents-md-generator.html">AGENTS.md</a>
          <a class="hide-mobile" href="${prefix}tools/mcp-config-builder.html">MCP</a>
          <a class="hide-mobile" href="${prefix}tools/llm-cost-calculator.html">LLM Cost</a>
          <div class="nav-dropdown">
            <button type="button" class="nav-dropdown-btn" id="qt-all-btn" aria-expanded="false">All 18 Tools ▾</button>
            <div class="nav-menu" id="qt-all-menu">${menuItems}</div>
          </div>
          <a class="nav-pro" href="${prefix}pro-bundle.html">AI &amp; Dev Kit ($9)</a>
          <button class="theme-btn" type="button" onclick="qtToggleTheme()" aria-label="Toggle color theme">Theme</button>
        </nav>
      </div>
    `;

    const btn = document.getElementById('qt-all-btn');
    const menu = document.getElementById('qt-all-menu');
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', () => {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }

  const cmdk = document.createElement('div');
  cmdk.className = 'cmdk-backdrop';
  cmdk.id = 'qt-cmdk';
  cmdk.innerHTML = `
    <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="Quick tool launcher">
      <input type="text" class="cmdk-input" id="qt-cmdk-input" placeholder="Jump to any of 18 tools (AGENTS.md, MCP, llms.txt, LLM cost, JSON, SQL)..." autocomplete="off" />
      <div class="cmdk-list" id="qt-cmdk-list"></div>
    </div>
  `;
  document.body.appendChild(cmdk);

  const cmdkInput = document.getElementById('qt-cmdk-input');
  const cmdkList = document.getElementById('qt-cmdk-list');
  let activeIdx = 0;
  let filtered = TOOLS.slice();

  function renderCmdk() {
    const q = cmdkInput.value.trim().toLowerCase();
    filtered = TOOLS.filter(t => !q || (t.name + ' ' + t.cat + ' ' + t.kw).toLowerCase().includes(q));
    if (activeIdx >= filtered.length) activeIdx = 0;
    cmdkList.innerHTML = filtered.map((t, i) => `
      <a href="${prefix}${t.slug}" class="cmdk-item${i === activeIdx ? ' active' : ''}">
        <span>${t.name}</span>
        <span class="cat">${t.cat}</span>
      </a>
    `).join('') || '<div style="padding:14px;color:var(--muted);font-size:0.86rem;">No matching tools.</div>';
  }

  function openCmdk() {
    cmdk.classList.add('open');
    cmdkInput.value = '';
    activeIdx = 0;
    renderCmdk();
    setTimeout(() => cmdkInput.focus(), 10);
  }

  function closeCmdk() {
    cmdk.classList.remove('open');
  }

  const cmdkBtn = document.getElementById('qt-cmdk-btn');
  if (cmdkBtn) cmdkBtn.addEventListener('click', openCmdk);
  cmdk.addEventListener('click', (e) => { if (e.target === cmdk) closeCmdk(); });
  cmdkInput.addEventListener('input', () => { activeIdx = 0; renderCmdk(); });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdk.classList.contains('open') ? closeCmdk() : openCmdk();
    } else if (e.key === 'Escape' && cmdk.classList.contains('open')) {
      closeCmdk();
    } else if (cmdk.classList.contains('open')) {
      if (e.key === 'ArrowDown') { e.preventDefault(); activeIdx = Math.min(filtered.length - 1, activeIdx + 1); renderCmdk(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); activeIdx = Math.max(0, activeIdx - 1); renderCmdk(); }
      else if (e.key === 'Enter' && filtered[activeIdx]) { window.location.href = prefix + filtered[activeIdx].slug; }
    }
  });
})();
