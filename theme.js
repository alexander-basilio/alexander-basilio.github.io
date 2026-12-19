(function () {
  try {
    document.documentElement.dataset.theme =
      localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
  if (document.documentElement.dataset.theme === 'dark') {
    var bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.setAttribute('content', '#070B14');
  }
})();
