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
  // Christmas look (styles/christmas.css): December 1 to January 6.
  var today = new Date();
  if (today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() < 7)) {
    document.documentElement.dataset.season = 'christmas';
  }
})();
