(function () {
  var b = document.querySelector('.burger');
  var m = document.querySelector('.menu');
  if (!b || !m) return;
  b.addEventListener('click', function () {
    var open = m.classList.toggle('abierto');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  m.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { m.classList.remove('abierto'); b.setAttribute('aria-expanded', 'false'); }
  });
})();
