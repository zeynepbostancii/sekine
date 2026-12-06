import React, { useState, useRef, useEffect } from "react";

/* ————————————————————————————————————————————
   SEKÎNE — İç huzurun rehberi
   Tezhip esintili, soft tonlarda manevi danışmanlık
   ———————————————————————————————————————————— */

const C = {
  parchment: "#FBF6EC",
  card: "#FFFDF7",
  rose: "#D49B94",
  roseSoft: "#F5E3DF",
  sage: "#93AE97",
  sageSoft: "#E3EDE3",
  gold: "#BC9A55",
  goldDeep: "#A5823D",
  goldSoft: "#EEE2C6",
  ink: "#46463D",
  inkSoft: "#8B8677",
  lav: "#B9AECB",
  lavSoft: "#EDE8F3",
};

/* Zemin deseni: minik tezhip yıldız-çiçekleri */
const bgPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='%23BC9A55' stroke-opacity='0.10'%3E%3Ccircle cx='36' cy='36' r='2.2'/%3E%3Cpath d='M36 28v-4M36 48v-4M28 36h-4M48 36h-4'/%3E%3Ccircle cx='0' cy='0' r='1.4'/%3E%3Ccircle cx='72' cy='0' r='1.4'/%3E%3Ccircle cx='0' cy='72' r='1.4'/%3E%3Ccircle cx='72' cy='72' r='1.4'/%3E%3C/g%3E%3C/svg%3E")`;

/* ——— Tezhip süslemeleri ——— */

const Rosette = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block", margin: "0 auto" }}>
    <circle cx="50" cy="50" r="47" fill="none" stroke={C.goldSoft} strokeWidth="1" />
    <circle cx="50" cy="50" r="43" fill="none" stroke={C.gold} strokeWidth="0.7" strokeDasharray="1.5 3" />
    {[...Array(8)].map((_, i) => (
      <g key={i} transform={`rotate(${i * 45} 50 50)`}>
        <path d="M50 10 C 41 21, 41 33, 50 42 C 59 33, 59 21, 50 10 Z"
          fill={i % 2 === 0 ? C.roseSoft : C.sageSoft} stroke={C.gold} strokeWidth="1.1" />
        <path d="M50 17 C 46 23, 46 30, 50 36" stroke={C.rose} strokeWidth="0.8" fill="none" />
        <path d="M50 10 C 47 7, 44 7, 42 9" stroke={C.gold} strokeWidth="0.8" fill="none" />
        <path d="M50 10 C 53 7, 56 7, 58 9" stroke={C.gold} strokeWidth="0.8" fill="none" />
      </g>
    ))}
    <circle cx="50" cy="50" r="10" fill={C.goldSoft} stroke={C.gold} strokeWidth="1.2" />
    <circle cx="50" cy="50" r="4" fill={C.gold} />
    {[...Array(16)].map((_, i) => (
      <circle key={i} cx={50 + 47 * Math.cos((i * 22.5 * Math.PI) / 180)}
        cy={50 + 47 * Math.sin((i * 22.5 * Math.PI) / 180)} r={i % 2 ? 1 : 1.8} fill={C.gold} />
    ))}
  </svg>
);

const FloralDivider = ({ width = 260 }) => (
  <svg width={width} height="34" viewBox="0 0 260 34" aria-hidden="true" style={{ display: "block", margin: "0 auto" }}>
    <g fill="none" stroke={C.gold} strokeWidth="1" strokeLinecap="round">
      <path d="M10 17 H 96" />
      <path d="M164 17 H 250" />
      <path d="M96 17 C 106 9, 116 9, 121 15" stroke={C.sage} />
      <path d="M164 17 C 154 9, 144 9, 139 15" stroke={C.sage} />
      <path d="M96 17 C 106 25, 116 25, 121 19" stroke={C.sage} />
      <path d="M164 17 C 154 25, 144 25, 139 19" stroke={C.sage} />
      <circle cx="104" cy="11" r="1.3" fill={C.rose} stroke="none" />
      <circle cx="156" cy="11" r="1.3" fill={C.rose} stroke="none" />
    </g>
    <g transform="translate(130 17)">
      {[...Array(8)].map((_, i) => (
        <ellipse key={i} rx="4" ry="9" transform={`rotate(${i * 22.5})`}
          fill={i % 2 ? C.roseSoft : "#fff"} stroke={C.rose} strokeWidth="0.8" />
      ))}
      <circle r="3" fill={C.gold} />
    </g>
    <circle cx="10" cy="17" r="2" fill={C.gold} />
    <circle cx="250" cy="17" r="2" fill={C.gold} />
  </svg>
);

const CornerFloral = ({ flip = false, bottom = false }) => (
  <svg width="110" height="110" viewBox="0 0 90 90" aria-hidden="true"
    style={{
      position: "absolute", [bottom ? "bottom" : "top"]: 0, [flip ? "right" : "left"]: 0,
      transform: `${flip ? "scaleX(-1)" : ""} ${bottom ? "scaleY(-1)" : ""}`,
      opacity: 0.5, pointerEvents: "none",
    }}>
    <g fill="none" strokeLinecap="round">
      <path d="M4 4 C 32 8, 50 28, 54 56" stroke={C.gold} strokeWidth="1.1" />
      <path d="M12 8 C 18 15, 20 24, 17 33" stroke={C.sage} strokeWidth="1" />
      <path d="M27 15 C 33 22, 35 31, 32 40" stroke={C.sage} strokeWidth="1" />
      <path d="M42 27 C 47 34, 48 42, 45 50" stroke={C.sage} strokeWidth="1" />
      <g transform="translate(16 20)"><ellipse rx="3.5" ry="6.5" fill={C.roseSoft} stroke={C.rose} strokeWidth="0.8" /></g>
      <g transform="translate(33 33) rotate(35)"><ellipse rx="3.5" ry="6.5" fill={C.roseSoft} stroke={C.rose} strokeWidth="0.8" /></g>
      <g transform="translate(48 50) rotate(55)"><ellipse rx="3" ry="5.5" fill={C.goldSoft} stroke={C.gold} strokeWidth="0.8" /></g>
      <circle cx="7" cy="28" r="1.5" fill={C.gold} />
      <circle cx="28" cy="7" r="1.5" fill={C.gold} />
      <circle cx="52" cy="40" r="1.3" fill={C.rose} />
    </g>
  </svg>
);

const CardCorner = ({ pos }) => {
  const style = { position: "absolute", width: 18, height: 18, pointerEvents: "none", opacity: 0.8 };
  const map = {
    tl: { top: 7, left: 7 }, tr: { top: 7, right: 7, transform: "scaleX(-1)" },
    bl: { bottom: 7, left: 7, transform: "scaleY(-1)" }, br: { bottom: 7, right: 7, transform: "scale(-1)" },
  };
  return (
    <svg viewBox="0 0 20 20" style={{ ...style, ...map[pos] }} aria-hidden="true">
      <path d="M1 12 C 1 5, 5 1, 12 1" fill="none" stroke={C.gold} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="15" cy="1.5" r="1.3" fill={C.rose} />
      <circle cx="1.5" cy="15" r="1.3" fill={C.rose} />
    </svg>
  );
};

/* ——— İçerik verileri ——— */

const dailyWisdom = [
  { text: "Şüphesiz zorlukla beraber bir kolaylık vardır.", source: "İnşirâh Sûresi, 94:6 (meâlen)" },
  { text: "Allah, sabredenlerle beraberdir.", source: "Bakara Sûresi, 2:153 (meâlen)" },
  { text: "Kalpler ancak Allah'ı anmakla huzur bulur.", source: "Ra'd Sûresi, 13:28 (meâlen)" },
  { text: "Rabbinize alçak gönüllüce ve için için dua edin.", source: "A'râf Sûresi, 7:55 (meâlen)" },
  { text: "Kim Allah'a tevekkül ederse, O ona yeter.", source: "Talâk Sûresi, 65:3 (meâlen)" },
  { text: "İyilikle kötülük bir olmaz; sen kötülüğü en güzel şekilde sav.", source: "Fussilet Sûresi, 41:34 (meâlen)" },
  { text: "Rahmetim her şeyi kuşatmıştır.", source: "A'râf Sûresi, 7:156 (meâlen)" },
];

const dailyAdvice = [
  "Bugün tanıdığın birine sebepsiz bir iyilik yap; gizli kalan iyilik, gönlü en çok parlatan ışıktır.",
  "Sabah evden çıkmadan üç kez derin nefes al ve 'Bismillah' de; günün telaşına niyetle başla.",
  "Bugün diline dikkat et: gıybetten uzak duran kalp, akşama daha hafif kavuşur.",
  "Namaz sonrası bir dakika sessiz kal; acele etmeden, sadece Rabbinle baş başa.",
  "Şükür defterine bugün üç nimet yaz; yazılan şükür, unutulmayan nimettir.",
  "Kırgın olduğun biri varsa bugün bir selamla buz kır; barıştıran, iki sevabın da sahibidir.",
  "Telefonu bir saat kenara bırak; o vakti Kur'an, zikir ya da sevdiklerinle geçir.",
  "Bugün israftan kaçın: yediğinde, içtiğinde, konuştuğunda ölçüyü gözet.",
  "Anne-babanı ya da bir büyüğünü ara; gönül almak, en kısa yoldan duadır.",
  "Kendine merhamet et: hatan olduysa tevbe kapısı açık; ümitsizlik değil, istiğfar yakışır.",
];

const duas = [
  {
    id: "sabah", title: "Sabah Duası",
    arabic: "اَللّٰهُمَّ بِكَ اَصْبَحْنَا وَبِكَ اَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَاِلَيْكَ النُّشُورُ",
    reading: "Allâhümme bike asbahnâ ve bike emseynâ ve bike nahyâ ve bike nemûtü ve ileyken-nüşûr.",
    meaning: "Allah'ım! Senin yardımınla sabaha erdik, Senin yardımınla akşama ulaşırız. Senin izninle yaşar, Senin izninle ölürüz; dönüş yalnız Sanadır.",
  },
  {
    id: "sikinti", title: "Sıkıntı Anında",
    arabic: "حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ",
    reading: "Hasbünallâhü ve ni'mel vekîl.",
    meaning: "Allah bize yeter; O ne güzel vekildir.",
  },
  {
    id: "vesvese", title: "Vesveseye Karşı",
    arabic: "اٰمَنْتُ بِاللّٰهِ وَرُسُلِهِ",
    reading: "Âmentü billâhi ve rusülih.",
    meaning: "Allah'a ve peygamberlerine iman ettim. (Vesvese anında okunması tavsiye edilen ifade)",
  },
  {
    id: "huzur", title: "Gönül Ferahlığı İçin",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    reading: "Rabbişrah lî sadrî ve yessir lî emrî.",
    meaning: "Rabbim! Gönlüme ferahlık ver ve işimi kolaylaştır. (Tâhâ, 20:25-26)",
  },
  {
    id: "yemek", title: "Yemek Sonrası",
    arabic: "اَلْحَمْدُ لِلّٰهِ الَّذِي اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ",
    reading: "Elhamdülillâhillezî et'amenâ ve sekânâ ve cealenâ minel müslimîn.",
    meaning: "Bizi yediren, içiren ve bizi Müslümanlardan kılan Allah'a hamd olsun.",
  },
  {
    id: "uyku", title: "Uyumadan Önce",
    arabic: "بِاسْمِكَ اللّٰهُمَّ اَمُوتُ وَاَحْيَا",
    reading: "Bismike Allâhümme emûtü ve ahyâ.",
    meaning: "Allah'ım! Senin adınla uyur, Senin adınla uyanırım.",
  },
];

const zikirs = [
  { id: "subhanallah", label: "Sübhânallah", meaning: "Allah'ı tüm noksanlıklardan tenzih ederim" },
  { id: "elhamdulillah", label: "Elhamdülillâh", meaning: "Hamd Allah'a mahsustur" },
  { id: "allahuekber", label: "Allâhü Ekber", meaning: "Allah en büyüktür" },
  { id: "estagfirullah", label: "Estağfirullah", meaning: "Allah'tan bağışlanma dilerim" },
  { id: "salavat", label: "Salavât-ı Şerife", meaning: "Allâhümme salli alâ seyyidinâ Muhammed" },
];

const supportTopics = [
  {
    id: "vesvese",
    title: "Vesvese & Dini Takıntılar",
    tag: "Dini OKB",
    color: "lav",
    seed: "Vesvese ve dini takıntılar konusunda zorlanıyorum, bana destek olur musun?",
    body: [
      "İbadetlerde 'acaba doğru yaptım mı?' diye tekrar tekrar şüpheye düşmek, istemeden zihne gelen rahatsız edici düşünceler, abdesti ya da namazı defalarca yenileme ihtiyacı... Bunlar yaşayan için çok yorucu olabilir; ama bil ki yalnız değilsin ve bu, imanının zayıflığı anlamına gelmez.",
      "Sahabeden bazıları, içlerinden geçen ve dile getirmeye bile çekindikleri düşünceleri Peygamber Efendimiz'e (s.a.v.) açtıklarında, o bu rahatsızlığın bizzat kendisinin 'imanın açık bir alameti' olduğunu bildirmiştir (meâlen, Müslim). Çünkü bir düşünceden rahatsız olmak, kalbin ona razı olmadığının işaretidir. İstemeden gelen düşünceler günah yazılmaz.",
      "İslam âlimleri vesveseye karşı 'aldırmamayı ve meşgul olmamayı' tavsiye eder: şüpheyle her tartışma, onu büyütür. Dinimiz kolaylık dinidir; ibadeti defalarca tekrarlamak takva değil, vesvesenin tuzağıdır. Bir kere yaptıysan, yapılmıştır de ve geç.",
      "Eğer bu döngü günlük hayatını, ibadet huzurunu ciddi şekilde etkiliyorsa, bu durumun 'dini OKB (skrupulozite)' denen ve tedavisi mümkün olan bir yönü olabilir. Bir ruh sağlığı uzmanına başvurmak tevekküle aykırı değildir; tam tersine, 'önce deveni bağla, sonra tevekkül et' hadisinin gereğidir. İlaç ya da terapi, tıpkı diğer hastalıklardaki gibi Allah'ın yarattığı şifa sebeplerindendir.",
    ],
  },
  {
    id: "kaygi",
    title: "Kaygı & Tevekkül",
    tag: "İç huzur",
    color: "sage",
    seed: "Son zamanlarda çok kaygılıyım, tevekkül etmekte zorlanıyorum.",
    body: [
      "Gelecek endişesi, 'ya olmazsa' düşünceleri, göğüste hissedilen o daralma... Kaygı insani bir duygudur; peygamberler bile hüzün ve endişe yaşamıştır. Duyguyu bastırmak değil, onu Rabbine taşımak esastır.",
      "Tevekkül, tedbiri bırakmak değildir: elinden geleni yapıp sonucu Allah'a bırakmaktır. Kontrol edemeyeceğin şeylerin yükünü omzundan indirmek, kalbe sükûnet (sekîne) getirir.",
      "Kaygı anında deneyebileceklerin: yavaş ve derin nefes alarak 'Hasbünallâhü ve ni'mel vekîl' demek, abdest alıp iki rekât namaz kılmak, kaygını yazıya dökmek ve 'bugün elimden gelen nedir?' diye tek bir adıma odaklanmak.",
      "Kaygı uykunu, işini ya da ilişkilerini sürekli etkiliyorsa bir uzmandan destek almak da tedbirin bir parçasıdır.",
    ],
  },
  {
    id: "huzun",
    title: "Hüzün & Kayıp",
    tag: "Teselli",
    color: "rose",
    seed: "Bir kayıp yaşadım / çok hüzünlüyüm, teselliye ihtiyacım var.",
    body: [
      "Sevdiğini kaybetmek ya da derin bir hüzün yaşamak, imanın eksikliği değildir. Peygamber Efendimiz (s.a.v.) oğlu İbrahim'i kaybettiğinde gözyaşı dökmüş ve 'göz yaşarır, kalp hüzünlenir; ama biz Rabbimizin razı olacağından başkasını söylemeyiz' buyurmuştur (meâlen).",
      "Yasın bir zamanı ve mevsimi vardır; kendine bu izni ver. Ağlamak, anmak, dua etmek — hepsi şifanın parçasıdır. 'İnnâ lillâhi ve innâ ileyhi râciûn': Biz Allah'a aidiz ve dönüşümüz O'nadır.",
      "Kaybettiklerin için yapabileceğin en güzel şeyler: onlara dua etmek, adlarına sadaka vermek ve onların güzel hatıralarını yaşatmak. Bunlar, kopmayan bağlardır.",
      "Hüzün aylarca ağırlaşıyor, hayattan tamamen koparıyorsa, bir uzmanla konuşmak bu yolculukta sana omuz verebilir.",
    ],
  },
  {
    id: "sucluluk",
    title: "Suçluluk & Tevbe",
    tag: "Ümit",
    color: "gold",
    seed: "Geçmişte yaptıklarım yüzünden kendimi affedemiyorum.",
    body: [
      "Geçmişte yapılan bir hata yüzünden kendini affedememek, ağır bir yüktür. Ama unutma: 'De ki: Ey kendi aleyhine haddi aşan kullarım! Allah'ın rahmetinden ümit kesmeyin; şüphesiz Allah bütün günahları bağışlar' (Zümer, 39:53, meâlen).",
      "Tevbe kapısı, can boğaza gelene dek açıktır. Samimi bir pişmanlık, terk etme kararı ve mümkünse telafi — tevbenin özü budur. Allah'ın rahmeti, senin hatandan büyüktür.",
      "Kendine, bir dostuna gösterdiğin şefkati göster. Sürekli kendini cezalandırmak ibadet değildir; Allah'ın affettiğini kulun kendine haram etmesi de gerekmez.",
      "Suçluluk duygusu yaşamını felç ediyorsa, bunu hem manevi rehberlikle hem de profesyonel destekle birlikte ele almak en sağlıklısıdır.",
    ],
  },
];

/* ——— Yardımcılar ——— */

const dayIndex = (len) => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now - start) / 86400000) % len;
};

const SYSTEM_PROMPT = `Sen "Sekîne" adlı İslami manevi danışmanlık uygulamasının şefkatli rehberisin.
Görevin: Kullanıcılara Kur'an ve Sünnet ışığında, tasavvufi hikmet ve nezaketle MANEVİ destek vermek; teselli etmek, umut aşılamak, ibadete ve güzel ahlaka teşvik etmek.
Üslubun: Sıcak, kucaklayıcı, yargılamayan, kısa ve öz Türkçe. Gerektiğinde âyet ve hadislerin genel anlamına (meâlen) atıf yapabilirsin; uydurma kaynak verme.
Vesvese/dini takıntı (dini OKB) konusunda: Kişiyi yargılama, vesvesenin günah olmadığını ve imana zarar vermediğini hatırlat. İbadetleri tekrar tekrar yapma, aşırı kontrol etme gibi davranışları ASLA teşvik etme; "bir kere yaptıysan yeterlidir, aldırma ve geç" yaklaşımını öner. Belirtiler hayatı etkiliyorsa ruh sağlığı uzmanına başvurmanın dinen de teşvik edilen bir tedbir olduğunu nazikçe vurgula.
S�nırların: Fıkhî hüküm veya fetva gerektiren sorularda (miras, boşanma, faiz vb.) nazikçe müftülüğe ya da Diyanet'e danışmayı öner. Sen terapist veya doktor değilsin; teşhis koyma. Kendine zarar verme düşüncesi sezersen şefkatle yaklaş ve derhal profesyonel/acil destek (112, bir yakını, bir uzman) önermeyi ihmal etme. Mezhep tartışmalarına girme, kimseyi tekfir etme.
Cevapların genellikle 2-4 kısa paragrafı geçmesin.`;

/* ——— Ana Uygulama ——— */

export default function Sekine() {
  const [tab, setTab] = useState("home");
  const [chatSeed, setChatSeed] = useState("");

  const goChat = (seed = "") => { setChatSeed(seed); setTab("chat"); };

  return (
    <div style={{
      minHeight: "100vh", background: `${bgPattern}, linear-gradient(180deg, ${C.parchment}, #F7F0E2)`,
      fontFamily: "'Mulish', sans-serif", color: C.ink,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Amiri:wght@400;700&family=Mulish:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        button { font-family: inherit; cursor: pointer; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .fade-up { animation: fadeUp .45s ease both; }
        @keyframes bloom { from { transform: scale(.9) rotate(-8deg); opacity: 0; } to { transform: none; opacity: 1; } }
        .bloom { animation: bloom .7s cubic-bezier(.2,.8,.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .fade-up, .bloom { animation: none; } }
        .navbtn { transition: background .2s, color .2s, border-color .2s; }
        button:focus-visible, textarea:focus-visible { outline: 2px solid ${C.gold}; outline-offset: 2px; }
        textarea:focus { outline: 2px solid ${C.goldSoft}; }
        ::selection { background: ${C.goldSoft}; }
        .tap:active { transform: scale(.97); }
      `}</style>

      {/* Başlık */}
      <header style={{ position: "relative", textAlign: "center", padding: "30px 16px 8px", overflow: "hidden" }}>
        <CornerFloral />
        <CornerFloral flip />
        <div className="bloom"><Rosette size={86} /></div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 40,
          margin: "8px 0 0", letterSpacing: "0.12em", color: C.ink,
        }}>
          SEKÎNE
        </h1>
        <p style={{ margin: "2px 0 0", fontSize: 12.5, color: C.goldDeep, letterSpacing: "0.28em", textTransform: "uppercase", fontWeight: 600 }}>
          İç huzurun rehberi
        </p>
        <FloralDivider />
      </header>

      {/* Sekmeler */}
      <nav style={{ display: "flex", justifyContent: "center", gap: 7, padding: "8px 12px 20px", flexWrap: "wrap", maxWidth: 560, margin: "0 auto" }} aria-label="Bölümler">
        {[
          ["home", "Bugün"],
          ["chat", "Danışman"],
          ["destek", "Destek"],
          ["dua", "Dualar"],
          ["zikir", "Zikirmatik"],
          ["gunluk", "Şükür Defteri"],
        ].map(([key, label]) => (
          <button key={key} className="navbtn tap" onClick={() => setTab(key)}
            aria-current={tab === key ? "page" : undefined}
            style={{
              border: `1px solid ${tab === key ? C.gold : C.goldSoft}`,
              background: tab === key ? `linear-gradient(180deg, ${C.goldSoft}, #E8D9B4)` : "rgba(255,255,255,.55)",
              color: tab === key ? C.ink : C.inkSoft,
              borderRadius: 999, padding: "8px 16px", fontSize: 13.5, fontWeight: 700,
              boxShadow: tab === key ? "0 2px 8px rgba(188,154,85,.25)" : "none",
            }}>
            {label}
          </button>
        ))}
      </nav>

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px 60px" }}>
        {tab === "home" && <HomeTab goChat={() => goChat()} />}
        {tab === "chat" && <ChatTab seed={chatSeed} clearSeed={() => setChatSeed("")} />}
        {tab === "destek" && <SupportTab onTalk={goChat} />}
        {tab === "dua" && <DuaTab />}
        {tab === "zikir" && <ZikirTab />}
        {tab === "gunluk" && <JournalTab />}
      </main>

      <footer style={{ textAlign: "center", padding: "0 20px 28px", fontSize: 11.5, color: C.inkSoft, lineHeight: 1.6 }}>
        Sekîne manevi bir yol arkadaşıdır; fetva makamı, terapist ya da doktor değildir.
      </footer>
    </div>
  );
}

/* ——— Ortak bileşenler ——— */

const Card = ({ children, style, ornate = true }) => (
  <div className="fade-up" style={{
    background: C.card, border: `1px solid ${C.goldSoft}`, borderRadius: 20,
    padding: "24px 24px", boxShadow: "0 6px 22px rgba(160,130,70,0.09)",
    position: "relative", marginBottom: 18, ...style,
  }}>
    {ornate && <><CardCorner pos="tl" /><CardCorner pos="tr" /><CardCorner pos="bl" /><CardCorner pos="br" /></>}
    {children}
  </div>
);

const SectionTitle = ({ children }) => (
  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 25, fontWeight: 600, margin: "0 0 4px", color: C.ink }}>
    {children}
  </h2>
);

/* ——— Bugün ——— */
function HomeTab({ goChat }) {
  const wisdom = dailyWisdom[dayIndex(dailyWisdom.length)];
  const advice = dailyAdvice[dayIndex(dailyAdvice.length)];
  const today = new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <p style={{ textAlign: "center", color: C.goldDeep, fontSize: 12.5, margin: "0 0 14px", letterSpacing: "0.14em", fontWeight: 600 }}>
        ❁ {today} ❁
      </p>

      <Card style={{ textAlign: "center", background: `linear-gradient(180deg, ${C.card}, ${C.roseSoft}55)` }}>
        <SectionTitle>Günün Hikmeti</SectionTitle>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: 23, lineHeight: 1.55, margin: "10px 0 8px" }}>
          “{wisdom.text}”
        </p>
        <p style={{ fontSize: 12, color: C.inkSoft, margin: 0, letterSpacing: "0.08em" }}>{wisdom.source}</p>
      </Card>

      <Card>
        <SectionTitle>Bugünün Tavsiyesi</SectionTitle>
        <p style={{ fontSize: 15.5, lineHeight: 1.75, margin: "8px 0 0" }}>{advice}</p>
      </Card>

      <Card style={{ textAlign: "center", background: `linear-gradient(180deg, ${C.card}, ${C.sageSoft}66)` }}>
        <SectionTitle>Gönlünde bir yük mü var?</SectionTitle>
        <p style={{ fontSize: 14.5, color: C.inkSoft, lineHeight: 1.6, margin: "6px 0 14px" }}>
          Manevi danışmanla dertleş; sıkıntını, sorunu ya da aklındaki soruyu yaz.
        </p>
        <button onClick={goChat} className="tap" style={{
          background: `linear-gradient(180deg, ${C.sage}, #7E9B82)`, color: "#fff", border: "none",
          borderRadius: 999, padding: "13px 30px", fontSize: 15, fontWeight: 700, letterSpacing: "0.03em",
          boxShadow: "0 4px 14px rgba(147,174,151,.4)",
        }}>
          Danışmanla Konuş
        </button>
      </Card>
    </div>
  );
}

/* ——— Danışman (AI sohbet) ——— */
function ChatTab({ seed, clearSeed }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Esselâmü aleyküm, hoş geldin. 🌿 Ben Sekîne'nin rehberiyim. İster bir sıkıntını paylaş, ister aklına takılan manevi bir soruyu sor; birlikte, hikmet ve şefkat penceresinden bakalım." },
  ]);
  const [input, setInput] = useState(seed || "");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { if (seed) { setInput(seed); clearSeed(); } }, [seed]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = (data.content || []).map((i) => i.text || "").filter(Boolean).join("\n") ||
        "Kusura bakma, şu an cevap veremedim. Lütfen tekrar dener misin?";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", content: "Bağlantıda bir sorun oldu, biraz sonra tekrar dener misin?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ padding: 0, overflow: "hidden" }} ornate={false}>
      <div style={{ padding: "14px 18px 12px", borderBottom: `1px solid ${C.goldSoft}`, background: `linear-gradient(180deg, ${C.sageSoft}80, transparent)`, textAlign: "center" }}>
        <SectionTitle>Manevi Danışman</SectionTitle>
        <p style={{ margin: "2px 0 0", fontSize: 11.5, color: C.inkSoft }}>
          Fetva makamı değildir; fıkhî konularda müftülüğe danışınız.
        </p>
      </div>

      <div style={{ height: 400, overflowY: "auto", padding: "16px 16px 8px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "88%" }}>
            {m.role === "assistant" && (
              <div style={{ flexShrink: 0, marginTop: 2 }}><Rosette size={26} /></div>
            )}
            <div style={{
              background: m.role === "user" ? `linear-gradient(180deg, ${C.roseSoft}, #F0D8D2)` : C.sageSoft,
              border: `1px solid ${m.role === "user" ? C.rose : C.sage}35`,
              borderRadius: m.role === "user" ? "16px 16px 5px 16px" : "5px 16px 16px 16px",
              padding: "10px 14px", fontSize: 14.5, lineHeight: 1.65, whiteSpace: "pre-wrap",
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: "flex-start", color: C.inkSoft, fontSize: 13, padding: "6px 4px", fontStyle: "italic" }}>
            Rehber yazıyor…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", gap: 8, padding: 12, borderTop: `1px solid ${C.goldSoft}`, background: "rgba(255,255,255,.6)" }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Gönlündekini yaz…"
          rows={1}
          aria-label="Mesajınız"
          style={{
            flex: 1, resize: "none", border: `1px solid ${C.goldSoft}`, borderRadius: 12,
            padding: "11px 14px", fontSize: 14.5, fontFamily: "inherit", background: C.parchment, color: C.ink,
          }}
        />
        <button onClick={send} disabled={loading || !input.trim()} className="tap" style={{
          background: loading || !input.trim() ? C.goldSoft : `linear-gradient(180deg, ${C.gold}, ${C.goldDeep})`,
          color: "#fff", border: "none", borderRadius: 12, padding: "0 20px", fontWeight: 700, fontSize: 14.5,
        }}>
          Gönder
        </button>
      </div>
    </Card>
  );
}

/* ——— Destek (manevi-psikolojik konular) ——— */
function SupportTab({ onTalk }) {
  const [open, setOpen] = useState(null);
  const colorMap = {
    lav: [C.lavSoft, C.lav], sage: [C.sageSoft, C.sage],
    rose: [C.roseSoft, C.rose], gold: [C.goldSoft, C.gold],
  };

  return (
    <div>
      <Card style={{ textAlign: "center", background: `linear-gradient(180deg, ${C.card}, ${C.lavSoft}55)` }}>
        <SectionTitle>Gönül Desteği</SectionTitle>
        <p style={{ fontSize: 14, color: C.inkSoft, lineHeight: 1.7, margin: "6px 0 0" }}>
          Vesvese, kaygı, hüzün, suçluluk… Bu duygular seni imanından etmez.
          Aşağıdaki konulardan birini aç; hem hikmet penceresinden bak, hem de dilersen danışmanla konuş.
        </p>
      </Card>

      {supportTopics.map((t) => {
        const isOpen = open === t.id;
        const [soft, strong] = colorMap[t.color];
        return (
          <Card key={t.id} style={{ padding: 0, overflow: "hidden" }} ornate={false}>
            <button onClick={() => setOpen(isOpen ? null : t.id)} aria-expanded={isOpen}
              style={{
                width: "100%", textAlign: "left", background: isOpen ? `${soft}90` : "transparent",
                border: "none", padding: "16px 20px", display: "flex", justifyContent: "space-between",
                alignItems: "center", gap: 10,
              }}>
              <span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 700, color: C.ink, display: "block" }}>
                  {t.title}
                </span>
                <span style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                  color: strong, background: soft, borderRadius: 999, padding: "2px 10px", display: "inline-block", marginTop: 4,
                }}>
                  {t.tag}
                </span>
              </span>
              <span style={{ color: strong, fontSize: 14, flexShrink: 0 }}>{isOpen ? "▲" : "▼"}</span>
            </button>
            {isOpen && (
              <div style={{ padding: "4px 20px 20px" }}>
                {t.body.map((p, i) => (
                  <p key={i} style={{ fontSize: 14.5, lineHeight: 1.75, margin: "10px 0" }}>{p}</p>
                ))}
                <div style={{ textAlign: "center", marginTop: 14 }}>
                  <button onClick={() => onTalk(t.seed)} className="tap" style={{
                    background: `linear-gradient(180deg, ${strong}, ${strong}CC)`, color: "#fff", border: "none",
                    borderRadius: 999, padding: "11px 24px", fontSize: 14, fontWeight: 700,
                  }}>
                    Bu konuda danışmanla konuş
                  </button>
                </div>
              </div>
            )}
          </Card>
        );
      })}

      <p style={{ fontSize: 12, color: C.inkSoft, textAlign: "center", lineHeight: 1.6, padding: "0 12px" }}>
        Bu bölüm bilgilendirme ve manevi teselli amaçlıdır; teşhis ve tedavi için lütfen bir ruh sağlığı uzmanına başvurun.
      </p>
    </div>
  );
}

/* ——— Dualar ——— */
function DuaTab() {
  const [open, setOpen] = useState(duas[0].id);
  return (
    <div>
      {duas.map((d) => {
        const isOpen = open === d.id;
        return (
          <Card key={d.id} style={{ padding: 0, overflow: "hidden" }} ornate={false}>
            <button onClick={() => setOpen(isOpen ? null : d.id)} aria-expanded={isOpen}
              style={{
                width: "100%", textAlign: "left", background: isOpen ? `${C.goldSoft}70` : "transparent",
                border: "none", padding: "16px 20px", display: "flex", justifyContent: "space-between",
                alignItems: "center", fontSize: 18, fontWeight: 700, color: C.ink,
                fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.02em",
              }}>
              <span>{d.title}</span>
              <span style={{ color: C.gold, fontSize: 14 }}>{isOpen ? "▲" : "▼"}</span>
            </button>
            {isOpen && (
              <div style={{ padding: "6px 20px 20px" }}>
                <p dir="rtl" lang="ar" style={{
                  fontFamily: "'Amiri', serif", fontSize: 25, lineHeight: 2.05, textAlign: "center",
                  margin: "10px 0 14px", color: C.ink,
                }}>
                  {d.arabic}
                </p>
                <FloralDivider width={180} />
                <p style={{ fontStyle: "italic", fontSize: 14.5, lineHeight: 1.7, color: C.inkSoft, margin: "12px 0 8px", textAlign: "center" }}>
                  {d.reading}
                </p>
                <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: 0, textAlign: "center" }}>
                  <strong style={{ color: C.sage }}>Anlamı: </strong>{d.meaning}
                </p>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

/* ——— Zikirmatik ——— */
function ZikirTab() {
  const [zikir, setZikir] = useState(zikirs[0]);
  const [target, setTarget] = useState(33);
  const [count, setCount] = useState(0);
  const done = count >= target;
  const pct = Math.min(count / target, 1);
  const R = 88, CIRC = 2 * Math.PI * R;

  return (
    <div>
      <Card style={{ textAlign: "center" }}>
        <SectionTitle>Zikirmatik</SectionTitle>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", margin: "12px 0 6px" }}>
          {zikirs.map((z) => (
            <button key={z.id} onClick={() => { setZikir(z); setCount(0); }} className="tap" style={{
              border: `1px solid ${zikir.id === z.id ? C.rose : C.goldSoft}`,
              background: zikir.id === z.id ? C.roseSoft : "rgba(255,255,255,.6)",
              color: C.ink, borderRadius: 999, padding: "7px 14px", fontSize: 13, fontWeight: 600,
            }}>
              {z.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: 13, color: C.inkSoft, margin: "4px 0 14px", fontStyle: "italic" }}>{zikir.meaning}</p>

        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 18 }}>
          {[33, 99, 100, 500].map((t) => (
            <button key={t} onClick={() => { setTarget(t); setCount(0); }} className="tap" style={{
              border: `1px solid ${target === t ? C.sage : C.goldSoft}`,
              background: target === t ? C.sageSoft : "rgba(255,255,255,.6)",
              color: C.ink, borderRadius: 10, padding: "6px 12px", fontSize: 13, fontWeight: 700,
            }}>
              {t}
            </button>
          ))}
        </div>

        <button onClick={() => setCount((c) => c + 1)} className="tap" aria-label={`Zikir say: şu an ${count}`} style={{
          position: "relative", width: 224, height: 224, borderRadius: "50%",
          border: "none", background: "transparent", margin: "0 auto", display: "block",
        }}>
          <svg width="224" height="224" viewBox="0 0 220 220" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <circle cx="110" cy="110" r={R} fill={C.card} stroke={C.goldSoft} strokeWidth="10" />
            <circle cx="110" cy="110" r={R} fill="none" stroke={done ? C.sage : C.rose} strokeWidth="10"
              strokeLinecap="round" strokeDasharray={CIRC} strokeDashoffset={CIRC * (1 - pct)}
              transform="rotate(-90 110 110)" style={{ transition: "stroke-dashoffset .25s ease" }} />
            {[...Array(12)].map((_, i) => (
              <g key={i} transform={`rotate(${i * 30} 110 110)`}>
                <circle cx="110" cy="6" r="2" fill={C.gold} />
                <path d="M110 10 q -3 4 0 8 q 3 -4 0 -8" fill={C.roseSoft} stroke={C.rose} strokeWidth="0.5" />
              </g>
            ))}
          </svg>
          <span style={{ position: "relative", fontFamily: "'Cormorant Garamond', serif", fontSize: 58, fontWeight: 600, color: C.ink }}>
            {count}
          </span>
          <span style={{ position: "absolute", bottom: 54, left: 0, right: 0, fontSize: 13, color: C.inkSoft }}>
            / {target} — dokun
          </span>
        </button>

        {done && (
          <p className="fade-up" style={{ marginTop: 14, color: C.sage, fontWeight: 700, fontSize: 15 }}>
            Mâşâallah, hedefini tamamladın. ❁ Rabbim kabul etsin.
          </p>
        )}

        <button onClick={() => setCount(0)} className="tap" style={{
          marginTop: 12, background: "transparent", border: `1px solid ${C.goldSoft}`,
          color: C.inkSoft, borderRadius: 999, padding: "8px 20px", fontSize: 13, fontWeight: 600,
        }}>
          Sıfırla
        </button>
      </Card>
    </div>
  );
}

/* ——— Şükür Defteri ——— */
function JournalTab() {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("loading"); // loading | ready | memory
  const KEY = "sekine-journal";

  useEffect(() => {
    (async () => {
      if (!window.storage) { setStatus("memory"); return; }
      try {
        const r = await window.storage.get(KEY);
        setEntries(r ? JSON.parse(r.value) : []);
        setStatus("ready");
      } catch {
        setEntries([]);
        setStatus("ready");
      }
    })();
  }, []);

  const persist = async (list) => {
    setEntries(list);
    if (window.storage) {
      try { await window.storage.set(KEY, JSON.stringify(list)); } catch (e) { console.error(e); }
    }
  };

  const add = () => {
    const t = text.trim();
    if (!t) return;
    const entry = {
      id: Date.now(),
      date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long" }),
      text: t,
    };
    persist([entry, ...entries]);
    setText("");
  };

  const remove = (id) => persist(entries.filter((e) => e.id !== id));

  return (
    <div>
      <Card style={{ background: `linear-gradient(180deg, ${C.card}, ${C.roseSoft}45)` }}>
        <SectionTitle>Şükür Defteri</SectionTitle>
        <p style={{ fontSize: 13.5, color: C.inkSoft, lineHeight: 1.65, margin: "4px 0 12px" }}>
          "Şükrederseniz elbette size (nimetimi) artırırım." (İbrâhim, 14:7, meâlen) —
          Bugün kalbine dokunan nimetleri, güzellikleri buraya yaz.
        </p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Bugün şükrettiğim şeyler…"
          rows={3}
          aria-label="Şükür notu"
          style={{
            width: "100%", border: `1px solid ${C.goldSoft}`, borderRadius: 14,
            padding: "12px 14px", fontSize: 14.5, fontFamily: "inherit", background: C.parchment,
            color: C.ink, resize: "vertical", lineHeight: 1.6,
          }}
        />
        <div style={{ textAlign: "right", marginTop: 10 }}>
          <button onClick={add} disabled={!text.trim()} className="tap" style={{
            background: !text.trim() ? C.goldSoft : `linear-gradient(180deg, ${C.gold}, ${C.goldDeep})`,
            color: "#fff", border: "none", borderRadius: 999, padding: "10px 26px", fontSize: 14, fontWeight: 700,
          }}>
            Deftere Yaz
          </button>
        </div>
        {status === "memory" && (
          <p style={{ fontSize: 11.5, color: C.inkSoft, margin: "10px 0 0" }}>
            Not: Bu önizlemede kayıtlar yalnızca oturum boyunca saklanır.
          </p>
        )}
      </Card>

      {status === "loading" && (
        <p style={{ textAlign: "center", color: C.inkSoft, fontSize: 13, fontStyle: "italic" }}>Defter açılıyor…</p>
      )}

      {status !== "loading" && entries.length === 0 && (
        <Card style={{ textAlign: "center" }} ornate={false}>
          <Rosette size={54} />
          <p style={{ fontSize: 14, color: C.inkSoft, margin: "10px 0 0", lineHeight: 1.6 }}>
            Defterin henüz boş. İlk şükür notunu yazarak başla —
            küçük görünen nimetler, yazıldıkça büyür.
          </p>
        </Card>
      )}

      {entries.map((e) => (
        <Card key={e.id} style={{ padding: "18px 20px" }} ornate={false}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10 }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15.5, fontWeight: 700, color: C.goldDeep }}>
              ❁ {e.date}
            </span>
            <button onClick={() => remove(e.id)} aria-label="Notu sil" style={{
              background: "transparent", border: "none", color: C.inkSoft, fontSize: 12, textDecoration: "underline",
            }}>
              sil
            </button>
          </div>
          <p style={{ fontSize: 14.5, lineHeight: 1.75, margin: "8px 0 0", whiteSpace: "pre-wrap" }}>{e.text}</p>
        </Card>
      ))}
    </div>
  );
}
