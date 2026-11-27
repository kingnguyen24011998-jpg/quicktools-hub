(function () {
  const saved = localStorage.getItem('qt_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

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
})();
