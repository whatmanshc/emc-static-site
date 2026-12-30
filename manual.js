(function () {
  var secs = Array.prototype.slice.call(document.querySelectorAll('main section[id^="s"]'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.g-dot'));
  function upd() {
    var idx = 0;
    secs.forEach(function (s, i) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.45) idx = i;
    });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); });
  }
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd);
  upd();
})();
