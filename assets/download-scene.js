/* İndirme sayfası sahnesi: kağıt raf, iki ürün, Lina ve gezen tarama ışını.
   Çizimler tanıtım sayfasıyla aynı rig'den (marketing/rig/) üretilir. */
(function () {
  "use strict";
  var K = window.Kolaj, Lina = window.Lina, Sakin = window.Sakin;
  var svg = document.getElementById("sceneSvg"), beam = document.getElementById("beam"), bubble = document.getElementById("bubble");
  if (!K || !Lina || !Sakin || !svg) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("rigDefs").innerHTML = K.DEFS;

  var FLOOR = 220, LX = 210;
  var ZIPLA = [
    { sq: 0.84, goz: "kisik", agiz: "kapali" }, { sq: 0.8, goz: "kisik", agiz: "kapali" },
    { sq: 1.16, lift: 42, goz: "acik", agiz: "kucuk" }, { sq: 1.06, lift: 80, goz: "acik", agiz: "gulus" },
    { sq: 1.0, lift: 96, goz: "mutlu", agiz: "gulus" }, { sq: 1.04, lift: 74, goz: "acik", agiz: "gulus" },
    { sq: 1.12, lift: 34, goz: "acik", agiz: "yuvarlak" }, { sq: 0.78, goz: "kapali", agiz: "gulus" },
    { sq: 1.06, goz: "mutlu", agiz: "gulus" }, { sq: 1.0, goz: "mutlu", agiz: "gulus" }
  ];

  var plank =
    K.piece("d-plank", [[14, FLOOR - 3], [406, FLOOR - 6], [408, FLOOR + 22], [12, FLOOR + 25]], "#C79A6B", 2, { seg: 12, amt: 0.8 }) +
    K.piece("d-plank-edge", [[14, FLOOR + 13], [407, FLOOR + 11], [408, FLOOR + 24], [12, FLOOR + 26]], "#A97C50", 0, { seg: 12, amt: 0.5 }) +
    K.piece("d-plank-hi", [[18, FLOOR - 1], [402, FLOOR - 4], [402, FLOOR + 1], [18, FLOOR + 3]], "#E0B887", 0, { seg: 14, amt: 0.3 });
  var NS = "http://www.w3.org/2000/svg";
  svg.innerHTML = plank;
  var gL = document.createElementNS(NS, "g"), gR = document.createElementNS(NS, "g"), gLina = document.createElementNS(NS, "g");
  svg.appendChild(gL); svg.appendChild(gR); svg.appendChild(gLina);

  var prods = [
    { g: gL, st: { tur: "kutu", id: "d-kutu", x: 92, y: FLOOR, s: 0.62, resim: "mandalina" }, key: "", hit: -1e9 },
    { g: gR, st: { tur: "kavanoz", id: "d-kav", x: 330, y: FLOOR, s: 0.72, renk: "#E9B66A", yan: "#B5532A" }, key: "", hit: -1e9 }
  ];
  function drawProd(p, surprised) {
    var st = {}; for (var k in p.st) st[k] = p.st[k];
    st.goz = surprised ? "saskin" : "acik"; st.agiz = surprised ? "yuvarlak" : "kapali";
    var key = JSON.stringify(st);
    if (key === p.key) return;
    p.key = key; p.g.innerHTML = Sakin.svg(st);
  }
  prods.forEach(function (p) { drawProd(p, false); });

  var last = "", jumpAt = -1, nextBlink = 0, blinkUntil = 0;
  function drawLina(now, over) {
    var s = { x: LX, y: FLOOR, s: 0.74, goz: "acik", agiz: "kapali" };
    for (var k in over) s[k] = over[k];
    if (jumpAt >= 0) {
      var i = Math.floor((now - jumpAt) / 100);
      if (i >= ZIPLA.length) jumpAt = -1; else for (var j in ZIPLA[i]) s[j] = ZIPLA[i][j];
    } else if (!reduce) {
      if (now > nextBlink) { blinkUntil = now + 130; nextBlink = now + 2400 + Math.random() * 3000; }
      if (now < blinkUntil) s.goz = "kapali";
    }
    var key = JSON.stringify(s);
    if (key === last) return;
    last = key; gLina.innerHTML = Lina.svg(s);
  }

  var bubbleTimer = null;
  function say(msg) {
    if (!bubble) return;
    bubble.textContent = msg;
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { bubble.classList.remove("show"); }, 4200);
  }
  function jump() { jumpAt = performance.now(); }

  // sıradaki istekleri işle, sonra gerçek fonksiyonları bağla
  var api = window.__linaScene || { q: [] };
  var queue = api.q || [];
  window.__linaScene = { jump: jump, say: say, q: [] };
  queue.forEach(function (c) { if (c[0] === "jump") jump(); else say(c[1]); });

  if (reduce) { drawLina(performance.now(), { goz: "mutlu", agiz: "gulus" }); return; }

  var W = beam.parentElement.clientWidth;
  window.addEventListener("resize", function () { W = beam.parentElement.clientWidth; });
  function smooth(t) { return t * t * (3 - 2 * t); }
  function frame(now) {
    if (!document.hidden) {
      var ph = (now / 1000 % 5.5) / 5.5;
      var u = ph < 0.5 ? smooth(ph * 2) : 1 - smooth((ph - 0.5) * 2);
      var bx = 30 + u * 360;
      beam.style.transform = "translate3d(" + (bx / 420 * W).toFixed(1) + "px,0,0)";
      prods.forEach(function (p) {
        if (Math.abs(bx - p.st.x) < 34) p.hit = now;
        drawProd(p, now - p.hit < 380);
      });
      var look = [Math.max(-1, Math.min(1, (bx - LX) / 160)) * 0.8, -0.15];
      drawLina(now, { look: look });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
