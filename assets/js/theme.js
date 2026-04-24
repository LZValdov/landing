(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('author-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (stored === 'light') {
    root.classList.remove('dark');
  } else if (stored === 'dark' || (!stored && prefersDark)) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      root.classList.toggle('dark');
      localStorage.setItem('author-theme', root.classList.contains('dark') ? 'dark' : 'light');
    });
  }
})();
