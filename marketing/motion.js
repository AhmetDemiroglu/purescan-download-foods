/* PureScan Foods tanıtım sayfası hareketleri.
   Çizimler filmlerdeki kağıt kolaj rig'inden (rig/kolaj.js, lina.js, sakin.js) canlı üretilir.
   1) Arka plan: kaydırmayla farklı hızlarda süzülen kağıt parçaları (canvas).
   2) Kahraman alanı: raf dioraması, gezen tarama ışını, ürün etiketleri, ışını izleyen Lina.
   3) Raf turu: dikey kaydırma rafı yatay kaydırır, Lina gerçek yuvarlanma açısıyla ilerler.
   4) Kavanoz, karşılaştırma çubukları, Lina'nın çarkı, köşedeki Lina.
   Azaltılmış harekette döngüler çalışmaz, her şey son haliyle durur. */
(function () {
  "use strict";

  const K = window.Kolaj, Lina = window.Lina, Sakin = window.Sakin;
  if (!K || !Lina || !Sakin) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);
  const T = () => (window.I18N && window.I18N[window.__psLang || "tr"]) || {};

  // Gölge süzgeçleri tek yerde
  const defs = $("#rigDefs");
  if (defs) defs.innerHTML = K.DEFS;

  // Lina zıplama kareleri (filmdeki paftayla aynı; ~10 fps)
  const ZIPLA = [
    { sq: 0.84, goz: "kisik", agiz: "kapali" },
    { sq: 0.8, goz: "kisik", agiz: "kapali" },
    { sq: 1.16, lift: 42, goz: "acik", agiz: "kucuk" },
    { sq: 1.06, lift: 80, goz: "acik", agiz: "gulus" },
    { sq: 1.0, lift: 96, goz: "mutlu", agiz: "gulus" },
    { sq: 1.04, lift: 74, goz: "acik", agiz: "gulus" },
    { sq: 1.12, lift: 34, goz: "acik", agiz: "yuvarlak" },
    { sq: 0.78, goz: "kapali", agiz: "gulus" },
    { sq: 1.06, goz: "mutlu", agiz: "gulus" },
    { sq: 1.0, goz: "mutlu", agiz: "gulus" },
  ];
  const LINA_VB = "-170 -420 340 440";
  $$("svg").forEach((svg) => {
    if (svg.querySelector("#tourLinaG, #wheelLinaG, #ctaLinaG, #cornerLinaG")) svg.setAttribute("viewBox", LINA_VB);
  });

  /* Lina örneği: kendi durumunu tutar, yalnız değişince yeniden çizer. */
  /* Sayısal alanları yuvarlar: küçük titreşimler yeniden çizim tetiklemesin. */
  function quant(s) {
    if (s.look) s.look = [Math.round(s.look[0] * 10) / 10, Math.round(s.look[1] * 10) / 10];
    if (s.rot != null) s.rot = Math.round(s.rot);
    if (s.sq != null) s.sq = Math.round(s.sq * 100) / 100;
    return s;
  }
  function makeLina(g, base, fps) {
    let last = "", lastAt = 0;
    const gap = 1000 / (fps || 15);
    const st = Object.assign({ x: 0, y: 0, s: 1, golge: 1 }, base);
    let jumpAt = -1, blinkUntil = 0, nextBlink = performance.now() + 1500 + Math.random() * 2500;
    return {
      st,
      jump(now) { jumpAt = now; },
      get jumping() { return jumpAt >= 0; },
      draw(now, over) {
        const s = Object.assign({}, st, over || {});
        if (jumpAt >= 0) {
          const i = Math.floor((now - jumpAt) / 100);
          if (i >= ZIPLA.length) jumpAt = -1;
          else Object.assign(s, ZIPLA[i]);
        } else if (!reduce) {
          if (now > nextBlink) { blinkUntil = now + 130; nextBlink = now + 2600 + Math.random() * 3200; }
          if (now < blinkUntil && s.goz !== "mutlu") s.goz = "kapali";
        }
        quant(s);
        const key = JSON.stringify(s);
        if (key === last) return;
        if (jumpAt < 0 && now - lastAt < gap && last) return; // kare sınırı (film temposu)
        last = key;
        lastAt = now;
        g.innerHTML = Lina.svg(s);
      },
    };
  }

  /* Görünürlük takibi: ekranda olmayan bölüm çizilmez. */
  const visible = new WeakMap();
  const vio = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => visible.set(e.target, e.isIntersecting)), { rootMargin: "120px 0px" })
    : null;
  const watch = (el) => { if (!el) return; visible.set(el, true); if (vio) vio.observe(el); };
  const isVis = (el) => !!el && visible.get(el) !== false;

  /* =====================================================================
     1) ARKA PLAN: kağıt parçaları
     ===================================================================== */
  const paper = (function () {
    const cv = $("#paper");
    if (!cv) return null;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, pieces = [], sprites = [];
    const mobile = () => window.innerWidth < 760;

    function sprite(draw, w, h) {
      const c = document.createElement("canvas");
      const pad = 14, sc = 2;
      c.width = (w + pad * 2) * sc;
      c.height = (h + pad * 2) * sc;
      const x = c.getContext("2d");
      x.scale(sc, sc);
      x.translate(pad, pad);
      x.shadowColor = "rgba(60,30,10,.22)";
      x.shadowOffsetX = 1.6;
      x.shadowOffsetY = 2.6;
      x.shadowBlur = 4;
      draw(x);
      return { c, w: w + pad * 2, h: h + pad * 2 };
    }
    // kesik kenarlı çokgen (kolaj kesimi gibi hafif düzensiz)
    function jag(x, pts, fill) {
      x.fillStyle = fill;
      x.beginPath();
      pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
      x.closePath();
      x.fill();
    }
    const blob = (cx, cy, r, n, j, seed) => {
      let a = seed;
      const rnd = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
      return Array.from({ length: n }, (_, i) => {
        const th = (i / n) * Math.PI * 2;
        const rr = r * (1 - j / 2 + rnd() * j);
        return [cx + Math.cos(th) * rr, cy + Math.sin(th) * rr];
      });
    };

    function build() {
      sprites = [
        // yaprak
        sprite((x) => {
          jag(x, [[0, 30], [8, 10], [26, 0], [44, 4], [36, 22], [18, 32]], "#49B878");
          x.shadowColor = "transparent";
          jag(x, [[4, 28], [40, 6], [41, 8], [6, 30]], "#8ADCA6");
        }, 46, 34),
        // mandalina kabuğu
        sprite((x) => {
          jag(x, blob(20, 16, 16, 18, 0.35, 7), "#F58A1F");
          x.shadowColor = "transparent";
          jag(x, blob(15, 11, 6, 10, 0.4, 3), "#FFAD52");
        }, 40, 34),
        // etiket parçası
        sprite((x) => {
          jag(x, [[0, 2], [58, 0], [60, 34], [2, 36]], "#FFF3DC");
          x.shadowColor = "transparent";
          x.strokeStyle = "#B8A58C";
          x.lineWidth = 1.4;
          for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(8, 9 + i * 7); x.lineTo(52 - (i % 2) * 10, 8.6 + i * 7); x.stroke(); }
        }, 60, 36),
        // E-kodu fişi
        ...["E471", "E330", "E211", "E322"].map((code, k) =>
          sprite((x) => {
            jag(x, [[0, 0], [62, 1], [63, 26], [1, 27]], "#FFF8EE");
            x.shadowColor = "transparent";
            x.fillStyle = ["#F59E0B", "#10B981", "#EF4444", "#10B981"][k];
            x.fillRect(5, 6, 6, 15);
            x.fillStyle = "#2B1B12";
            x.font = "700 13px ui-monospace, SFMono-Regular, Menlo, monospace";
            x.fillText(code, 16, 18.5);
          }, 64, 28)
        ),
        // turuncu konfeti
        sprite((x) => jag(x, blob(8, 8, 7, 9, 0.3, 11), "#F2600C"), 16, 16),
      ];
    }

    function seed() {
      const n = mobile() ? 12 : 24;
      let a = 12345;
      const rnd = () => ((a = (a * 16807) % 2147483647) / 2147483647);
      pieces = Array.from({ length: n }, (_, i) => {
        const depth = [0.18, 0.42, 0.75][i % 3];
        // masaüstünde öndeki parçalar kenar şeritlerinde durur, metnin üstüne binmez;
        // en arka katman soluk ve küçük olduğu için her yere dağılabilir
        let x = rnd();
        if (depth > 0.2) x = x < 0.5 ? x * 0.18 : 0.88 + (x - 0.5) * 0.24;
        return {
          sp: sprites[Math.floor(rnd() * sprites.length)],
          x,
          y: rnd(),
          depth,
          scale: depth === 0.18 ? 0.6 : depth === 0.42 ? 0.85 : 1.1,
          alpha: depth === 0.18 ? (mobile() ? 0.22 : 0.28) : depth === 0.42 ? 0.6 : 0.85,
          rot: rnd() * Math.PI * 2,
          spin: (rnd() - 0.5) * 0.25,
          sway: 6 + rnd() * 14,
          freq: 0.25 + rnd() * 0.35,
          ph: rnd() * 10,
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, mobile() ? 1.5 : 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      seed();
    }

    function draw(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const sy = window.scrollY;
      const span = H + 240;
      for (const p of pieces) {
        const baseY = p.y * span - sy * p.depth * 0.9 - t * 6 * p.depth;
        const y = ((baseY % span) + span) % span - 120;
        const x = p.x * W + Math.sin(t * p.freq + p.ph) * p.sway;
        const r = p.rot + t * p.spin + sy * 0.0012 * (p.depth - 0.4);
        const w = p.sp.w * p.scale, h = p.sp.h * p.scale;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(x, y);
        ctx.rotate(r);
        ctx.drawImage(p.sp.c, -w / 2, -h / 2, w, h);
        ctx.restore();
      }
    }

    build();
    resize();
    window.addEventListener("resize", resize);
    return { draw };
  })();

  /* Toz/grain dokusu: büyük düz alanlarda renk basamaklanmasını kırar. */
  (function grain() {
    const el = $(".grain");
    if (!el) return;
    const c = document.createElement("canvas");
    c.width = c.height = 160;
    const x = c.getContext("2d");
    const img = x.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 120 + Math.random() * 120;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    el.style.backgroundImage = "url(" + c.toDataURL("image/png") + ")";
  })();

  /* =====================================================================
     2) KAHRAMAN: raf dioraması
     ===================================================================== */
  const hero = (function () {
    const stage = $("#heroShelf"), svg = $("#heroSvg"), beam = $("#heroBeam"), tagsEl = $("#heroTags");
    if (!stage || !svg) return null;
    watch(stage);

    const FLOOR = 470;
    const items = [
      { id: "h-kutu", tur: "kutu", x: 120, s: 0.82, code: "E471", risk: "mid" },
      { id: "h-kav", tur: "kavanoz", x: 300, s: 0.9, renk: "#E9B66A", yan: "#B5532A", code: "E330", risk: "ok" },
      { id: "lina", lina: true, x: 470, s: 0.86, code: null, risk: "ok" },
      { id: "h-sise", tur: "sise", x: 640, s: 0.78, code: "E211", risk: "bad" },
      { id: "h-sek", tur: "sekerleme", x: 790, s: 0.72, code: "E129", risk: "bad" },
    ];

    // sabit katmanlar: arka raf gölgeleri, tahta
    const plank =
      K.piece("h-plank", [[10, FLOOR - 4], [890, FLOOR - 8], [892, FLOOR + 30], [8, FLOOR + 34]], "#C79A6B", 2, { seg: 14, amt: 0.9 }) +
      K.piece("h-plank-edge", [[10, FLOOR + 20], [891, FLOOR + 17], [892, FLOOR + 34], [8, FLOOR + 36]], "#A97C50", 0, { seg: 14, amt: 0.6 }) +
      K.piece("h-plank-hi", [[14, FLOOR - 2], [886, FLOOR - 6], [886, FLOOR], [14, FLOOR + 3]], "#E0B887", 0, { seg: 16, amt: 0.4 });
    const groups = items.map(() => document.createElementNS("http://www.w3.org/2000/svg", "g"));
    svg.innerHTML = plank;
    groups.forEach((g) => svg.appendChild(g));

    const linaG = groups[2];
    const lina = makeLina(linaG, { x: 470, y: FLOOR, s: 0.86, goz: "acik", agiz: "kapali" });

    const state = items.map(() => ({ hit: -1e9, key: "" }));
    function drawProduct(i, hit) {
      const it = items[i];
      if (it.lina) return;
      const st = { tur: it.tur, id: it.id, x: it.x, y: FLOOR, s: it.s, renk: it.renk, yan: it.yan };
      st.goz = hit ? "saskin" : "acik";
      st.agiz = hit ? "yuvarlak" : "kapali";
      if (it.tur === "kutu") st.resim = "mandalina";
      const key = JSON.stringify(st);
      if (state[i].key === key) return;
      state[i].key = key;
      groups[i].innerHTML = Sakin.svg(st);
    }
    items.forEach((_, i) => drawProduct(i, false));

    // etiketler
    const tags = items.map((it) => {
      const el = document.createElement("span");
      el.className = "tag tag-" + it.risk;
      el.style.left = (it.x / 900) * 100 + "%";
      tagsEl.appendChild(el);
      return el;
    });
    function labelTags() {
      const R = T().risk || {};
      items.forEach((it, i) => {
        tags[i].innerHTML = it.code
          ? '<b lang="en" translate="no">' + it.code + "</b> " + (R[it.risk] || "")
          : (R.none || "");
      });
    }
    labelTags();
    document.addEventListener("ps:lang", labelTags);

    let beamW = beam ? beam.parentElement.clientWidth : 900;
    const narrow = window.innerWidth < 640;
    window.addEventListener("resize", () => { if (beam) beamW = beam.parentElement.clientWidth; });
    // ışın konumu: 0..1 arası gidip gelir (ease in-out)
    let lastHit = -1;
    function frame(now) {
      const t = now / 1000;
      const ph = (t % 7) / 7;
      const u = ph < 0.5 ? smooth(ph * 2) : 1 - smooth((ph - 0.5) * 2);
      const bx = lerp(40, 860, u);
      if (beam) beam.style.transform = "translate3d(" + ((bx / 900) * beamW).toFixed(1) + "px,0,0)";
      items.forEach((it, i) => {
        const near = Math.abs(bx - it.x) < 48;
        if (near) state[i].hit = now;
        const on = now - state[i].hit < (narrow ? 900 : 1600);
        tags[i].classList.toggle("show", on);
        drawProduct(i, now - state[i].hit < 380);
        if (near && it.lina && lastHit !== i && !lina.jumping) lina.jump(now);
        if (near) lastHit = i;
      });
      // Lina ışını gözüyle izler
      const look = [clamp((bx - 470) / 260, -1, 1) * 0.8, -0.15];
      lina.draw(now, { look });
    }
    function still() {
      items.forEach((it, i) => { tags[i].classList.add("show"); });
      lina.draw(performance.now(), { goz: "mutlu", agiz: "gulus" });
      if (beam) beam.style.display = "none";
    }

    // derinlik katmanları kaydırmada farklı hızda
    const layers = $$(".layer", stage).map((el) => ({ el, d: parseFloat(el.dataset.depth) || 0 }));
    function parallax() {
      const sy = window.scrollY;
      if (sy > window.innerHeight * 1.4) return;
      layers.forEach(({ el, d }) => (el.style.transform = "translate3d(0," + (sy * -d).toFixed(1) + "px,0)"));
    }
    return { frame, still, parallax, el: stage };
  })();

  /* Arka raf (kahraman ve tur arka planı): soluk, yüzsüz ürün dizisi */
  function backShelf(width, height, rows, seedTag) {
    const turs = ["kutu", "kavanoz", "sise", "sekerleme", "kutu", "kavanoz"];
    const colors = [["#F6C445", "#D69F27"], ["#E9B66A", "#B5532A"], ["#E8573F", "#2E4B8F"], ["#8EC9E8", "#3D78B5"], ["#B9D98C", "#5E9B47"], ["#F2A6B3", "#C96C88"]];
    let o = "";
    for (let r = 0; r < rows; r++) {
      const y = (height / rows) * (r + 1) - 12;
      o += K.piece(seedTag + "pl" + r, [[0, y], [width, y - 3], [width, y + 14], [0, y + 16]], "#E6CDAE", 0, { seg: 30, amt: 0.8 });
      let x = 40 + ((r * 57) % 90);
      let k = r * 3;
      while (x < width - 40) {
        const c = colors[k % colors.length];
        o += Sakin.svg({ tur: turs[k % turs.length], id: seedTag + "b" + r + "-" + k, x, y, s: 0.42, renk: c[0], yan: c[1], yuz: false, golge: false });
        x += 86 + ((k * 37) % 40);
        k++;
      }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + " " + height + '" preserveAspectRatio="xMinYMax slice">' + o + "</svg>";
  }
  const heroBack = $("#heroShelf .layer-back");
  if (heroBack) heroBack.innerHTML = backShelf(1100, 420, 2, "hb");

  /* =====================================================================
     3) RAF TURU
     ===================================================================== */
  const tour = (function () {
    const sec = $("#tur"), track = $("#tourTrack"), world = $("#tourWorld"), wall = $("#tourWall");
    if (!sec || !track) return null;
    const stops = $$(".stop", track);
    const dots = $$("#tourDots i");
    const N = stops.length;

    // her durağın ürünü
    const PRODUCTS = {
      kutu: { tur: "kutu", resim: "mandalina" },
      sise: { tur: "sise", renk: "#E8573F", yan: "#2E4B8F" },
      kavanoz: { tur: "kavanoz", renk: "#E9B66A", yan: "#B5532A" },
      sekerleme: { tur: "sekerleme" },
      kavanoz2: { tur: "kavanoz", renk: "#9BCB6A", yan: "#3E7B39", resim: "petek" },
    };
    const prodSvgs = stops.map((s) => $("svg[data-product]", s));
    const prodKey = prodSvgs.map(() => "");
    function drawStopProduct(i, mood) {
      const svg = prodSvgs[i];
      if (!svg) return;
      const p = PRODUCTS[svg.getAttribute("data-product")] || PRODUCTS.kutu;
      const st = Object.assign({ id: "t" + i, x: 0, y: 0, s: 1 }, p);
      if (mood === "look") { st.look = [-0.8, 0.1]; st.goz = "acik"; st.agiz = "kucuk"; }
      else if (mood === "happy") { st.goz = "mutlu"; st.agiz = "gulus"; }
      else { st.goz = "acik"; st.agiz = "kapali"; }
      const key = JSON.stringify(st);
      if (key === prodKey[i]) return;
      prodKey[i] = key;
      svg.innerHTML = Sakin.svg(st);
    }
    stops.forEach((_, i) => drawStopProduct(i, "idle"));

    // arka duvar: rafın kayacağı yolun tamamını örtecek genişlikte üretilir
    let wallKey = "";
    function buildWall() {
      if (!wall || !world) return;
      const h = Math.max(200, wall.clientHeight || world.clientHeight * 0.58);
      const need = world.clientWidth * (1 + 0.35 * (N - 1)) + 200;
      const units = Math.ceil(((need / h) * 520) / 200) * 200;
      const key = units + "";
      if (key === wallKey) return;
      wallKey = key;
      wall.innerHTML = backShelf(units, 520, 3, "tw");
    }

    const linaG = $("#tourLinaG");
    const linaBox = $("#tourLina");
    const lina = linaG ? makeLina(linaG, { s: 1, goz: "acik", agiz: "kapali" }, 30) : null;

    // kavanoz
    const jarLayers = $$("#jarBox .jl");
    const JAR = [55, 28, 7, 10]; // g / 100 g: şeker, yağ, kakao, fındık (örnek)
    const JAR_TOP = 92, JAR_BOTTOM = 306;
    const spoonsEl = $("#jarSpoons");
    function setJar(f) {
      let acc = 0;
      const total = JAR.reduce((a, b) => a + b, 0);
      JAR.forEach((g, i) => {
        const start = acc / total, end = (acc + g) / total;
        acc += g;
        const local = clamp((f - start * 0.85) / ((end - start) * 0.85 + 0.0001));
        const hFull = ((end - start) * (JAR_BOTTOM - JAR_TOP));
        const yBase = JAR_BOTTOM - start * (JAR_BOTTOM - JAR_TOP);
        const h = hFull * smooth(local);
        const el = jarLayers[i];
        if (el) { el.setAttribute("y", (yBase - h).toFixed(1)); el.setAttribute("height", h.toFixed(1)); }
      });
      if (spoonsEl) {
        const v = (55 / 12.5) * clamp(f / 0.5);
        spoonsEl.textContent = v.toLocaleString(window.__psLang === "en" ? "en-US" : window.__psLang === "es" ? "es-ES" : "tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      }
    }

    const pinned = () => !reduce && window.innerWidth >= 900 && window.innerHeight >= 560;
    let mode = null, vw = 0, dist = 0;
    function layout() {
      const p = pinned();
      mode = p ? "pin" : "stack";
      sec.classList.toggle("is-pinned", p);
      vw = world ? world.clientWidth : window.innerWidth;
      dist = vw * (N - 1);
      if (p) buildWall();
      if (!p) {
        track.style.transform = "";
        if (wall) wall.style.transform = "";
        stops.forEach((s) => s.classList.add("active"));
        setJar(1);
      }
    }
    layout();
    window.addEventListener("resize", layout);

    // istif düzeninde kavanoz görününce dolsun
    if ("IntersectionObserver" in window) {
      const jarBox = $("#jarBox");
      let jarStart = 0;
      const jio = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting && mode === "stack" && !reduce) {
          jarStart = performance.now();
          const run = (now) => { const f = clamp((now - jarStart) / 1800); setJar(f); if (f < 1) requestAnimationFrame(run); };
          setJar(0);
          requestAnimationFrame(run);
          jio.disconnect();
        }
      }), { threshold: 0.4 });
      if (jarBox) jio.observe(jarBox);
    }

    // durak arası: her durakta bekleme payı bırakan konum eğrisi
    function stopPos(p) {
      const s = p * (N - 1);
      const k = Math.min(N - 2, Math.floor(s));
      const f = s - k;
      const m = clamp((f - 0.22) / 0.56);
      return k + smooth(m);
    }

    let shown = -1, prevX = 0;
    function frame(now) {
      if (mode !== "pin") return;
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / Math.max(1, total));
      const pos = stopPos(p);
      const x = pos * vw;
      track.style.transform = "translate3d(" + (-x).toFixed(1) + "px,0,0)";
      if (wall) wall.style.transform = "translate3d(" + (-x * 0.35).toFixed(1) + "px,0,0)";
      world.style.setProperty("--plank-x", (-x).toFixed(1) + "px");

      const idx = Math.round(pos);
      const settled = Math.abs(pos - idx) < 0.04;
      if (idx !== shown) {
        stops.forEach((s, i) => s.classList.toggle("active", i === idx));
        dots.forEach((d, i) => d.classList.toggle("on", i === idx));
        shown = idx;
      }
      stops.forEach((_, i) => drawStopProduct(i, i === idx && settled ? (i % 2 ? "happy" : "look") : "idle"));

      // kavanoz: 3. durağa yaklaşırken ve beklerken dolar
      setJar(clamp((pos - 1.55) / 0.55));

      // Lina: yuvarlanma açısı = yol / yarıçap
      if (lina && linaBox && isVis(sec)) {
        const sc = linaBox.clientWidth / 340; // viewBox genişliği 340 birim
        const R = 100 * sc;
        const rot = (x / R) * (180 / Math.PI);
        const moving = Math.abs(x - prevX) > 0.6;
        lina.draw(now, {
          rot: rot % 360,
          goz: moving ? "kisik" : settled ? "mutlu" : "acik",
          agiz: moving ? "kucuk" : settled ? "gulus" : "kapali",
          look: settled ? [0.7, -0.1] : [0, 0],
        });
      }
      prevX = x;
    }
    return { frame, layout };
  })();

  /* =====================================================================
     4) KARŞILAŞTIRMA ÇUBUKLARI
     ===================================================================== */
  (function bars() {
    const vs = $("#vs");
    if (!vs) return;
    const fill = () => $$(".vs-row", vs).forEach((row) => {
      const [a, b] = $$(".bars i", row);
      if (a) a.style.setProperty("--w", row.dataset.a + "%");
      if (b) b.style.setProperty("--w", row.dataset.b + "%");
      vs.classList.add("go");
    });
    if (reduce || !("IntersectionObserver" in window)) return fill();
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fill(); io.disconnect(); } }), { threshold: 0.4 });
    io.observe(vs);
  })();

  /* =====================================================================
     5) LİNA'NIN ÇARKI
     ===================================================================== */
  const wheel = (function () {
    const svg = $("#wheel"), art = $("#wheelArt"), sec = $("#cark");
    if (!svg || !sec) return null;
    watch(sec);
    const COLORS = ["#F2600C", "#F59E0B", "#10B981", "#8B5CF6", "#0EA5E9", "#C9BFB5"];
    const n = 6, R = 150;
    function build() {
      const seg = (T().wheel && T().wheel.seg) || [];
      let o = K.piece("wh-rim", K.ell(0, 0, R + 9, R + 9), "#2A1F18", 3, { seg: 10, amt: 0.6 });
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * 360 - 90 - 30, a1 = a0 + 60;
        const pts = [[0, 0]].concat(K.ell(0, 0, R, R, 24, a0, a1));
        o += K.piece("wh-s" + i, pts, COLORS[i], 0, { seg: 9, amt: 0.5 });
        const mid = ((a0 + a1) / 2) * (Math.PI / 180);
        const tx = Math.cos(mid) * R * 0.64, ty = Math.sin(mid) * R * 0.64;
        o += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" transform="rotate(' + (((a0 + a1) / 2) + 90).toFixed(1) + " " + tx.toFixed(1) + " " + ty.toFixed(1) + ')" class="wheel-label">' + (seg[i] || "") + "</text>";
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        o += '<circle cx="' + (Math.cos(a) * (R + 3)).toFixed(1) + '" cy="' + (Math.sin(a) * (R + 3)).toFixed(1) + '" r="3.4" fill="#FFF3DC"/>';
      }
      o += K.piece("wh-hub", K.ell(0, 0, 30, 30), "#FFF8EE", 2, { seg: 6, amt: 0.4 });
      o += '<path d="M-9 -4h18v14h-18z" fill="#F2600C"/><path d="M-11 -8h22v6h-22z" fill="#D9480A"/><path d="M-1.5 -8h3v18h-3z" fill="#FFF3DC"/>';
      svg.innerHTML = o;
    }
    build();
    document.addEventListener("ps:lang", build);

    const lg = $("#wheelLinaG");
    const lina = lg ? makeLina(lg, { s: 1, goz: "acik", agiz: "kucuk", look: [-0.8, -0.3] }) : null;
    let angle = 0, target = 0, entered = false;
    if ("IntersectionObserver" in window && lina) {
      new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting && !entered) { entered = true; lina.jump(performance.now()); }
        if (!e.isIntersecting) entered = false;
      }), { threshold: 0.5 }).observe(art);
    }
    function frame(now, dt) {
      if (!isVis(sec)) return;
      const r = sec.getBoundingClientRect();
      const p = clamp(1 - (r.top + r.height) / (window.innerHeight + r.height));
      target = p * 720 + now * 0.006;
      angle = lerp(angle, target, clamp(dt * 0.004));
      svg.style.transform = "rotate(" + angle.toFixed(2) + "deg)";
      if (lina) lina.draw(now, { rot: Math.sin(now / 900) * 3 });
    }
    function still() { if (lina) lina.draw(performance.now(), { goz: "mutlu", agiz: "gulus" }); }
    return { frame, still };
  })();

  /* =====================================================================
     6) SON ÇAĞRI ve KÖŞEDEKİ LİNA
     ===================================================================== */
  const cta = (function () {
    const g = $("#ctaLinaG"), card = $(".cta-card");
    if (!g || !card) return null;
    watch(card);
    const lina = makeLina(g, { s: 1, goz: "mutlu", agiz: "gulus" });
    let next = 0;
    return {
      frame(now) {
        if (!isVis(card)) return;
        if (now > next) { lina.jump(now); next = now + 3400; }
        lina.draw(now);
      },
      still() { lina.draw(performance.now()); },
    };
  })();

  const corner = (function () {
    const a = $("#cornerLina"), g = $("#cornerLinaG"), bubble = $("#linaBubble");
    if (!a || !g) return null;
    const lina = makeLina(g, { s: 1, goz: "acik", agiz: "kapali" });
    let hover = false, nextJump = performance.now() + 2600, msg = 0, bubbleUntil = 0, mx = 0, my = 0;
    a.addEventListener("mouseenter", () => { hover = true; });
    a.addEventListener("mouseleave", () => { hover = false; });
    window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    function say(now) {
      const list = (T().lina && T().lina.bubbles) || [];
      if (!bubble || !list.length) return;
      bubble.textContent = list[msg % list.length];
      msg++;
      bubbleUntil = now + (window.innerWidth < 640 ? 2600 : 3600);
    }
    document.addEventListener("ps:lang", () => { if (bubble && bubble.classList.contains("show")) say(performance.now()); });
    // ilk gösterim: biraz sonra kenardan çıksın
    setTimeout(() => a.classList.add("in"), reduce ? 0 : 1400);
    return {
      frame(now) {
        if (now > nextJump && !hover) {
          lina.jump(now);
          const small = window.innerWidth < 640;
          if (!small || msg % 2 === 0) say(now); // telefonda balon daha seyrek, metni örtmesin
          else msg++;
          nextJump = now + (small ? 12000 : 9000);
        }
        if (bubble) bubble.classList.toggle("show", now < bubbleUntil || hover);
        if (hover && bubble && !bubble.textContent) say(now);
        const r = a.getBoundingClientRect();
        const look = [clamp((mx - (r.left + r.width / 2)) / 300, -1, 1), clamp((my - (r.top + r.height / 2)) / 300, -1, 1)];
        lina.draw(now, hover
          ? { goz: "mutlu", agiz: "gulus", yaprak: 14, rot: Math.sin(now / 160) * 4 }
          : { look, sq: 1 + Math.sin(now / 520) * 0.018, rot: Math.sin(now / 1300) * 2.5 });
      },
      still() {
        lina.draw(performance.now(), { goz: "mutlu", agiz: "gulus" });
      },
    };
  })();

  /* =====================================================================
     DÖNGÜ
     ===================================================================== */
  if (reduce) {
    if (paper) paper.draw(0);
    window.addEventListener("scroll", () => paper && paper.draw(0), { passive: true });
    [hero, wheel, cta, corner].forEach((m) => m && m.still && m.still());
    return;
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(64, now - last);
    last = now;
    if (!document.hidden) {
      if (paper) paper.draw(now / 1000);
      if (hero) { hero.parallax(); if (isVis(hero.el)) hero.frame(now); }
      if (tour) tour.frame(now);
      if (wheel) wheel.frame(now, dt);
      if (cta) cta.frame(now);
      if (corner) corner.frame(now);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
