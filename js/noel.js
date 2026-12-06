/* Thème Noël : actif du 1er décembre au 6 janvier (?noel=off pour couper, ?noel=on pour forcer). */
(function () {
  var q = new URLSearchParams(location.search).get('noel');
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var season = m === 11 || (m === 0 && d <= 6);
  if (q === 'off' || (!season && q !== 'on')) return;
  document.documentElement.classList.add('noel');

  var snowOn = true;
  try { snowOn = localStorage.getItem('noel-snow') !== 'off'; } catch (e) {}
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) snowOn = false;

  var BALL = ['#C8102E', '#F2C14E', '#3B82F6', '#FFFFFF', '#E86AA8'];

  /* ---------- Briques SVG ---------- */
  function tree(seed) {
    var o = '', pts = [[50,44],[38,62],[62,66],[28,92],[52,88],[74,94],[18,118],[42,114],[64,116],[84,120]];
    for (var i = 0; i < pts.length; i++)
      o += '<circle class="tw" style="animation-delay:' + ((i * 0.37 + seed) % 2.2).toFixed(2) + 's" cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="4" fill="' + BALL[(i + seed) % BALL.length] + '"/>';
    return '<svg class="noel-tree" viewBox="0 0 100 150" aria-hidden="true">' +
      '<rect x="44" y="128" width="12" height="20" rx="2" fill="#7A4A2B"/>' +
      '<path d="M50 14 78 58H22z" fill="#2E9E5B"/><path d="M50 36 86 94H14z" fill="#1E7A45"/><path d="M50 62 94 132H6z" fill="#176B3A"/>' +
      '<path d="M50 14 59 28Q50 33 41 28z" fill="#fff"/><path d="M34 70 50 66 66 70 72 82 50 76 28 82z" fill="#fff" opacity=".9"/>' +
      '<path d="M22 112 50 104 78 112 88 126 50 118 12 126z" fill="#fff" opacity=".9"/>' + o +
      '<path class="star" d="M50 0l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="#F2C14E"/></svg>';
  }
  function pine(c) { /* petit sapin simple pour la forêt */
    return '<svg class="noel-pine" viewBox="0 0 60 90" aria-hidden="true"><rect x="26" y="74" width="8" height="14" fill="#7A4A2B"/>' +
      '<path d="M30 4 48 34H12z" fill="' + c + '"/><path d="M30 22 54 60H6z" fill="' + c + '"/><path d="M30 42 58 80H2z" fill="' + c + '"/>' +
      '<path d="M30 4 36 14Q30 17 24 14zM30 22 38 34Q30 38 22 34zM30 42 40 56Q30 61 20 56z" fill="#fff"/></svg>';
  }
  function gift(c1, c2, w) {
    return '<svg class="noel-gift" style="width:' + w + 'px" viewBox="0 0 60 60" aria-hidden="true"><rect x="6" y="22" width="48" height="34" rx="3" fill="' + c1 + '"/>' +
      '<rect x="3" y="14" width="54" height="12" rx="3" fill="' + c1 + '"/><rect x="3" y="14" width="54" height="12" rx="3" fill="#000" opacity=".12"/>' +
      '<rect x="26" y="14" width="8" height="42" fill="' + c2 + '"/><rect x="3" y="17" width="54" height="6" fill="' + c2 + '" opacity=".0"/>' +
      '<path d="M30 14C20 2 8 6 14 13c4 4 12 1 16 1zM30 14c10-12 22-8 16-1-4 4-12 1-16 1z" fill="' + c2 + '"/></svg>';
  }
  function bauble(c, size, stringLen) {
    return '<svg class="noel-bauble" style="height:' + (stringLen + size) + 'px;width:' + size + 'px" viewBox="0 0 40 ' + (stringLen * 40 / size + 40) + '" aria-hidden="true">' +
      '<line x1="20" y1="0" x2="20" y2="' + (stringLen * 40 / size) + '" stroke="#bbb" stroke-width="1.4"/>' +
      '<g transform="translate(0 ' + (stringLen * 40 / size) + ')"><rect x="15" y="0" width="10" height="6" rx="1.5" fill="#F2C14E"/>' +
      '<circle cx="20" cy="22" r="16" fill="' + c + '"/><path d="M8 20q12 10 24 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>' +
      '<ellipse cx="14" cy="15" rx="4" ry="6" fill="#fff" opacity=".35" transform="rotate(25 14 15)"/></g></svg>';
  }
  var DRIFT = '<svg class="noel-drift" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V22Q60 2 130 18T270 14T410 20T550 10T690 20T830 12T970 20T1110 10T1200 18V40z" fill="#fff"/></svg>';

  function el(cls, html, parent, pos) {
    var e = document.createElement('div');
    e.className = cls; e.setAttribute('aria-hidden', 'true'); e.innerHTML = html;
    if (pos === 'first') parent.insertBefore(e, parent.firstChild); else parent.appendChild(e);
    return e;
  }

  function decorate() {
    var hero = document.getElementById('hero');
    var header = document.getElementById('header');
    var xmas = document.getElementById('avent');
    var footer = document.querySelector('.footer');

    /* boules suspendues sous la guirlande */
    if (header) {
      var h = "", cfg = [[3,0,20,8],[12,2,22,12],[30,3,18,6],[44,1,22,10],[58,4,18,8],[72,0,22,12],[86,2,18,7],[95,3,22,10]];
      cfg.forEach(function (c, i) {
        h += '<span class="hang" style="left:' + c[0] + '%;animation-delay:-' + (c[1] * .7) + 's">' + bauble(BALL[i % BALL.length], c[2], c[3]) + '</span>';
      });
      el('noel-hang', h, header);
    }

    /* forêt enneigée au bas du hero */
    if (hero) {
      var cols = ['#1E7A45', '#2E9E5B', '#176B3A', '#2A8A52'], f = '';
      for (var i = 0; i < 14; i++) {
        f += '<span class="p" style="left:' + (i * 7.4 - 1 + (i % 3)) + '%;--s:' + (0.7 + ((i * 37) % 6) / 10).toFixed(2) + '">' + pine(cols[i % 4]) + '</span>';
      }
      el('noel-forest', f + '<i></i>', hero);
    }

    /* grands sapins décorés dans la section Avent */
    if (xmas) {
      el('noel-xtree noel-xtree-l', tree(1), xmas);
      el('noel-xtree noel-xtree-r', tree(3), xmas);
      el('noel-gifts', gift('#C8102E', '#F2C14E', 54) + gift('#F2C14E', '#C8102E', 44) + gift('#fff', '#C8102E', 38), xmas);
    }

    /* pied de page : congère, sapins, cadeaux */
    if (footer) {
      el('noel-drift-wrap', DRIFT, footer, 'first');
      el('noel-footscene',
        tree(0) + gift('#C8102E', '#F2C14E', 52) + gift('#2E9E5B', '#fff', 40) + tree(2) +
        gift('#F2C14E', '#C8102E', 46) + gift('#3B82F6', '#fff', 38) + tree(4) + gift('#fff', '#C8102E', 44) + tree(1), footer);
    }
  }

  function snow() {
    var cv = document.createElement('canvas');
    cv.id = 'noel-snow'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W, H, flakes = [], raf = 0;
    function size() { var r = window.devicePixelRatio || 1; W = cv.width = innerWidth * r; H = cv.height = innerHeight * r; cv.r = r; }
    function make(top) {
      var r = cv.r || 1;
      return { x: Math.random() * W, y: top ? -10 : Math.random() * H, s: (1.2 + Math.random() * 3) * r,
               v: (.4 + Math.random() * 1.1) * r, p: Math.random() * 6.28, w: .3 + Math.random() * .8 };
    }
    function fill() { var n = Math.min(120, Math.round(innerWidth / 14)); flakes = []; for (var i = 0; i < n; i++) flakes.push(make(false)); }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.shadowColor = 'rgba(120,150,190,.55)'; ctx.shadowBlur = 4;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i]; f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * f.w;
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
    b.setAttribute('aria-label', 'Activer ou couper la neige'); b.textContent = '❄️';
    function paint() { b.setAttribute('aria-pressed', snowOn); cv.style.display = snowOn ? '' : 'none'; snowOn ? start() : stop(); }
    b.onclick = function () { snowOn = !snowOn; try { localStorage.setItem('noel-snow', snowOn ? 'on' : 'off'); } catch (e) {} paint(); };
    document.body.appendChild(b);
    paint();
  }

  function init() { decorate(); snow(); }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
