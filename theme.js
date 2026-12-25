(function () {
  var root = document.documentElement;
  var storedTheme = null;

  try {
    storedTheme = localStorage.getItem('site-theme');
  } catch (error) {
    storedTheme = null;
  }

  var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var theme = storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : (mediaQuery.matches ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);

  var style = document.createElement('style');
  style.id = 'site-theme-style';
  style.textContent = `
    :root[data-theme="light"] {
      color-scheme: light;
      --site-bg: #f4fbff;
      --site-panel: #ffffff;
      --site-text: #17324d;
      --site-accent: #0077a8;
      --site-border: #a6d9ea;
    }
    :root[data-theme="dark"] { color-scheme: dark; }
    :root[data-theme="light"] body {
      background: var(--site-bg) !important;
      color: var(--site-text) !important;
    }
    :root[data-theme="light"] h1,
    :root[data-theme="light"] h2,
    :root[data-theme="light"] h3,
    :root[data-theme="light"] h4,
    :root[data-theme="light"] p,
    :root[data-theme="light"] li,
    :root[data-theme="light"] td,
    :root[data-theme="light"] th,
    :root[data-theme="light"] label {
      color: var(--site-text) !important;
    }
    :root[data-theme="light"] a { color: var(--site-accent) !important; }
    :root[data-theme="light"] header nav,
    :root[data-theme="light"] nav,
    :root[data-theme="light"] .topnav,
    :root[data-theme="light"] footer,
    :root[data-theme="light"] .footer {
      background: linear-gradient(90deg, #dff4fb 0%, #aee4f3 100%) !important;
      border-color: var(--site-border) !important;
      box-shadow: 0 4px 24px #0077a822, 0 1px 0 #0077a8 inset !important;
    }
    :root[data-theme="light"] nav a,
    :root[data-theme="light"] .topnav a,
    :root[data-theme="light"] footer a,
    :root[data-theme="light"] .footer a,
    :root[data-theme="light"] footer span,
    :root[data-theme="light"] .footer span {
      color: var(--site-accent) !important;
      text-shadow: none !important;
    }
    :root[data-theme="light"] table,
    :root[data-theme="light"] .wordle-shell,
    :root[data-theme="light"] .modal-content,
    :root[data-theme="light"] [class*="card"],
    :root[data-theme="light"] [class*="panel"],
    :root[data-theme="light"] [class*="box"] {
      background-color: var(--site-panel) !important;
      color: var(--site-text) !important;
      border-color: var(--site-border) !important;
    }
    #site-theme-toggle {
      position: fixed;
      right: 18px;
      bottom: 74px;
      z-index: 1000;
      width: 48px;
      height: 48px;
      padding: 0;
      border: 1px solid #00f7ff88;
      border-radius: 50%;
      background: #003366;
      color: #fff;
      box-shadow: 0 4px 18px #00336655;
      font-size: 21px;
      line-height: 48px;
      text-align: center;
      cursor: pointer;
    }
    :root[data-theme="light"] #site-theme-toggle {
      border-color: #0077a8;
      background: #ffffff;
      color: #0077a8;
      box-shadow: 0 4px 18px #0077a833;
    }
    #site-theme-toggle:focus-visible {
      outline: 3px solid #ffcc00;
      outline-offset: 3px;
    }
    @media (max-width: 480px) {
      #site-theme-toggle { right: 12px; bottom: 68px; }
    }
  `;
  document.head.appendChild(style);

  function setTheme(nextTheme) {
    root.setAttribute('data-theme', nextTheme);
    try {
      localStorage.setItem('site-theme', nextTheme);
    } catch (error) {}

    var button = document.getElementById('site-theme-toggle');
    if (button) {
      var isLight = nextTheme === 'light';
      button.textContent = isLight ? '☾' : '☀';
      button.setAttribute('aria-label', isLight ? 'ダークテーマに切り替え' : 'ライトテーマに切り替え');
      button.setAttribute('title', isLight ? 'ダークテーマ' : 'ライトテーマ');
      button.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    }
  }

  function createButton() {
    if (document.getElementById('site-theme-toggle') || !document.body) return;

    var button = document.createElement('button');
    button.id = 'site-theme-toggle';
    button.type = 'button';
    button.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
    document.body.appendChild(button);
    setTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  }

  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', function (event) {
      var savedTheme = null;
      try {
        savedTheme = localStorage.getItem('site-theme');
      } catch (error) {}

      if (savedTheme !== 'light' && savedTheme !== 'dark') {
        setTheme(event.matches ? 'dark' : 'light');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createButton);
  } else {
    createButton();
  }
})();
