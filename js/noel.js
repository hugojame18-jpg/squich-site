/* Thème Noël : actif du 1er décembre au 6 janvier (désactivable avec ?noel=off, forçable avec ?noel=on). */
(function () {
  var q = new URLSearchParams(location.search).get('noel');
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var season = m === 11 || (m === 0 && d <= 6);
  if (q === 'off' || (!season && q !== 'on')) return;
  var root = document.documentElement;
  root.classList.add('noel');

  var snowOn = true;
  try { snowOn = localStorage.getItem('noel-snow') !== 'off'; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) snowOn = false;

  function init() {
    var cv = document.createElement('canvas');
    cv.id = 'noel-snow'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W, H, flakes = [], raf = 0;
    function size() {
      var r = window.devicePixelRatio || 1;
      W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; cv.r = r;
    }
    function make(top) {
      var r = cv.r || 1;
      return { x: Math.random() * W, y: top ? -10 : Math.random() * H,
               s: (1.2 + Math.random() * 3) * r, v: (.4 + Math.random() * 1.1) * r,
               p: Math.random() * 6.28, w: .3 + Math.random() * .8 };
    }
    function fill() {
      var n = Math.min(120, Math.round(innerWidth / 14));
      flakes = []; for (var i = 0; i < n; i++) flakes.push(make(false));
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.shadowColor = 'rgba(120,150,190,.55)'; ctx.shadowBlur = 4;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * f.w;
        if (f.y > H + 10) flakes[i] = make(true);
        ctx.beginPath(); ctx.arc(f.x, f.y, f.s, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf) raf = requestAnimationFrame(tick); }
    function stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); }
    size(); fill();
    addEventListener('resize', function () { size(); fill(); });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (snowOn && start()); });

    var b = document.createElement('button');
    b.className = 'noel-toggle'; b.type = 'button';
    b.setAttribute('aria-label', 'Activer ou couper la neige');
    b.textContent = '❄️';
    function paint() { b.setAttribute('aria-pressed', snowOn); cv.style.display = snowOn ? '' : 'none'; snowOn ? start() : stop(); }
    b.onclick = function () { snowOn = !snowOn; try { localStorage.setItem('noel-snow', snowOn ? 'on' : 'off'); } catch (e) {} paint(); };
    document.body.appendChild(b);
    paint();
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
