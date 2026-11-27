(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var sections = links
    .map(function (a) {
      var id = a.getAttribute('href').replace('#', '');
      return document.getElementById(id);
    })
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  var map = {};
  links.forEach(function (a) {
    map[a.getAttribute('href').replace('#', '')] = a;
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('active'); });
      var active = map[entry.target.id];
      if (active) active.classList.add('active');
    });
  }, {
    rootMargin: '-10% 0px -75% 0px',
    threshold: 0
  });

  sections.forEach(function (s) { observer.observe(s); });
})();
