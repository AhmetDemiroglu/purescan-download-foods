// Reyon sakinleri: kutu | kavanoz | sise | sekerleme | poset. durum -> SVG. Önce kolaj.js yüklenir. Kol yok, marka yazısı yok.
// Orijin taban ortası. s = ölçek. yuz:false -> gözsüz ürün görseli (uygulama ekranı için).
// durum: { tur, x, y, s, id, renk, yan, bant, goz, look, agiz, yuz, egim (derece), sq }
(function (G) {
    const K = G.Kolaj;
    const lines = (x0, y0, x1, y1, n, dy) => {
        let o = "";
        for (let i = 0; i < n; i++) o += `<path d="M${x0} ${y0 + i * dy}L${x1} ${y1 + i * dy}" stroke="#7A6A55" stroke-width="1.3"/>`;
        return o;
    };
    function yuz(st, id, ey, my, k, lid, gap) {
        if (st.yuz === false) return "";
        const gz = st.goz ?? "acik";
        return K.goz(id + "eL", -gap, ey, gz, st.look, k, lid) + K.goz(id + "eR", gap, ey, gz, st.look, k, lid) + K.agiz(id + "m", 0, my, st.agiz ?? "kapali", k);
    }
    function kutu(st, id) {
        const c = st.renk ?? "#F6C445", yan = st.yan ?? "#D69F27", bant = st.bant ?? "#3D78B5";
        let s = st.golge === false ? "" : `<ellipse cx="14" cy="3" rx="100" ry="10" fill="#000" opacity=".28" filter="url(#soft)"/>`;
        s += K.piece(id + "yan", [[75, 0], [75, -222], [104, -208], [104, -9]], yan, 2, { seg: 12 });
        s += K.piece(id + "ust", [[-75, -214], [75, -222], [104, -208], [-44, -201]], "#FBDD7C", 1, { seg: 12 });
        s += K.piece(id + "on", [[-75, 0], [-75, -214], [75, -222], [75, 0]], c, 3, { seg: 12, kenar: 1 });
        s += K.piece(id + "bant", [[-75, -136], [75, -142], [75, -196], [-75, -189]], bant, 0, { seg: 12, amt: 0.5 });
        const cl = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.WHITE}"/>`;
        if (st.resim === "mandalina") s += `<g filter="url(#z1)"><circle cx="0" cy="-163" r="24" fill="#F58A1F"/><circle cx="-7" cy="-170" r="8" fill="#FFAD52" opacity=".85"/><path d="M2 -186C8 -201 26 -203 31 -195C23 -187 10 -183 2 -186Z" fill="#49B878"/></g>`;
        else s += `<g filter="url(#z1)">${cl(-22, -164, 13)}${cl(-4, -172, 17)}${cl(17, -166, 13)}<rect x="-34" y="-166" width="64" height="14" rx="7" fill="${K.WHITE}"/></g>`;
        s += K.piece(id + "etk", [[80, -24], [80, -120], [100, -112], [100, -22]], "#FFF3DC", 1, { seg: 10, amt: 0.3 }) + lines(83, -110, 97, -104.5, 9, 9.5);
        if (st.yuz !== false) s += K.piece(id + "bl-l", K.ell(-56, -58, 11, 7), "#EE7A3A", 0, { op: 0.6, seg: 6, amt: 0.3 }) + K.piece(id + "bl-r", K.ell(58, -60, 11, 7), "#EE7A3A", 0, { op: 0.6, seg: 6, amt: 0.3 });
        return s + yuz(st, id, -84, -62, 0.95, c, 30);
    }
    function kavanoz(st, id) {
        const c = st.renk ?? "#F2B33D", kapak = st.yan ?? "#B5532A";
        let s = st.golge === false ? "" : `<ellipse cx="6" cy="3" rx="78" ry="9" fill="#000" opacity=".28" filter="url(#soft)"/>`;
        const govde = [[-62, -8], [-70, -40], [-70, -120], [-52, -150], [52, -150], [70, -120], [70, -40], [62, -8], [40, 0], [-40, 0]];
        s += K.piece(id + "cam", govde, "#FFF1CC", 3, { seg: 10, kenar: 1 });
        s += K.piece(id + "ic", [[-58, -12], [-63, -40], [-63, -112], [63, -116], [63, -40], [58, -12], [38, -5], [-38, -5]], c, 0, { seg: 10, amt: 0.5 });
        s += K.piece(id + "kapak", [[-56, -150], [-56, -178], [56, -180], [56, -150]], kapak, 2, { seg: 10 });
        const hex = (cx, cy, r) => [0, 1, 2, 3, 4, 5].map((i) => [cx + r * Math.cos((Math.PI / 3) * i + Math.PI / 6), cy + r * Math.sin((Math.PI / 3) * i + Math.PI / 6)]);
        if (st.resim === "petek") s += K.piece(id + "etk", hex(0, -42, 27), "#FFF8EE", 1, { seg: 8, amt: 0.4 }) + K.piece(id + "etk2", hex(0, -42, 17), "#E8A317", 0, { seg: 6, amt: 0.3 });
        else s += K.piece(id + "etk", [[-50, -30], [-50, -62], [50, -64], [50, -30]], "#FFF8EE", 1, { seg: 10, amt: 0.4 }) + lines(-40, -55, 40, -56, 3, 8);
        s += yuz(st, id, -96, -76, 0.78, c, 26);
        if (st.gozluk && st.yuz !== false) s += `<g fill="none" stroke="#4A3B2A" stroke-width="3.2"><circle cx="-26" cy="-96" r="19"/><circle cx="26" cy="-96" r="19"/><path d="M-7 -97Q0 -102 7 -97"/><path d="M-45 -99L-62 -104M45 -99L62 -104"/></g>`;
        return s;
    }
    function sise(st, id) {
        const c = st.renk ?? "#E8573F", kapak = st.yan ?? "#2E4B8F";
        let s = `<ellipse cx="6" cy="3" rx="60" ry="8" fill="#000" opacity=".28" filter="url(#soft)"/>`;
        const g = [[-48, 0], [-52, -30], [-52, -150], [-40, -186], [-20, -214], [-18, -252], [18, -252], [20, -214], [40, -186], [52, -150], [52, -30], [48, 0]];
        s += K.piece(id + "govde", g, c, 3, { seg: 10, kenar: 1 });
        s += K.piece(id + "kapak", [[-22, -250], [-22, -276], [22, -277], [22, -250]], kapak, 2, { seg: 8 });
        s += K.piece(id + "etk", [[-52, -44], [-52, -84], [52, -86], [52, -44]], "#FFF3DC", 1, { seg: 10, amt: 0.4 }) + lines(-42, -76, 42, -77, 3, 9);
        s += K.piece(id + "hi", [[-42, -100], [-42, -170], [-34, -184], [-33, -100]], "#F6806C", 0, { seg: 12, amt: 0.4 });
        return s + yuz(st, id, -128, -108, 0.74, c, 22);
    }
    // Kubbe şekerleme (Şeker Ekibi). Kol yok. lift: zıplama yüksekliği (px); gölge zeminde kalır. golge:false -> gölge çizilmez.
    // Üstündeki taneler şeker kristali: parlak yuvarlak "hap" okumasını önler (tarama uyarısı).
    const TANE = [[-52, -22], [-34, -14], [-14, -22], [8, -12], [30, -20], [52, -16], [-60, -44], [58, -40], [-56, -68], [56, -66], [-48, -92], [46, -96], [-30, -108], [-6, -112], [20, -104], [34, -116], [-18, -96], [6, -90], [-40, -116], [60, -26], [-8, -124], [14, -124], [-62, -26], [40, -80], [-38, -80], [0, -102]];
    function sekerleme(st, id) {
        const c = st.renk ?? "#E23D49", koyu = st.yan ?? "#A92534", acik = st.bant ?? "#F58A8F";
        const lf = (st.lift ?? 0) / (st.s ?? 1);
        let s = st.golge === false ? "" : `<ellipse cx="6" cy="3" rx="${K.f1(74 * Math.max(0.45, 1 - lf / 500))}" ry="8" fill="#000" opacity="${K.f1(0.28 * Math.max(0.3, 1 - lf / 400) * 100) / 100}" filter="url(#soft)"/>`;
        const sol = K.bez([-72, -14], [-75, -86], [-44, -132], [0, -132], 30), sag = sol.map((p) => [-p[0], p[1]]).reverse();
        const dis = [[-62, 0], ...sol, [0, -132], ...sag, [62, 0]];
        let b = K.piece(id + "g", dis, c, 3, { seg: 8, amt: 0.6, kenar: 1 });
        b += K.piece(id + "alt", [[-70, -20], [-40, -14], [0, -12], [40, -14], [70, -20], [62, -1], [-62, -1]], koyu, 0, { seg: 8, amt: 0.5, op: 0.45 });
        b += K.piece(id + "hi", K.rot(K.ell(0, 0, 11, 23), 32).map((p) => [p[0] - 41, p[1] - 92]), acik, 0, { seg: 6, amt: 0.4, op: 0.75 });
        b += TANE.map((p, i) => `<path d="M${p[0]} ${p[1] - 3.6}l${2.6 + (i % 3) * 0.5} 3.6l-${2.6 + (i % 3) * 0.5} 3.6l-${2.6 + (i % 3) * 0.5} -3.6z" fill="#FFF8EE" opacity="${i % 2 ? 0.55 : 0.85}"/>`).join("");
        if (st.yuz !== false) b += K.piece(id + "bl-l", K.ell(-45, -47, 10, 6.5), "#FF9AA6", 0, { op: 0.6, seg: 6, amt: 0.3 }) + K.piece(id + "bl-r", K.ell(45, -47, 10, 6.5), "#FF9AA6", 0, { op: 0.6, seg: 6, amt: 0.3 });
        b += yuz(st, id, -68, -46, 0.8, c, 23);
        return s + `<g transform="translate(0 ${K.f1(-lf)})">${b}</g>`;
    }
    // Şekerleme poşeti: yüzü yok. acik:true -> ağzı açık (şekerlemeler buradan çıkar). Marka yazısı yok, küçük yazı çizgilerle.
    function poset(st, id) {
        const c = st.renk ?? "#2E9E98", koyu = st.yan ?? "#1F716D";
        const ac = st.acik === true;
        const gor = (x) => !st.parca || st.parca === x;
        let s = st.golge === false || !gor("arka") ? "" : `<ellipse cx="8" cy="3" rx="124" ry="10" fill="#000" opacity=".28" filter="url(#soft)"/>`;
        if (ac && gor("arka")) s += K.piece(id + "agiz-arka", [[-106, -258], [-96, -292], [-40, -278], [10, -296], [60, -280], [100, -290], [106, -258]], koyu, 2, { seg: 9, amt: 0.8 }) + K.piece(id + "agiz-ic", K.ell(0, -258, 98, 13), "#143F3D", 0, { seg: 8, amt: 0.4 });
        if (!gor("on")) return s;
        s += K.piece(id + "on" + (ac ? "a" : "k"), [[-104, 0], [-117, -34], [-108, -150], [-101, -258], [101, -258], [108, -150], [117, -34], [104, 0]], c, 3, { seg: 11, amt: 0.8, kenar: 1 });
        if (!ac) s += K.piece(id + "dikis", [[-103, -256], [-103, -282], [-82, -270], [-62, -284], [-41, -270], [-20, -284], [0, -270], [20, -284], [41, -270], [62, -284], [82, -270], [103, -282], [103, -256]], koyu, 2, { seg: 7, amt: 0.4 });
        s += K.piece(id + "etk", [[-80, -102], [-80, -222], [80, -224], [80, -102]], "#FFF3DC", 1, { seg: 10, amt: 0.5 });
        const mini = (x, renk, k) => K.piece(id + "mini" + k, [[x - 19, -128], ...K.bez([x - 21, -132], [x - 22, -158], [x - 12, -172], [x, -172], 12), ...K.bez([x, -172], [x + 12, -172], [x + 22, -158], [x + 21, -132], 12), [x + 19, -128]], renk, 1, { seg: 5, amt: 0.3 });
        s += mini(-46, "#E23D49", 0) + mini(0, "#F4C430", 1) + mini(46, "#3E86D6", 2);
        s += lines(-60, -212, 60, -212.6, 2, 9) + lines(-50, -116, 50, -116.5, 1, 8);
        s += K.piece(id + "kucuk", [[-70, -30], [-70, -82], [70, -84], [70, -30]], "#FFF8EE", 1, { seg: 10, amt: 0.4 }) + lines(-58, -73, 58, -74, 5, 9);
        s += K.piece(id + "hi", [[-92, -40], [-86, -150], [-84, -236], [-72, -236], [-74, -150], [-78, -40]], "#7FD2CB", 0, { seg: 12, amt: 0.5, op: 0.55 });
        return s;
    }
    // Karton sakız kutusu (Nane). Opak karton, menteşeli karton kapak, içinde yastık biçimli draje. Kol yok, marka yazısı yok.
    // kapak: 0 kapalı | 0.5 aralık | 1 açık. kipir: konuşurken kapağın ucu hafif kalkar (içi görünmez).
    // tane: kapak açıldıktan bu yana saniye (>=0 ise drajeler zıplayıp kutuya geri düşer, dışarı dökülmez). parilti: 0..1 yüzeyde parıltı.
    const DRAJE = [[-56, 0.0, 66], [4, 0.08, 112], [62, 0.04, 80]]; // [x, gecikme sn, yükseklik]. Üç tane, birbirine değmez: kümelenince diş gibi okunuyordu
    function yastik(cx, cy, w, h, don) {
        const P = [];
        const kose = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (let i = 0; i < 4; i++) {
            const a = kose[i], b = kose[(i + 1) % 4];
            const m = [((a[0] + b[0]) / 2) * 0.8, ((a[1] + b[1]) / 2) * 0.8];
            const p0 = [a[0] * w, a[1] * h], p3 = [b[0] * w, b[1] * h];
            const c = [m[0] * w * 1.5, m[1] * h * 1.5];
            P.push(...K.bez(p0, [(p0[0] + c[0] * 2) / 3, (p0[1] + c[1] * 2) / 3], [(p3[0] + c[0] * 2) / 3, (p3[1] + c[1] * 2) / 3], p3, 10));
        }
        return K.rot(P, don).map((p) => [p[0] + cx, p[1] + cy]);
    }
    function sakizkutu(st, id) {
        const c = st.renk ?? "#8FD9B6", yan = st.yan ?? "#4FAE86", krem = st.bant ?? "#FFF3DC";
        const ac = st.kapak ?? 0;
        const lf = (st.lift ?? 0) / (st.s ?? 1);
        let s = st.golge === false ? "" : `<ellipse cx="14" cy="3" rx="${K.f1(96 * Math.max(0.5, 1 - lf / 300))}" ry="10" fill="#000" opacity="${K.f1(0.28 * Math.max(0.35, 1 - lf / 260) * 100) / 100}" filter="url(#soft)"/>`;
        let b = "";
        // açık / aralık durum: kutunun ağzı ve geride duran kapak (iç yüzü)
        if (ac > 0) {
            const ust = ac >= 1 ? -250 : -208, gen = ac >= 1 ? 1 : 0.86;
            b += K.piece(id + "kapakic" + ac, [[-52, -164], [90, -164], [90 + 4 * gen, ust + 14], [74, ust], [-38, ust + 2], [-58, ust + 16]], "#3E8F6B", 2, { seg: 10, amt: 0.5 });
            b += K.piece(id + "kapakic2" + ac, [[-38, -168], [76, -168], [72, ust + 22], [-34, ust + 24]], "#57A883", 0, { seg: 12, amt: 0.4 });
            b += K.piece(id + "agiz", [[-70, -149], [-50, -166], [92, -166], [72, -149]], "#164634", 0, { seg: 8, amt: 0.3 });
        }
        // drajeler: ön yüzün arkasında çizilir, ağzın üstünde kalan kısımları görünür
        if (ac > 0 && st.tane != null && st.tane >= 0) {
            b += DRAJE.map(([dx, gec, h], i) => {
                const u = (st.tane - gec) / 0.62;
                // taneler yalnız ağzın tamamen üstündeyken çizilir: ağızda kalan ya da yarım görünen beyaz uçlar diş gibi okunuyor (dış okuyucu, 2026-11-26)
                const yuk = u > 0 && u < 1 ? h * Math.sin(Math.PI * u) : 0;
                if (yuk < 18) return "";
                const y = -146 - yuk, don = u > 0 && u < 1 ? (i % 2 ? 38 : -34) * u : i % 2 ? 12 : -10;
                // parlak kaplamalı sakız: geniş ışık çizgisi, havadayken küçük parıltı. Benek ve çentik yok (benek zar, çentik hap gibi okunuyor)
                const isilti = u > 0.2 && u < 0.85 && i % 2 === 0 ? `<path d="M${K.f1(dx + 18)} ${K.f1(y - 24)}l3 7l7 3l-7 3l-3 7l-3-7l-7-3l7-3z" fill="#FFF3B0"/>` : "";
                const dr = (ox, oy, ad, renk, golge) => K.piece(id + ad + i + "_" + Math.round(y) + "_" + Math.round(don), K.rot(yastik(0, 0, 11, 8, 0), don).map(([px, py]) => [px + dx + ox, py + y + oy]), renk, golge, { seg: 5, amt: 0.2 });
                return dr(2, 3.5, "drg", "#7FCBA6", 1) + dr(0, 0, "dr", "#E4F7EC", 0) + isilti;  // uçan taneler açık nane rengi: düz beyaz diş çağrıştırıyordu
            }).join("");
        }
        // yan yüz ve yan etiket (küçük yazı çizgileri)
        b += K.piece(id + "yan", [[70, 0], [72, -150], [96, -140], [96, -10]], yan, 2, { seg: 12 });
        b += K.piece(id + "etk", [[76, -26], [76, -116], [93, -109], [93, -24]], krem, 1, { seg: 10, amt: 0.3 }) + lines(79, -106, 90, -101.5, 8, 10);
        // ön yüz
        b += K.piece(id + "on", [[-66, 0], [-70, -5], [-72, -150], [72, -150], [70, -5], [66, 0]], c, 3, { seg: 12, kenar: 1 });
        // ön yüzün altında draje resmi: kapalıyken de "sakız kutusu" okunsun (kutu çay ya da meyve suyu sanılıyordu).
        // Taneler dağınık ve eğik: yan yana kavis ağzın altında ikinci bir dişli ağız gibi okunuyordu
        b += K.piece(id + "on-etk", [[-52, -8], [-52, -50], [52, -51], [52, -8]], krem, 1, { seg: 10, amt: 0.4 });
        b += [[-25, -21, -16], [3, -37, 12], [29, -22, -34]].map(([x, y, don], i) => K.piece(id + "resimg" + i, K.rot(yastik(0, 0, 11, 8, 0), don).map(([px, py]) => [px + x + 1.5, py + y + 2.5]), "#7FCBA6", 0, { seg: 4, amt: 0.15 }) + K.piece(id + "resim" + i, K.rot(yastik(0, 0, 11, 8, 0), don).map(([px, py]) => [px + x, py + y]), "#FFFFFF", 0, { seg: 4, amt: 0.15 })).join("");
        if (st.yuz !== false) b += K.piece(id + "bl-l", K.ell(-50, -74, 10, 6.5), "#F5A08A", 0, { op: 0.65, seg: 6, amt: 0.3 }) + K.piece(id + "bl-r", K.ell(50, -74, 10, 6.5), "#F5A08A", 0, { op: 0.65, seg: 6, amt: 0.3 });
        b += yuz(st, id, -94, -70, 0.9, c, 26);
        if (st.parilti != null && st.parilti > 0 && st.parilti < 1) {
            // ön yüzün içinde kalan eğik beyaz şerit
            const x = -110 + 220 * st.parilti, kis = (v) => Math.max(-68, Math.min(68, v));
            const q = [[kis(x - 8), -3], [kis(x + 22), -148], [kis(x + 42), -148], [kis(x + 12), -3]];
            b += `<path d="M${q.map((p) => K.f1(p[0]) + " " + K.f1(p[1])).join("L")}Z" fill="#FFFFFF" opacity=".55"/>`;
        }
        // kapak kapalı: ön yüzün üstüne oturan karton kapak
        if (ac === 0) {
            let k = K.piece(id + "kp-yan", [[72, -150], [96, -140], [96, -166], [72, -178]], "#3F9A74", 1, { seg: 8 });
            k += K.piece(id + "kp-ust", [[-62, -180], [-40, -190], [94, -176], [72, -170]], "#A8E6C8", 1, { seg: 10, amt: 0.4 });
            k += K.piece(id + "kp-on", [[-72, -147], [-72, -170], [-64, -180], [64, -181], [73, -170], [73, -147]], "#6CC9A1", 2, { seg: 10, kenar: 1 });
            k += `<path d="M-72 -148L72 -148.5" stroke="#2F7C59" stroke-width="2" opacity=".55"/>`;
            // kapak üstünde nane yaprağı süsü (yüzün üstünde değil: kaş gibi okunmasın)
            const ypr = (x, y, don, ad) => K.piece(id + "ypr" + ad, K.rot([...K.bez([0, 0], [6, -9], [18, -9], [23, 0], 10), ...K.bez([23, 0], [18, 9], [6, 9], [0, 0], 10)], don).map((p) => [p[0] + x, p[1] + y]), "#FFF3DC", 1, { seg: 4, amt: 0.2 });
            k += ypr(-1, -159, 212, "a") + ypr(1, -159, -32, "b") + `<path d="M0 -159L0 -152" stroke="#FFF3DC" stroke-width="2.6" stroke-linecap="round"/>`;
            b += `<g transform="translate(0 ${st.kipir ? -3.5 : 0}) rotate(${st.kipir ? -2 : 0} 72 -170)">${k}</g>`;
        }
        return s + `<g transform="translate(0 ${K.f1(-lf)})">${b}</g>`;
    }
    // Bisküvi kutusu (B6): ön yüz ve yüz sağlam. Yalnız yan yüzün üst bölgesindeki kağıt içindekiler etiketi çapraz yırtık;
    // yırtığın altında kutunun kendi karton rengi görünür (açık ya da pembe katman ve kutunun içi yok: yara gibi okunmasın).
    function biskuvi(st, id) {
        const c = st.renk ?? "#7FA8E6", yan = st.yan ?? "#5A82C4", krem = st.bant ?? "#FFF3DC";
        const lf = (st.lift ?? 0) / (st.s ?? 1);
        let s = st.golge === false ? "" : `<ellipse cx="26" cy="3" rx="${K.f1(112 * Math.max(0.5, 1 - lf / 300))}" ry="11" fill="#000" opacity="${K.f1(0.28 * Math.max(0.35, 1 - lf / 260) * 100) / 100}" filter="url(#soft)"/>`;
        let b = K.piece(id + "yan", [[76, 0], [76, -154], [136, -166], [136, -16]], yan, 2, { seg: 12 });
        b += K.piece(id + "ust", [[-79, -145], [-30, -168], [138, -167], [76, -147]], "#A9C6F0", 1, { seg: 12, amt: 0.4 });  // ön ve yan yüzün altına girer, köşede boşluk kalmaz
        // sökülen alt yarının yeri: yan yüzün biraz koyu tonu (düz karton)
        b += K.piece(id + "iz", [[82, -90], [130, -118], [130, -50], [82, -43]], "#4C73B3", 0, { seg: 10, amt: 0.3 });
        // etiket: düzensiz, çapraz yırtık (düzgün diş fiş kenarı gibi okunuyordu) ve yırtılan kenardan sarkan küçük kağıt şerit
        b += K.piece(id + "etk", [[81, -146], [130, -155], [130, -121], [121, -108], [117, -122], [107, -94], [101, -110], [93, -99], [90, -80], [81, -91]], krem, 1, { seg: 5, amt: 0.5 }) + lines(86, -135, 125, -142, 3, 10);  // dördüncü çizgi yırtık boşluğuna taşıyordu
        if (st.tamam) {  // B8: yırtılan alt yarı bantla geri yapıştırılmış
            b += K.piece(id + "alt", [[82, -80], [90, -78], [94, -96], [102, -90], [108, -104], [117, -112], [122, -104], [130, -116], [130, -50], [82, -43]], krem, 2, { seg: 5, amt: 0.5 }) + lines(87, -66, 125, -74, 3, 9);
            b += K.piece(id + "bant1", [[78, -98], [134, -124], [138, -114], [82, -88]], "#E4DBB8", 1, { seg: 6, amt: 0.2, op: 0.85 });
        } else b += K.piece(id + "sarkan", [[120, -108], [130, -121], [149, -90], [141, -88], [146, -72], [133, -80], [131, -70]], krem, 3, { seg: 5, amt: 0.4 }) + `<path d="M128 -103L141 -85M126 -95L136 -80" stroke="#7A6A55" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
        b += K.piece(id + "on", [[-76, 0], [-76, -150], [76, -154], [76, 0]], c, 3, { seg: 12, kenar: 1 });
        // ön yüzde tek, ısırılmış bisküvi resmi (üst üste iki yuvarlak beden ya da düğme gibi okunabiliyordu)
        const isirik = (x, y, r) => Array.from({ length: 48 }, (_, n) => {
            const d = (n * 360) / 48, a = (d * Math.PI) / 180;
            const ic = d > 285 && d < 358 ? 0.2 + 0.1 * Math.abs(Math.sin(((d - 285) / 73) * Math.PI * 3)) : 0;  // sağ üstte üç dişlik ısırık
            return [x + r * (1 - ic * (ic > 0 ? 1.15 : 0)) * Math.cos(a), y + r * (1 - ic * 1.15) * Math.sin(a)];
        });
        b += K.piece(id + "bk", isirik(0, -118, 29), "#E3AC58", 1, { seg: 4, amt: 0.25 }) + K.piece(id + "bki", isirik(0, -118, 22), "#F2C77C", 0, { seg: 4, amt: 0.2 });
        b += [[-9, -126], [5, -110], [-10, -108], [4, -128], [13, -119], [-1, -118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.9" fill="#B9823A"/>`).join("");
        if (st.yuz !== false) b += K.piece(id + "bl-l", K.ell(-55, -45, 11, 7), "#F29AA0", 0, { op: 0.6, seg: 6, amt: 0.3 }) + K.piece(id + "bl-r", K.ell(55, -46, 11, 7), "#F29AA0", 0, { op: 0.6, seg: 6, amt: 0.3 });
        b += yuz(st, id, -66, -42, 0.9, c, 29);
        return s + `<g transform="translate(0 ${K.f1(-lf)})">${b}</g>`;
    }
    // Yoğurt kabı (B7): iki kap aynı biçim, boy ve marka bandı. Yalnız kapak rengi ve etiketteki küçük çilek resmi farklı.
    // cilek:true -> etikette çilek. Kol yok, marka yazısı yok.
    function yogurtkabi(st, id) {
        const govde = st.renk ?? "#F7F3EA", kapak = st.yan ?? "#FFFFFF", bant = st.bant ?? "#6FB7D6";
        const lf = (st.lift ?? 0) / (st.s ?? 1);
        let s = st.golge === false ? "" : `<ellipse cx="8" cy="3" rx="${K.f1(80 * Math.max(0.5, 1 - lf / 300))}" ry="9" fill="#000" opacity="${K.f1(0.28 * Math.max(0.35, 1 - lf / 260) * 100) / 100}" filter="url(#soft)"/>`;
        // konik gövde: altta dar, üstte geniş
        const dis = [[-46, 0], [-54, -6], [-72, -158], [72, -158], [54, -6], [46, 0]];
        let b = K.piece(id + "g", dis, govde, 3, { seg: 11, amt: 0.6, kenar: 1 });
        b += K.piece(id + "gk", [[46, -3], [54, -8], [71, -154], [60, -154]], "#DCD5C6", 0, { seg: 10, amt: 0.3, op: 0.7 });  // sağ kenar gölgesi
        // marka bandı (iki kapta aynı)
        b += K.piece(id + "bant", [[-58, -42], [-60, -64], [61, -66], [59, -44]], bant, 0, { seg: 10, amt: 0.4 });
        // etiket: küçük yazı çizgileri, çilekli kapta solda küçük çilek resmi
        b += K.piece(id + "etk", [[-44, -10], [-46, -38], [46, -40], [44, -12]], "#FFF3DC", 1, { seg: 9, amt: 0.4 });
        b += st.cilek ? lines(-8, -32, 38, -33, 3, 7) : lines(-36, -32, 36, -33, 3, 7);
        if (st.cilek) {
            const g = [[-34, -33], ...K.bez([-34, -33], [-42, -34], [-40, -20], [-27, -11], 12), ...K.bez([-27, -11], [-16, -20], [-14, -34], [-22, -33], 12), [-22, -33]];
            b += K.piece(id + "cl", g, "#E5434F", 1, { seg: 4, amt: 0.2 });
            b += [[-31, -26], [-24, -26], [-28, -20], [-22, -20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3" fill="#FFF3B0"/>`).join("");
            b += K.piece(id + "cly", [[-36, -34], [-30, -39], [-27, -34], [-22, -40], [-20, -34], [-27, -30]], "#4FAE6A", 0, { seg: 3, amt: 0.1 });
        }
        // folyo kapak: ağzın üstüne taşar, sağda küçük çekme dili
        const pembe = kapak !== "#FFFFFF";
        b += K.piece(id + "kp", [[-80, -157], [-78, -174], [-60, -180], [60, -181], [79, -173], [80, -157]], kapak, 2, { seg: 10, amt: 0.4, kenar: 1 });
        b += K.piece(id + "kpd", [[62, -178], [90, -191], [96, -181], [76, -169]], kapak, 2, { seg: 8, amt: 0.3 });
        b += `<path d="M-79 -158L79 -158.5" stroke="${pembe ? "#C96C88" : "#BFC6CD"}" stroke-width="3" opacity=".7"/>`;
        b += K.piece(id + "kphi", [[-64, -172], [-20, -176], [-22, -170], [-62, -166]], pembe ? "#FFC6D6" : "#E8EEF3", 0, { seg: 10, amt: 0.3, op: 0.8 });
        if (st.yuz !== false) b += K.piece(id + "bl-l", K.ell(-47, -92, 10, 6.5), "#F29AA0", 0, { op: 0.6, seg: 6, amt: 0.3 }) + K.piece(id + "bl-r", K.ell(47, -93, 10, 6.5), "#F29AA0", 0, { op: 0.6, seg: 6, amt: 0.3 });
        b += yuz(st, id, -114, -90, 0.82, govde, 27);
        return s + `<g transform="translate(0 ${K.f1(-lf)})">${b}</g>`;
    }
    function svg(st) {
        const id = st.id ?? st.tur;
        const cizer = { kavanoz, sise, sekerleme, poset, sakizkutu, biskuvi, yogurtkabi }[st.tur] ?? kutu;
        const body = cizer(st, id) + (st.ek ?? "");  // ek: kendi biriminde yapıştırılan parça (bantlı yaprak, püskül)
        const sq = st.sq ?? 1;
        return `<g transform="translate(${K.f1(st.x ?? 0)} ${K.f1(st.y ?? 0)}) rotate(${K.f1(st.egim ?? 0)}) scale(${K.f1((st.s ?? 1) * Math.pow(1 / sq, 0.5) * 1000) / 1000} ${K.f1((st.s ?? 1) * sq * 1000) / 1000})">${body}</g>`;
    }
    G.Sakin = { svg };
})(typeof globalThis !== "undefined" ? globalThis : window);
