// Tiny, optional enhancements. The site works without JavaScript.
(function () {
  var isRoot = document.body.classList.contains('root');
  if (isRoot && window.__LANGS && location.search.indexOf('choose') < 0) {
    var have = window.__LANGS, pref = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    var pick = null;
    for (var i = 0; i < pref.length && !pick; i++) {
      var p = String(pref[i]).toLowerCase();
      if (p.indexOf('zh') === 0) pick = 'zh-CN';
      else if (p.indexOf('pt') === 0) pick = 'pt-BR';
      else { var base = p.split('-')[0]; if (have.indexOf(base) > -1) pick = base; }
      if (pick && have.indexOf(pick) < 0) pick = null;
    }
    location.replace((pick || 'en') + '/');
    return;
  }
  if (window.matchMedia && matchMedia('(max-width: 56rem)').matches) { document.querySelectorAll('.toc details').forEach(function (d) { d.removeAttribute('open'); }); }
  // highlight the current section in the report's contents list
  var toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    var links = {};
    toc.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var heads = Array.prototype.slice.call(document.querySelectorAll('.prose h2[id], .prose h3[id]'));
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          links[e.target.id].setAttribute('aria-current', 'location');
        }
      });
    }, { rootMargin: '0px 0px -75% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }
})();
