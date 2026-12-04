// Kağıt kolaj yardımcıları + ortak yüz (göz, ağız). Saf fonksiyonlar, tarayıcıda ve Node'da aynı çalışır.
// Her parça kimliğinden tohumlanır: kesim izi kareden kareye sabittir, rastgelelik yok.
(function (G) {
    const D2R = Math.PI / 180;
    const f1 = (n) => (Math.round(n * 10) / 10).toString();
    function hash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }
    function rng(seed) {
        let a = seed >>> 0;
        return () => {
            a = (a + 0x6d2b79f5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const dPath = (pts) => "M" + pts.map((p) => f1(p[0]) + " " + f1(p[1])).join("L") + "Z";
    function cut(pts, seed, seg, amt) {
        const r = rng(seed);
        let total = 0;
        const L = [];
        for (let i = 0; i < pts.length; i++) {
            const a = pts[i], b = pts[(i + 1) % pts.length];
            const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
            L.push(d);
            total += d;
        }
        const n = Math.max(6, Math.round(total / seg));
        const out = [];
        let i = 0, acc = 0;
        for (let k = 0; k < n; k++) {
            const tt = Math.max(0, ((k + (r() - 0.5) * 0.5) * total) / n);
            while (i < L.length - 1 && acc + L[i] < tt) acc += L[i++];
            const a = pts[i], b = pts[(i + 1) % pts.length];
            const t = L[i] ? Math.min(1, Math.max(0, (tt - acc) / L[i])) : 0;
            out.push([a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 2 * amt, a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 2 * amt]);
        }
        return out;
    }
    const ell = (cx, cy, rx, ry, n = 96, a0 = 0, a1 = 360) => {
        const o = [];
        const full = a1 - a0 >= 360;
        for (let i = 0; i < n; i++) {
            const th = (a0 + ((a1 - a0) * i) / (full ? n : n - 1)) * D2R;
            o.push([cx + rx * Math.cos(th), cy + ry * Math.sin(th)]);
        }
        return o;
    };
    const band = (cx, cy, rx, ry, th, a0, a1, n = 36) => ell(cx, cy, rx, ry, n, a0, a1).concat(ell(cx, cy, Math.max(0.5, rx - th), Math.max(0.5, ry - th), n, a0, a1).reverse());
    function crescent(c1, r1, c2, r2, n = 180) {
        const inside = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1]) < r;
        const A = [], B = [];
        for (let i = 0; i < n; i++) {
            const th = (i / n) * Math.PI * 2;
            A.push([c1[0] + r1 * Math.cos(th), c1[1] + r1 * Math.sin(th)]);
            B.push([c2[0] + r2 * Math.cos(th), c2[1] + r2 * Math.sin(th)]);
        }
        const run = (P, ok) => {
            const fl = P.map(ok);
            const s = fl.findIndex((f, i) => f && !fl[(i - 1 + P.length) % P.length]);
            if (s < 0) return fl[0] ? P : [];
            const o = [];
            for (let k = 0; k < P.length; k++) {
                const i = (s + k) % P.length;
                if (!fl[i]) break;
                o.push(P[i]);
            }
            return o;
        };
        return run(A, (p) => !inside(p, c2, r2)).concat(run(B, (p) => inside(p, c1, r1)).reverse());
    }
    const bez = (p0, p1, p2, p3, n = 36) => {
        const o = [];
        for (let i = 0; i < n; i++) {
            const t = i / n, u = 1 - t;
            o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
        }
        return o;
    };
    const sc = (pts, sx, sy = sx) => pts.map((p) => [p[0] * sx, p[1] * sy]);
    const mv = (pts, dx, dy) => pts.map((p) => [p[0] + dx, p[1] + dy]);
    const rot = (pts, deg) => {
        const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R);
        return pts.map((p) => [p[0] * c - p[1] * s, p[0] * s + p[1] * c]);
    };
    const CACHE = new Map();
    const opt = { kenar: 0 }; // beyaz kesim kenarı (px, birim cinsinden); 0 = kapalı
    // id sabit olmalı; aynı id + aynı nokta dizisi her zaman aynı yolu verir. Biçimi değişen parça için id'ye durum ekle.
    function piece(id, pts, fill, z = 1, o = {}) {
        let d = CACHE.get(id);
        if (d === undefined) {
            d = pts.length ? dPath(cut(pts, hash(id), o.seg ?? 8, o.amt ?? 0.7)) : "";
            CACHE.set(id, d);
        }
        if (!d) return "";
        const edge = opt.kenar && o.kenar ? ` stroke="#FFF8EE" stroke-width="${opt.kenar}" stroke-linejoin="round" paint-order="stroke"` : "";
        return `<path d="${d}" fill="${fill}"${edge}${z ? ` filter="url(#z${z})"` : ""}${o.op ? ` opacity="${o.op}"` : ""}/>`;
    }
    // sahne <defs> içine konacak gölge süzgeçleri (nötr gri, renkli gölge yok)
    const DEFS = `<filter id="z1" x="-30%" y="-30%" width="170%" height="170%" color-interpolation-filters="sRGB"><feDropShadow dx="1.2" dy="1.7" stdDeviation="0.9" flood-color="#000" flood-opacity=".24"/></filter><filter id="z2" x="-30%" y="-30%" width="170%" height="170%" color-interpolation-filters="sRGB"><feDropShadow dx="2.2" dy="3" stdDeviation="1.7" flood-color="#000" flood-opacity=".27"/></filter><filter id="z3" x="-30%" y="-30%" width="170%" height="170%" color-interpolation-filters="sRGB"><feDropShadow dx="3.4" dy="5" stdDeviation="2.6" flood-color="#000" flood-opacity=".3"/></filter><filter id="soft" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>`;

    const INK = "#2B1B12", WHITE = "#FFF8EE", MOUTH = "#8A2A1E", TONGUE = "#F29283";
    // Baş dönmesi gözü (Yanlış Durak, 2026-12-02): kağıt şerit sarmal. Merkez (0,0), dış yarıçap R, şerit kalınlığı w, faz derece.
    // Yalnız "spiral" durumu istenince çizilir; mevcut durumların çıktısı değişmez. Rayİst maskotu da aynı çizimi kullanır.
    function spiral(id, R, w, faz, renk) {
        const tur = 2.3, n = 90, ust = [], alt = [];
        for (let i = 0; i <= n; i++) {
            const u = i / n, th = u * tur * 2 * Math.PI, r = R * (0.1 + 0.9 * u), yw = (w / 2) * Math.min(1, u * 5, (1 - u) * 9 + 0.35);
            ust.push([(r + yw) * Math.cos(th), (r + yw) * Math.sin(th)]);
            alt.push([(r - yw) * Math.cos(th), (r - yw) * Math.sin(th)]);
        }
        return `<g transform="rotate(${f1(faz)})">` + piece(id + "sp" + f1(R) + "_" + f1(w), ust.concat(alt.reverse()), renk, 0, { seg: 3, amt: 0.15 }) + "</g>";
    }
    // Göz (boncuk): durum = acik | saskin | mutlu | kisik | kapali | uzgun. look = [-1..1, -1..1]. k = ölçek. lid = kapak rengi.
    // İsteğe bağlı durum: "spiral" ya da "spiral<derece>" (ör. "spiral120"): baş dönmesi, sarmal o açıyla döner.
    function goz(id, ex, ey, durum, look, k, lid) {
        if (typeof durum === "string" && durum.startsWith("spiral")) return `<g transform="translate(${f1(ex)} ${f1(ey)})">${spiral(id, 18.5 * k, 4.6 * k, parseFloat(durum.slice(6)) || 0, INK)}</g>`;
        const lx = (look?.[0] || 0) * 3.2 * k, ly = (look?.[1] || 0) * 2.6 * k;
        const x = ex + lx, y = ey + ly;
        if (durum === "mutlu") return piece(id + "m", band(ex, ey + 8 * k, 17 * k, 14 * k, 6.5 * k, 200, 340), INK, 1, { seg: 5, amt: 0.3 });
        if (durum === "kapali") return piece(id + "k", band(ex, ey + 2 * k, 16 * k, 9 * k, 5 * k, 20, 160), INK, 0, { seg: 5, amt: 0.3 });
        const b = durum === "saskin" ? 1.15 : 1;
        let s = piece(id + "g" + b, ell(0, 0, 15.5 * k * b, 19 * k * b), INK, 1, { seg: 6, amt: 0.4 });
        s = `<g transform="translate(${f1(x)} ${f1(y)})">${s}<circle cx="${f1((-5 - lx * 0.5) * k)}" cy="${f1(-8 * k)}" r="${f1(5.4 * k * b)}" fill="${WHITE}"/><circle cx="${f1(5.5 * k)}" cy="${f1(7 * k)}" r="${f1(2.5 * k)}" fill="${WHITE}"/></g>`;
        if (durum === "kisik") s += piece(id + "ki", [[-19 * k, -23 * k], [19 * k, -24 * k], [19 * k, -6 * k], [-19 * k, -4 * k]].map((p) => [p[0] + ex, p[1] + ey]), lid, 0, { seg: 8, amt: 0.3 });
        if (durum === "uzgun") s += piece(id + "u" + (ex < 0 ? "l" : "r"), [[-20 * k, -24 * k], [20 * k, -24 * k], [20 * k, ex < 0 ? -15 * k : -3 * k], [-20 * k, ex < 0 ? -3 * k : -15 * k]].map((p) => [p[0] + ex, p[1] + ey]), lid, 0, { seg: 8, amt: 0.3 });
        return s;
    }
    // Ağız: kapali | kucuk | acik | genis | yuvarlak | gulus | duz | uzgun
    function agiz(id, cx, cy, sekil, k) {
        const D = (w, h) => piece(id + "D" + w, [[cx - w * k, cy], ...ell(cx, cy, w * k, h * k, 26, 0, 180)], MOUTH, 0, { seg: 5, amt: 0.3 }) + `<ellipse cx="${f1(cx)}" cy="${f1(cy + h * k * 0.62)}" rx="${f1(w * k * 0.55)}" ry="${f1(h * k * 0.3)}" fill="${TONGUE}"/>`;
        switch (sekil) {
            case "kucuk": return piece(id + "ku", ell(cx, cy + 6 * k, 5.5 * k, 4.2 * k, 24), MOUTH, 0, { seg: 4, amt: 0.2 });
            case "acik": return D(11, 12);
            case "genis": return piece(id + "ge", ell(cx, cy + 5 * k, 15 * k, 6.5 * k, 30), MOUTH, 0, { seg: 5, amt: 0.25 }) + `<ellipse cx="${f1(cx)}" cy="${f1(cy + 8 * k)}" rx="${f1(8 * k)}" ry="${f1(2.6 * k)}" fill="${TONGUE}"/>`;
            case "yuvarlak": return piece(id + "yu", ell(cx, cy + 9 * k, 7.5 * k, 9.5 * k, 28), MOUTH, 0, { seg: 4, amt: 0.25 });
            case "gulus": return D(15, 15);
            case "uzgun": return piece(id + "uz", band(cx, cy + 13 * k, 11 * k, 9 * k, 4.2 * k, 200, 340), INK, 0, { seg: 4, amt: 0.2 });
            case "duz": return piece(id + "du", [[cx - 10 * k, cy + 3 * k], [cx + 10 * k, cy + 2.4 * k], [cx + 10 * k, cy + 6.4 * k], [cx - 10 * k, cy + 7 * k]], INK, 0, { seg: 6, amt: 0.25 });
            default: return piece(id + "ka", band(cx, cy - 1 * k, 11 * k, 9 * k, 4.2 * k, 20, 160), INK, 0, { seg: 4, amt: 0.2 });
        }
    }
    // 10 fps adım: her poz tam 3 kare tutulur (30 fps render içinde)
    const tq = (t, fps = 10) => Math.floor(Math.round(t * 30) / (30 / fps) + 1e-6) * (30 / fps) / 30;
    const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
    const lerp = (a, b, t) => a + (b - a) * t;
    const ease = (t) => t * t * (3 - 2 * t);
    G.Kolaj = { piece, ell, band, crescent, bez, sc, mv, rot, DEFS, goz, agiz, tq, clamp, lerp, ease, f1, opt, INK, WHITE, spiral };
})(typeof globalThis !== "undefined" ? globalThis : window);
