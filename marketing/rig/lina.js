// Lina (tasarım A, boncuk göz): durum -> SVG. Saf fonksiyon. Önce kolaj.js yüklenir.
// Birim: gövde yarıçapı 100. Orijin zemin temas noktası. s = piksel/birim (ör. 1.6 -> 160 px yarıçap).
// durum: { x, y, s, sq (1 = normal, <1 ezik, >1 uzamış), rot (derece, yuvarlanma), lift (birim, havada yükseklik),
//          yaprak (derece, + yukarı dikilir, - sarkar), goz, look [dx,dy], agiz, yanak (0-1), golge (0-1) }
// İsteğe bağlı (verilmezse çıktı değişmez): yuz:false -> yüzsüz (sırtı dönük). aksArka / aksOn -> gövdeyle birlikte ezilen ve dönen
//          aksesuar SVG'si (şapka): aksArka yaprağın altında, aksOn gövde ile yüz arasında. yaprakOnde:true -> yaprak aksOn'un üstünde.
//          yuzKay: [dx, dy] -> yüz gövde üstünde kayar (eğilme, yukarı bakma).
(function (G) {
    const K = G.Kolaj;
    const C = { body: "#F58A1F", hi: "#FFAD52", lo: "#DC640F", pore: "#E27410", leaf: "#49B878", leafLo: "#27895A", leafHi: "#8ADCA6", blush: "#EE5536" };
    const R = 100;
    function leaf(deg) {
        const P0 = [0, 0], P3 = [79, -79];
        const up = K.bez(P0, [-7, -46], [29, -79], P3);
        const down = K.bez(P3, [86, -29], [50, 4], P0);
        const whole = up.concat(down);
        const half = [P0, ...K.bez(P0, [20, -30], [50, -58], P3, 12), P3].concat(down);
        const vein = [[4, -3], [66, -68], [70, -64], [8, -1]];
        return `<g transform="rotate(${K.f1(deg)})">` + K.piece("lina-leaf", whole, C.leaf, 0, { kenar: 1 }) + K.piece("lina-leaf-lo", half, C.leafLo, 0, { amt: 0.4 }) + K.piece("lina-leaf-vein", vein, C.leafHi, 0, { amt: 0.3, seg: 14 }) + "</g>";
    }
    function svg(st) {
        const s = st.s ?? 1.6, sq = st.sq ?? 1, rot = st.rot ?? 0, lift = st.lift ?? 0;
        const ky = sq, kx = Math.pow(1 / sq, 0.62);
        const cy = -R * ky - lift;
        let o = `<g transform="translate(${K.f1(st.x ?? 0)} ${K.f1(st.y ?? 0)}) scale(${s})">`;
        const sh = K.clamp(1 - lift / 260, 0.25, 1) * (st.golge ?? 1);
        o += `<ellipse cx="6" cy="2" rx="${K.f1(86 * kx * (0.6 + 0.4 * sh))}" ry="${K.f1(11 * (0.6 + 0.4 * sh))}" fill="#000" opacity="${K.f1(0.28 * sh * 10) / 10}" filter="url(#soft)"/>`;
        o += `<g transform="translate(0 ${K.f1(cy)})">`;
        // yaprak: gövdeyle birlikte döner, alt yarıdayken kısalır (zemine girmez)
        const a = ((rot % 360) + 360) % 360;
        const under = K.clamp(-Math.cos((a * Math.PI) / 180) + 0.3);
        const lk = 1 - 0.9 * K.ease(under);
        // gölge süzgeci dönmeyen sarmalayıcıda durur: parça dönse de gölge hep aynı yöne düşer
        const yaprakSvg = `<g filter="url(#z2)"><g transform="rotate(${K.f1(rot)}) scale(${K.f1(kx * 100) / 100} ${K.f1(ky * 100) / 100}) translate(-2 ${-R + 4}) scale(${K.f1(lk * 100) / 100})">${leaf(-(st.yaprak ?? 0))}</g></g>`;
        const aks = (ic) => (ic ? `<g transform="scale(${K.f1(kx * 1000) / 1000} ${K.f1(ky * 1000) / 1000}) rotate(${K.f1(rot)})">${ic}</g>` : "");
        o += aks(st.aksArka);
        if (!st.yaprakOnde) o += yaprakSvg;
        // gövde (kağıt parçalar yapışık: hepsi birlikte döner)
        o += `<g filter="url(#z3)"><g transform="scale(${K.f1(kx * 1000) / 1000} ${K.f1(ky * 1000) / 1000}) rotate(${K.f1(rot)})">`;
        o += K.piece("lina-body", K.ell(0, 0, R, R), C.body, 0, { kenar: 1 });
        o += K.piece("lina-hi", K.sc(K.crescent([0, 0], 0.9, [0.16, 0.2], 0.9), R), C.hi, 0, { amt: 0.5, op: 0.9 });
        o += K.piece("lina-lo", K.sc(K.crescent([0, 0], 0.985, [-0.07, -0.13], 0.99), R), C.lo, 0, { amt: 0.5, op: 0.85 });
        for (const [px, py] of [[-52, -58], [-22, -72], [18, -66], [50, -48], [70, -18], [-74, -22]]) o += `<circle cx="${px}" cy="${py}" r="2.1" fill="${C.pore}"/>`;
        o += "</g></g>";
        o += aks(st.aksOn);
        if (st.yaprakOnde) o += yaprakSvg;
        if (st.yuz === false) return o + "</g></g>";
        // yüz: dik kalır, yuvarlanırken hafifçe yatar ve kayar
        const tilt = Math.sin((rot * Math.PI) / 180) * 12;
        const fx = Math.sin((rot * Math.PI) / 180) * 10;
        const yk = st.yuzKay;
        if (yk) o += `<g transform="translate(${K.f1(yk[0])} ${K.f1(yk[1])})">`;
        o += `<g transform="translate(${K.f1(fx)} 0) rotate(${K.f1(tilt)}) scale(${K.f1(kx * 1000) / 1000} ${K.f1(ky * 1000) / 1000})">`;
        const ya = st.yanak ?? 0.72;
        if (ya > 0) o += K.piece("lina-bl-l", K.ell(-68, 50, 14, 8.5), C.blush, 0, { op: ya, seg: 6, amt: 0.3 }) + K.piece("lina-bl-r", K.ell(68, 50, 14, 8.5), C.blush, 0, { op: ya, seg: 6, amt: 0.3 });
        const gz = st.goz ?? "acik";
        o += K.goz("lina-eL", -37, 22, gz, st.look, 1, C.body) + K.goz("lina-eR", 37, 22, gz, st.look, 1, C.body);
        o += K.agiz("lina-m", 0, 50, st.agiz ?? "kapali", 1);
        if (yk) o += "</g>";
        o += "</g></g></g>";
        return o;
    }
    G.Lina = { svg, C };
})(typeof globalThis !== "undefined" ? globalThis : window);
