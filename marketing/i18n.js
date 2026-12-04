/* PureScan Foods tanıtım sayfası metinleri (tr / en / es).
   Sayılar uygulamadan doğrulandı (2026-12-04): 19 diyet, 22 alerjen (14'ü AB zorunlu), 100+ katkı maddesi.
   window.I18N olarak açılır; app.js data-i18n ile uygular, motion.js etiket ve balon metinlerini okur.
   Kural: kullanıcıya görünen metinde uzun tire (em/en dash) yok. */
(function () {
  const TR = {
    meta: {
      title: `PureScan Foods: Etiketi tara, içinde ne olduğunu gör`,
      desc: `Gıda etiketini tara, katkı maddelerini, E-kodlarını, NOVA ve Nutri-Score değerlerini saniyeler içinde gör. Ailendeki herkesin diyetine ve alerjisine göre kontrol et. iOS ve Android'de ücretsiz.`,
    },
    nav: { tour: `Nasıl çalışır`, wheel: `Lina'nın çarkı`, partners: `İş birlikleri`, faq: `Sorular`, download: `İndir` },
    hero: {
      title: `E471 ne demek? <span class="hl">Rafın önünde</span> öğren.`,
      desc: `Kamerayı içindekiler listesine tut. PureScan Foods her katkı maddesinin ne olduğunu, ürünün ne kadar işlendiğini ve ailende kime uyup kime uymadığını birkaç saniyede gösterir.`,
      note: `iOS ve Android'de ücretsiz. Taramak için hesap açman gerekmez.`,
      scroll: `Kaydır`,
    },
    risk: { ok: `güvenli`, mid: `orta`, bad: `dikkat`, none: `katkı yok` },
    tour: {
      heading: `Lina'yla raf turu`,
      sub: `Aşağı kaydırdıkça Lina rafta ilerler ve önüne çıkan ürünü tarar.`,
      s1: {
        title: `Üç yoldan biriyle tara`,
        text: `Etiketin fotoğrafını çek, barkodu okut ya da içindekiler listesini yapıştır. Hangisi o an kolayına gelirse.`,
        a: `Kamerayla etiket`, b: `Barkod`, c: `Metin yapıştırma`,
      },
      s2: {
        title: `Hangi katkı ne, tek tek görürsün`,
        text: `E-kodları risk sınıfına göre ayrılır. Ürünün ne kadar işlendiğini NOVA ile, besin kalitesini Nutri-Score ile aynı ekranda okursun.`,
      },
      s3: {
        title: `Kavanoza dökseydin ne görürdün?`,
        text: `Uygulama ürünün içeriğini kavanozda katman katman gösterir. 100 gramda kaç kaşık şeker olduğunu görmek, yüzdesini okumaktan daha çok akılda kalıyor.`,
        l0: `Şeker`, l1: `Bitkisel yağ`, l2: `Kakao`, l3: `Fındık`,
        spoons: `yemek kaşığı şeker`,
        note: `Örnek gösterim: kakaolu fındık kreması, 100 g.`,
      },
      s4: {
        title: `Bir tarama, bütün aile`,
        text: `Herkesin diyetini ve alerjisini bir kez gir. Ürün kime uymuyorsa nedenini de söyler. 19 diyet ve 22 alerjen var. Bebeklik ve hamilelik gibi dönemler de hesaba katılır.`,
        m1: `Ayşe, vejetaryen`, m2: `Zeynep, 7 yaşında`, m3: `Deniz, çölyak`,
      },
      s5: {
        title: `Aklına takılanı Guru'ya sor`,
        text: `Guru aile profillerini ve geçmiş taramalarını bilerek cevap verir. Uzun bir makale okumak yerine kendi durumuna dair net bir yanıt alırsın.`,
        q: `Bu bisküvi Zeynep'e uygun mu?`,
        a: `İçinde E129 var. AB bu boya için çocuklara yönelik uyarı istiyor. Geçen hafta taradığın yulaflı bisküvi daha iyi bir seçim.`,
      },
    },
    compare: {
      heading: `İki ürün arasında kaldıysan`,
      text: `Taradığın iki ürünü yan yana koy. Şeker, doymuş yağ ve riskli katkı sayısı tek ekranda karşılaştırılır.`,
      a: `Granola A`, b: `Granola B`,
      sugar: `Şeker`, satfat: `Doymuş yağ`, additives: `Riskli katkı`,
      note: `Örnek değerler.`,
    },
    library: {
      heading: `Cebinde bir katkı sözlüğü`,
      text: `100'den fazla katkı maddesi, AB'deki durumu ve sade bir açıklamasıyla burada. Markette bir E-koduna takılırsan açıp bakarsın.`,
    },
    wheel: {
      heading: `Her hafta Lina'nın çarkı`,
      text: `Haftada bir kez çarkı çevirme hakkın olur. Bazen birkaç tarama hakkı çıkar, bazen reklamsız günler. Şanslıysan bir aylık Premium kuponu. Bazen de boş çıkar, olsun.`,
      p1: `Tarama hakkı`, p2: `Reklamsız günler`, p3: `Bir ay Premium kuponu`, p4: `Arkadaşına hediye kod`, p5: `Tüketim görseli hakkı`,
      small: `Ekstra çevirme satmıyoruz. Hakkın her hafta kendiliğinden yenilenir, ödüller yalnız uygulamada geçerlidir.`,
      seg: [`+3`, `1 AY`, `REKLAMSIZ`, `+5`, `HEDİYE`, `BOŞ`],
    },
    partners: {
      heading: `Birlikte çalıştıklarımız`,
      sub: `Başka uygulamalarla, onların kullanıcılarına özel kampanyalar yapıyoruz.`,
      cta: `Kullanıcılarınız için ortak bir kampanya düşünüyorsanız <a href="mailto:info@septimuslab.com">info@septimuslab.com</a> adresine yazın.`,
      rayist: {
        desc: `Toplu taşıma hatlarını, sefer saatlerini ve rotaları tek uygulamada toplayan bir ulaşım uygulaması.`,
        offer: `Rayİst kullanıcılarına PureScan Foods Premium'un ilk ayı ücretsiz.`,
        how: `Kampanya kodu Rayİst uygulamasında, Teklifler bölümünde seni bekliyor. Rayİst'i indir, kodu oradan al.`,
        fine: `Sonra kodu PureScan Foods'ta Ayarlar'daki "Kampanya kodum var" bölümüne yaz. İlk ay bitmeden iptal etmezsen abonelik mağaza fiyatıyla devam eder.`,
        visit: `Rayİst'i incele`,
      },
    },
    plans: {
      heading: `Ücretsiz başla, istersen Premium'a geç`,
      free: `Ücretsiz`,
      f1: `Her hafta yenilenen tarama ve Guru hakları`,
      f2: `Bir aile profili`,
      f3: `Hesap açmadan kullanım`,
      pro: `Premium`,
      p1: `Sınırsız tarama`,
      p2: `Guru ile sınırsız sohbet`,
      p3: `Sınırsız aile profili`,
      p4: `Reklamsız kullanım`,
      p5: `Fotogerçekçi tüketim görselleri`,
      note: `Premium aylık ya da yıllık yenilenen bir abonelik. Güncel fiyatı uygulamada görürsün.`,
    },
    faq: {
      heading: `Sık sorulanlar`,
      items: [
        { q: `Taramak için hesap açmam gerekiyor mu?`, a: `Hayır, uygulamayı açıp hemen tarayabilirsin. Kampanya kodu kullanmak ya da verilerini başka bir cihaza taşımak istersen giriş yapman yeterli.` },
        { q: `Ücretsiz sürümle neler yapabilirim?`, a: `Her hafta belirli sayıda tarama ve Guru hakkın olur, bir aile profili ekleyebilirsin. Haklar her hafta yenilenir. Premium bu sınırları kaldırır ve reklamları kapatır.` },
        { q: `Kampanya kodunu nereye yazacağım?`, a: `Ayarlar'da "Kampanya kodum var" bölümü var, kodu oraya yaz. Ödül hesabına tanımlanır, cihaz değişse de kaybolmaz.` },
        { q: `Lina'nın çarkı nasıl çalışıyor?`, a: `Her hafta bir ücretsiz çevirme hakkın olur. Çıkan ödül Ödüllerim bölümüne düşer. Ödüller yalnız uygulama içinde geçerli, parayla ek çevirme yok.` },
        { q: `Bu bir tıbbi tavsiye mi?`, a: `Hayır. PureScan Foods tıbbi cihaz değildir, teşhis ya da tedavi önermez. Etiketteki bilgiyi anlaşılır hale getirir. Sağlığınla ilgili kararlar için bir uzmana danış.` },
        { q: `Verilerimi nasıl silerim?`, a: `Uygulamada Ayarlar > Verilerim ve Hesabım bölümünden verilerini ya da hesabını silebilirsin. Başka bir konu için <a href="mailto:info@septimuslab.com">info@septimuslab.com</a> adresine yaz, genelde 1-3 iş günü içinde dönüyoruz.` },
      ],
    },
    cta: {
      heading: `Bir sonraki alışverişte rafın önünde dene.`,
      text: `Uygulama ücretsiz. İlk taramanı hesap açmadan yaparsın.`,
    },
    lina: {
      label: `PureScan Foods'u indir`,
      bubbles: [`Bana dokun, seni mağazaya götüreyim.`, `Rafta görüşürüz!`, `İndirmesi ücretsiz.`],
    },
    footer: {
      tagline: `Sağlıklı yaşam için teknoloji.`,
      product: `Ürün`, legal: `Yasal`, company: `Şirket`,
      privacy: `Gizlilik Politikası`, terms: `Kullanım Koşulları`, support: `Destek`, contact: `İletişim`,
      rights: `Tüm hakları saklıdır.`,
      disclaimer: `PureScan Foods tıbbi tavsiye vermez. Yapay zeka destekli analizler yalnızca bilgilendirme amaçlıdır.`,
    },
  };

  const EN = {
    meta: {
      title: `PureScan Foods: Scan the label, see what's inside`,
      desc: `Scan a food label and see its additives, E-codes, NOVA level and Nutri-Score in seconds. Check it against everyone's diet and allergies in your family. Free on iOS and Android.`,
    },
    nav: { tour: `How it works`, wheel: `Lina's wheel`, partners: `Partners`, faq: `FAQ`, download: `Download` },
    hero: {
      title: `What is E471? <span class="hl">Find out</span> at the shelf.`,
      desc: `Point your camera at the ingredients list. In a few seconds PureScan Foods tells you what each additive is, how processed the product is, and who in your family it suits.`,
      note: `Free on iOS and Android. You don't need an account to scan.`,
      scroll: `Scroll`,
    },
    risk: { ok: `safe`, mid: `moderate`, bad: `caution`, none: `no additives` },
    tour: {
      heading: `A shelf tour with Lina`,
      sub: `Scroll down and Lina rolls along the shelf, scanning whatever she passes.`,
      s1: {
        title: `Scan it one of three ways`,
        text: `Take a photo of the label, scan the barcode or paste the ingredients list. Whichever is easiest at the time.`,
        a: `Label photo`, b: `Barcode`, c: `Pasted text`,
      },
      s2: {
        title: `See what every additive is`,
        text: `E-codes are sorted by risk class. NOVA shows how processed the product is and Nutri-Score rates its nutrition, both on the same screen.`,
      },
      s3: {
        title: `If you poured it into a jar`,
        text: `The app shows what's inside as layers in a jar. Seeing how many spoons of sugar are in 100 grams stays with you longer than a percentage does.`,
        l0: `Sugar`, l1: `Vegetable oil`, l2: `Cocoa`, l3: `Hazelnuts`,
        spoons: `tablespoons of sugar`,
        note: `Example: cocoa hazelnut spread, 100 g.`,
      },
      s4: {
        title: `One scan, the whole family`,
        text: `Enter everyone's diet and allergies once. If a product doesn't suit someone, the app tells you why. It covers 19 diets and 22 allergens, and life stages like infancy and pregnancy are taken into account.`,
        m1: `Ayşe, vegetarian`, m2: `Zeynep, age 7`, m3: `Deniz, coeliac`,
      },
      s5: {
        title: `Ask Guru whatever is bugging you`,
        text: `Guru knows your family profiles and past scans, so you get a straight answer about your own situation instead of a long article.`,
        q: `Is this biscuit okay for Zeynep?`,
        a: `It contains E129. The EU requires a warning about this dye for children. The oat biscuit you scanned last week is a better pick.`,
      },
    },
    compare: {
      heading: `Stuck between two products?`,
      text: `Put two scanned products side by side. Sugar, saturated fat and risky additives are compared on one screen.`,
      a: `Granola A`, b: `Granola B`,
      sugar: `Sugar`, satfat: `Saturated fat`, additives: `Risky additives`,
      note: `Example values.`,
    },
    library: {
      heading: `An additive dictionary in your pocket`,
      text: `Over 100 additives, each with its EU status and a plain explanation. When an E-code stumps you at the store, look it up.`,
    },
    wheel: {
      heading: `Lina's wheel, every week`,
      text: `You get one free spin a week. Sometimes it lands on a few extra scans, sometimes on ad-free days. If you're lucky, a month of Premium. Sometimes nothing, which is fine too.`,
      p1: `Extra scans`, p2: `Ad-free days`, p3: `A month of Premium`, p4: `A gift code for a friend`, p5: `Consumption visual credits`,
      small: `We don't sell extra spins. Your spin comes back every week, and prizes only work inside the app.`,
      seg: [`+3`, `1 MONTH`, `NO ADS`, `+5`, `GIFT`, `EMPTY`],
    },
    partners: {
      heading: `Who we work with`,
      sub: `We team up with other apps on offers made for their users.`,
      cta: `Thinking about a joint offer for your users? Write to <a href="mailto:info@septimuslab.com">info@septimuslab.com</a>.`,
      rayist: {
        desc: `A transit app that puts public transport lines, timetables and routes in one place.`,
        offer: `Rayİst users get their first month of PureScan Foods Premium free.`,
        how: `The offer code is waiting in the Rayİst app, in the Offers section. Download Rayİst and get it there.`,
        fine: `Then enter it in PureScan Foods under Settings, "I have a campaign code". If you don't cancel before the first month ends, the subscription continues at the store price.`,
        visit: `Explore Rayİst`,
      },
    },
    plans: {
      heading: `Start free, upgrade if you want to`,
      free: `Free`,
      f1: `Scans and Guru chats that renew every week`,
      f2: `One family profile`,
      f3: `No account needed`,
      pro: `Premium`,
      p1: `Unlimited scans`,
      p2: `Unlimited Guru chats`,
      p3: `Unlimited family profiles`,
      p4: `No ads`,
      p5: `Photo-real consumption visuals`,
      note: `Premium is a subscription that renews monthly or yearly. You'll see the current price in the app.`,
    },
    faq: {
      heading: `Questions people ask`,
      items: [
        { q: `Do I need an account to scan?`, a: `No, open the app and scan right away. You only need to sign in to redeem an offer code or move your data to another device.` },
        { q: `What can I do on the free plan?`, a: `You get a set number of scans and Guru chats each week, plus one family profile. They renew every week. Premium removes the limits and turns off ads.` },
        { q: `Where do I enter an offer code?`, a: `Go to Settings and open "I have a campaign code". The reward is added to your account, so it stays with you if you change phones.` },
        { q: `How does Lina's wheel work?`, a: `You get one free spin every week. Whatever you win goes to My Rewards. Prizes only work inside the app, and there are no paid extra spins.` },
        { q: `Is this medical advice?`, a: `No. PureScan Foods is not a medical device and doesn't diagnose or recommend treatment. It makes the information on the label easier to understand. Talk to a professional about health decisions.` },
        { q: `How do I delete my data?`, a: `In the app, go to Settings, then My Data &amp; Account to delete your data or your account. For anything else, write to <a href="mailto:info@septimuslab.com">info@septimuslab.com</a>. We usually reply within 1-3 business days.` },
      ],
    },
    cta: {
      heading: `Try it at the shelf on your next grocery run.`,
      text: `The app is free, and your first scan doesn't need an account.`,
    },
    lina: {
      label: `Download PureScan Foods`,
      bubbles: [`Tap me, I'll take you to the store.`, `See you at the shelf!`, `It's free to download.`],
    },
    footer: {
      tagline: `Technology for healthy living.`,
      product: `Product`, legal: `Legal`, company: `Company`,
      privacy: `Privacy Policy`, terms: `Terms of Use`, support: `Support`, contact: `Contact`,
      rights: `All rights reserved.`,
      disclaimer: `PureScan Foods does not provide medical advice. AI-powered analyses are for information only.`,
    },
  };

  const ES = {
    meta: {
      title: `PureScan Foods: Escanea la etiqueta y mira qué lleva`,
      desc: `Escanea una etiqueta y ve en segundos sus aditivos, códigos E, nivel NOVA y Nutri-Score. Compruébalo con la dieta y las alergias de cada persona de tu familia. Gratis en iOS y Android.`,
    },
    nav: { tour: `Cómo funciona`, wheel: `La ruleta de Lina`, partners: `Colaboraciones`, faq: `Preguntas`, download: `Descargar` },
    hero: {
      title: `¿Qué es el E471? <span class="hl">Descúbrelo</span> frente al estante.`,
      desc: `Apunta la cámara a la lista de ingredientes. En pocos segundos PureScan Foods te dice qué es cada aditivo, cuánto procesado está el producto y a quién de tu familia le conviene.`,
      note: `Gratis en iOS y Android. No necesitas cuenta para escanear.`,
      scroll: `Desliza`,
    },
    risk: { ok: `seguro`, mid: `moderado`, bad: `precaución`, none: `sin aditivos` },
    tour: {
      heading: `Un paseo por el estante con Lina`,
      sub: `Al bajar, Lina rueda por el estante y escanea lo que encuentra.`,
      s1: {
        title: `Escanea de una de tres formas`,
        text: `Haz una foto de la etiqueta, escanea el código de barras o pega la lista de ingredientes. La que te resulte más cómoda en ese momento.`,
        a: `Foto de la etiqueta`, b: `Código de barras`, c: `Texto pegado`,
      },
      s2: {
        title: `Ves qué es cada aditivo`,
        text: `Los códigos E se ordenan por nivel de riesgo. NOVA indica cuánto procesado está el producto y Nutri-Score su calidad nutricional, en la misma pantalla.`,
      },
      s3: {
        title: `Si lo vertieras en un tarro`,
        text: `La app muestra lo que lleva el producto en capas dentro de un tarro. Ver cuántas cucharadas de azúcar hay en 100 gramos se recuerda mejor que un porcentaje.`,
        l0: `Azúcar`, l1: `Aceite vegetal`, l2: `Cacao`, l3: `Avellanas`,
        spoons: `cucharadas de azúcar`,
        note: `Ejemplo: crema de cacao y avellanas, 100 g.`,
      },
      s4: {
        title: `Un escaneo para toda la familia`,
        text: `Introduce una vez la dieta y las alergias de cada persona. Si un producto no le conviene a alguien, la app te dice por qué. Hay 19 dietas y 22 alérgenos, y también cuentan etapas como la infancia o el embarazo.`,
        m1: `Ayşe, vegetariana`, m2: `Zeynep, 7 años`, m3: `Deniz, celíaco`,
      },
      s5: {
        title: `Pregúntale a Guru lo que te ronda`,
        text: `Guru conoce los perfiles de tu familia y tus escaneos anteriores, así que te responde sobre tu caso en lugar de darte un artículo largo.`,
        q: `¿Esta galleta es apta para Zeynep?`,
        a: `Lleva E129. La UE exige una advertencia sobre este colorante para niños. La galleta de avena que escaneaste la semana pasada es mejor opción.`,
      },
    },
    compare: {
      heading: `¿Dudas entre dos productos?`,
      text: `Pon dos productos escaneados uno al lado del otro. Azúcar, grasas saturadas y aditivos de riesgo se comparan en una sola pantalla.`,
      a: `Granola A`, b: `Granola B`,
      sugar: `Azúcar`, satfat: `Grasas saturadas`, additives: `Aditivos de riesgo`,
      note: `Valores de ejemplo.`,
    },
    library: {
      heading: `Un diccionario de aditivos en el bolsillo`,
      text: `Más de 100 aditivos, cada uno con su estado en la UE y una explicación sencilla. Si un código E te despista en el súper, lo consultas.`,
    },
    wheel: {
      heading: `La ruleta de Lina, cada semana`,
      text: `Tienes un giro gratis por semana. A veces salen unos escaneos extra, a veces unos días sin anuncios. Con suerte, un mes de Premium. A veces nada, y no pasa nada.`,
      p1: `Escaneos extra`, p2: `Días sin anuncios`, p3: `Un mes de Premium`, p4: `Un código de regalo para un amigo`, p5: `Créditos de visual de consumo`,
      small: `No vendemos giros extra. Tu giro vuelve cada semana y los premios solo valen dentro de la app.`,
      seg: [`+3`, `1 MES`, `SIN ADS`, `+5`, `REGALO`, `VACÍO`],
    },
    partners: {
      heading: `Con quién trabajamos`,
      sub: `Hacemos ofertas conjuntas con otras apps, pensadas para sus usuarios.`,
      cta: `¿Piensas en una oferta conjunta para tus usuarios? Escríbenos a <a href="mailto:info@septimuslab.com">info@septimuslab.com</a>.`,
      rayist: {
        desc: `Una app de transporte que reúne líneas, horarios y rutas de transporte público en un solo lugar.`,
        offer: `Los usuarios de Rayİst tienen gratis el primer mes de PureScan Foods Premium.`,
        how: `El código te espera en la app de Rayİst, en la sección de ofertas. Descarga Rayİst y consíguelo allí.`,
        fine: `Después escríbelo en PureScan Foods, en Ajustes, "Tengo un código de campaña". Si no cancelas antes de que termine el primer mes, la suscripción sigue al precio de la tienda.`,
        visit: `Conoce Rayİst`,
      },
    },
    plans: {
      heading: `Empieza gratis y pásate a Premium si quieres`,
      free: `Gratis`,
      f1: `Escaneos y chats con Guru que se renuevan cada semana`,
      f2: `Un perfil familiar`,
      f3: `Sin necesidad de cuenta`,
      pro: `Premium`,
      p1: `Escaneos ilimitados`,
      p2: `Chats ilimitados con Guru`,
      p3: `Perfiles familiares ilimitados`,
      p4: `Sin anuncios`,
      p5: `Visuales de consumo fotorrealistas`,
      note: `Premium es una suscripción que se renueva cada mes o cada año. Verás el precio actual en la app.`,
    },
    faq: {
      heading: `Preguntas frecuentes`,
      items: [
        { q: `¿Necesito una cuenta para escanear?`, a: `No, abre la app y escanea al momento. Solo tienes que iniciar sesión para usar un código de campaña o pasar tus datos a otro dispositivo.` },
        { q: `¿Qué puedo hacer con la versión gratuita?`, a: `Cada semana tienes un número de escaneos y chats con Guru, y puedes añadir un perfil familiar. Se renuevan cada semana. Premium quita los límites y los anuncios.` },
        { q: `¿Dónde escribo el código de campaña?`, a: `En Ajustes, en "Tengo un código de campaña". El premio se guarda en tu cuenta, así que no lo pierdes si cambias de móvil.` },
        { q: `¿Cómo funciona la ruleta de Lina?`, a: `Tienes un giro gratis cada semana. Lo que ganes va a Mis Premios. Los premios solo valen dentro de la app y no hay giros extra de pago.` },
        { q: `¿Es un consejo médico?`, a: `No. PureScan Foods no es un dispositivo médico y no diagnostica ni recomienda tratamientos. Hace más fácil entender lo que dice la etiqueta. Para decisiones de salud, consulta a un profesional.` },
        { q: `¿Cómo borro mis datos?`, a: `En la app, ve a Ajustes, Mis Datos y Cuenta, y borra tus datos o tu cuenta. Para cualquier otra cosa escribe a <a href="mailto:info@septimuslab.com">info@septimuslab.com</a>. Solemos responder en 1-3 días laborables.` },
      ],
    },
    cta: {
      heading: `Pruébalo frente al estante en tu próxima compra.`,
      text: `La app es gratis y tu primer escaneo no necesita cuenta.`,
    },
    lina: {
      label: `Descargar PureScan Foods`,
      bubbles: [`Tócame y te llevo a la tienda.`, `¡Nos vemos en el estante!`, `Descargarla es gratis.`],
    },
    footer: {
      tagline: `Tecnología para una vida saludable.`,
      product: `Producto`, legal: `Legal`, company: `Empresa`,
      privacy: `Política de Privacidad`, terms: `Términos de Uso`, support: `Soporte`, contact: `Contacto`,
      rights: `Todos los derechos reservados.`,
      disclaimer: `PureScan Foods no ofrece consejo médico. Los análisis con IA son solo informativos.`,
    },
  };

  window.I18N = { tr: TR, en: EN, es: ES };
})();
