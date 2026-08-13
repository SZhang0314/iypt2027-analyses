// 中英文切换
(function () {
  var KEY = 'iypt-lang';
  var current = localStorage.getItem(KEY) || 'zh';
  document.documentElement.setAttribute('lang', current);

  function apply(lang) {
    document.querySelectorAll('[data-zh][data-en]').forEach(function (el) {
      el.innerHTML = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-zh');
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    document.documentElement.setAttribute('lang', lang);
  }

  apply(current);

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      localStorage.setItem(KEY, b.getAttribute('data-lang'));
      apply(b.getAttribute('data-lang'));
    });
  });
})();