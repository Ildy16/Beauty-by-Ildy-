import React from "react";
import { ArrowLeft, Check } from "lucide-react";

// Full OlyLife product pages (#olylife/<slug>). Own editorial wording,
// wellness and cosmetic language only – no medical or therapeutic claims.
export const olyProductPages = {
  "tera-p90-plus": {
    name: "OlyLife THz Tera-P90+",
    image: "https://www.olylifeint.com/Res/img/product/OLY-HCA002A.png",
    price: "1 650 USD",
    eyebrow: "OLYLIFE · OTTHONI WELLNESSRENDSZER",
    techsTitle: "Öt technológia egy rendszerben",
    subtitle: "Öt technológia. Egyetlen, összehangolt rendszer.",
    intro:
      "A THz Tera-P90+ egyetlen rendszerben egyesíti a PEMF-et, a terahertz-technológiát, a vörös fényt, az EMS-t és az RF-et. A lábpaneles főegység mellé a Revitaluxe masszírozó és a Frost Age arcápoló készülék is a csomag része – így a regeneráció, a jó közérzet és a bőrápolás egy helyen, otthon valósulhat meg.",
    box: ["THz Tera-P90+ főegység", "Revitaluxe masszírozó", "Frost Age arcápoló készülék", "Vezeték nélküli infravörös távirányító", "Tápegység, vezető gélek és használati útmutató"],
    hook: {
      title: "Fáradtság, lassú regenerálódás, feszült izmok?",
      text: "Sokan érzik úgy, hogy lassabban töltődnek fel, feszesek az izmaik, csökken az energiájuk, és a bőrük rugalmassága is változik. A Tera-P90+ azoknak készült, akik nem egyetlen területre keresnek megoldást, hanem egy átfogó rendszert a mindennapi regenerációhoz, a jó közérzethez és a bőrápoláshoz.",
    },
    techs: [
      ["PEMF", "Pulzáló elektromágneses mező, amely a sejtek működését és energiafolyamatait támogatja."],
      ["Terahertz", "Az „élet fényeként” is emlegetett technológia, amely a mikrokeringést és a szövetek működését támogatja."],
      ["Vörös fény", "650 nm-es látható vörös fény (fotobiomoduláció) a bőr, a fejbőr és a sejtek energiatermelésének támogatására."],
      ["EMS", "Elektromos izomstimuláció: enyhe impulzusok, amelyek összehúzódásra késztetik az izmokat."],
      ["RF", "1 MHz-es rádiófrekvencia, amely a bőr mélyebb rétegében fejti ki hatását a feszesebb bőrért."],
    ],
    modules: [
      {
        title: "1. Főegység: PEMF + terahertz",
        lead: "Belső támogatás a mindennapi vitalitásért",
        text: "A főegység a PEMF és a terahertz-technológia erejét egyesíti. A PEMF a sejtek működését és energiafolyamatait támogatja, a terahertz pedig a mikrokeringést és a szövetek működését. Kényelmesen, ülve használod: a lábadat a rozsdamentes acél kezelőfelületre helyezed, a többit a készülék végzi.",
        listTitle: "Miben támogat?",
        list: ["mindennapi vitalitás és energia", "regeneráció és feltöltődés", "mikrokeringés", "a szervezet természetes működése", "általános jó közérzet"],
        list2Title: "Jellemzők",
        list2: ["PEMF- és terahertz-technológia egy készülékben", "Hőalapú működés", "304-es rozsdamentes acél kezelőfelület", "20 fokozatban állítható intenzitás", "Vezeték nélküli infravörös távirányító"],
      },
      {
        title: "2. Frost Age arcápoló: RF + EMS",
        lead: "Amikor a külső megjelenés is számít",
        text: "A Frost Age 1 MHz-es rádiófrekvenciát (RF) és elektromos izomstimulációt (EMS) ötvöz. Az RF a bőr mélyebb rétegében, az irhában fejti ki hatását, és támogatja a kollagéntermelést, így a bőr feszesebbnek látszik. Az EMS megmozgatja az arcizmokat, segít kiemelni az arc kontúrjait és csökkenteni a ráncok látványát.",
        listTitle: "Ideális választás, ha szeretnéd:",
        list: ["feszesebb, rugalmasabb bőrt", "üdébb, szebb bőrképet", "kiemelni az arc és a test kontúrjait", "a ráncok kevésbé látványos megjelenését", "technológiával kiegészíteni a szépségápolási rutinodat"],
        note: "Javasolt használat: RF 10 perc, majd EMS 10 perc, váltakozva, hetente több alkalommal.",
      },
      {
        title: "3. Revitaluxe masszírozó: EMS, TENS, vörös fény",
        lead: "A test ellazításáért és regenerációjáért",
        text: "A Revitaluxe pulzáló, statikus és forgó mágneses mezőt kombinál EMS, TENS és vörös fény funkcióval, valamint mechanikus masszázzsal. A nyak, a váll, a hát, a derék és a láb kényeztetésére egyaránt alkalmas.",
        listTitle: "Jellemzők",
        list: ["7,8 Hz-es PEMF", "650 nm-es vörös fény", "EMS – elektromos izomstimuláció", "TENS – transzkután elektromos idegstimuláció", "Mágneses masszázs (3000 Gs)", "Mechanikus masszázs (6000 fordulat/perc)"],
        subs: [
          {
            title: "EMS – elektromos izomstimuláció",
            text: "Alacsony intenzitású elektromos impulzusok, amelyek összehúzódásra késztetik az izmokat – mintha edzenének.",
            list: ["rehabilitáció", "az izomsorvadás megelőzése", "sportteljesítmény javítása", "gyorsabb regeneráció edzés után"],
          },
          {
            title: "TENS – fájdalomcsillapítás gyógyszer nélkül",
            text: "A TENS a bőrön keresztül, enyhe elektromos impulzusokkal hat az idegekre. Gyógyszermentes, nem invazív módszer a fájdalom csillapítására.",
            list: ["krónikus fájdalmak: hát- és derékfájás, ízületi gyulladás, nyakfájás", "akut fájdalmak: műtét utáni felépülés, szülési fájdalom"],
          },
          {
            title: "Vörös fény – fotobiomoduláció",
            text: "A 650 nm-es látható vörös fény a sejtek energiatermelését (a mitokondriumok működését) támogatja.",
            list: ["bőrmegújulás: kollagén, szebb bőrtextúra, kevésbé látható finom vonalak", "a hajhagymák stimulálása hajhullás esetén", "a helyi vérkeringés támogatása", "a sebgyógyulás támogatása", "sejtszintű energiatermelés"],
          },
        ],
        note: "A különbség röviden: a TENS a fájdalomcsillapítást szolgálja, az EMS az izmok stimulálását és erősítését.",
      },
    ],
    custom: {
      title: "Személyre szabható használat",
      list: ["20 intenzitási fokozat – a saját komfortérzetedhez igazítható", "Továbbfejlesztett lábpanel, akár 47-es cipőméretig", "Vezeték nélküli infravörös távirányító", "Biztosítékos védelem a biztonságos működésért", "Két fogantyú a Frost Age és a Revitaluxe használatához"],
    },
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "THz Tera-P90+"],
      ["Típus", "Több technológiát egyesítő frekvenciás rendszer"],
      ["Technológiák", "PEMF · terahertz · vörös fény · EMS · RF"],
      ["Intenzitás", "20 fokozat"],
      ["Kezelőfelület", "304-es rozsdamentes acél, 31,31 × 14,1 cm"],
      ["Lábméret", "47-es méretig"],
      ["Vezérlés", "Vezeték nélküli infravörös távirányító vagy kézi vezérlés"],
      ["Revitaluxe", "650 nm vörös fény · 7,8 Hz PEMF · 3000 Gs mágneses energia · 6000 fordulat/perc"],
      ["Frost Age", "1 MHz RF · EMS · 3 fokozat"],
      ["Vezető gél", "Youthful Glow Gel / OptiRelax Gel, 100 g (külön kapható)"],
      ["Biztonság", "Biztosítékos védelem"],
      ["Élettartam", "50 000 használatra tesztelve (napi 2 használattal kb. 68 év)"],
      ["Szín", "Fehér / zöld"],
    ],
    usage: ["Egy kezelés legfeljebb 20 perc.", "Naponta legfeljebb 2 alkalom, a kezelések között legalább 4 óra szünettel.", "A talpad teljes felülettel érjen a kezelőfelületre, a lábad legyen kényelmesen, kis terpeszben.", "Tiszta, száraz bőrfelületen használd.", "A mindennapi otthoni rutin része lehet."],
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor.", "Terhesség alatt.", "Súlyos szívritmuszavar vagy angina.", "Epilepszia - nyakon és fejen nem használható.", "Akut fertőzés vagy láz.", "Daganatos betegség – a daganaton és annak közelében nem használható", "Mélyvénás trombózis – az érintett végtagon nem használható"],
    contraLocal: ["Sérült bőr: nyílt seb, friss műtéti heg, kiütés, leégés.", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat.", "A nyak elülső oldala (nyaki verőér, carotis-szinusz) – hirtelen vérnyomásesést okozhat.", "Szem és száj – fejen és arcon csak erre kialakított mikroáramú készülék használható, hagyományos TENS nem."],
  },
  "tera-p90": {
    name: "OlyLife THz Tera-P90",
    image: "https://www.olylifeint.com/Main/assets/product/OLY-HCA002.png",
    price: "1 100 USD",
    eyebrow: "OLYLIFE · OTTHONI WELLNESSRENDSZER",
    subtitle: "Két technológia. Egy összehangolt rendszer. Otthoni használatra.",
    intro:
      "A Tera-P90 két technológiát egyesítő otthoni wellnessrendszer: a PEMF és a terahertz-technológia egyetlen lábpaneles készülékben dolgozik együtt, hogy támogassa a szervezet természetes folyamatait és a sejtek működését.",
    box: ["THz Tera-P90 főegység", "Tápegység", "Használati útmutató"],
    hook: {
      title: "Úgy érzed, a testednek több támogatás kellene?",
      text: "Fáradtság, lassabb regenerálódás, gyengébbnek érzett keringés, feszes izmok – és az érzés, hogy a szervezeted már nem működik olyan lendületesen, mint régen. A Tera-P90 otthoni technológia, amely a PEMF és a terahertz-energia együttes erejével támogatja a szervezet természetes folyamatait.",
    },
    techsTitle: "Két technológia. Egy cél: a szervezet támogatása",
    techs: [
      ["PEMF", "1 MHz-es pulzáló bioelektromágneses energia, amely a sejtek közötti kommunikációt és a sejtek energiafolyamatait támogatja – a regenerációért, a vitalitásért és a jobb közérzetért."],
      ["Terahertz", "A 3–3000 µm-es tartományba eső energia, amelyet „az élet fényeként” is emlegetnek. A molekuláris folyamatokkal kölcsönhatásba lépve támogatja a mikrokeringést és a szövetek működését."],
    ],
    modules: [
      {
        title: "Kinek ajánljuk?",
        lead: "Különösen érdekes lehet számodra, ha gyakran érzed úgy, hogy:",
        text: "",
        list: ["hidegek a kezeid, lábaid", "nehéznek érzed a lábadat", "lassan regenerálódsz terhelés után", "feszesek vagy merevek az izmaid", "kevésbé érzed magad energikusnak", "többet szeretnél tenni a szervezeted természetes regenerációjáért", "fáradt vagy leterhelt vagy", "napközben sokat ülsz vagy állsz", "sportolsz, és gyorsabb regenerációt szeretnél"],
      },
      {
        title: "Technológia, amely a szervezet működését támogatja",
        lead: "Nem kell megvárnod, hogy a tested teljesen kimerüljön",
        text: "A rendszeres használat célja, hogy aktívan támogassa a szervezet öngyógyító képességét, a regenerációt és a vitalitást. A Tera-P90 kényelmes, mindennapos otthoni használatra készült: leülsz, a lábadat a kezelőfelületre helyezed, és pihensz.",
        listTitle: "A THz Tera-P90 egység",
        list: ["PEMF-technológia", "Terahertz-technológia", "304-es rozsdamentes acél kezelőfelület", "20 intenzitási fokozat", "30 perces kezelési idő", "31,31 × 14,1 cm-es lábplatform"],
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "THz Tera-P90"],
      ["Típus", "Két technológiás frekvenciás rendszer"],
      ["Technológiák", "PEMF · terahertz"],
      ["Test- és arcápoló tartozék", "Nincs (ezek a Tera-P90+ csomag részei)"],
      ["Intenzitás", "20 fokozat"],
      ["Vezérlés", "Kézi vezérlés"],
      ["Kezelőfelület", "304-es rozsdamentes acél, 31,31 × 14,1 cm"],
      ["Lábméret", "45-ös méretig"],
      ["Vezető gél", "Youthful Glow Gel / OptiRelax Gel, 100 g (külön kapható)"],
      ["Biztonság", "Biztosítékos védelem"],
      ["Szín", "Fehér / zöld"],
    ],
    usage: ["Egy kezelés 30 perc.", "Naponta legfeljebb 2 alkalom, a kezelések között legalább 4 óra szünettel.", "A talpad teljes felülettel érjen a kezelőfelületre, a lábad legyen kényelmesen, kis terpeszben.", "Tiszta, száraz bőrfelületen használd.", "A mindennapi otthoni rutin része lehet."],
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor.", "Terhesség alatt.", "Súlyos szívritmuszavar vagy angina.", "Epilepszia.", "Akut fertőzés vagy láz.", "Daganatos betegség.", "Mélyvénás trombózis."],
    contraLocal: ["Sérült bőr a talpon vagy a lábon: nyílt seb, friss műtéti heg, kiütés, leégés.", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat."],
  },
  "shaken-massager": {
    name: "OlyLife Shaken Massager",
    image: "/media/olylife/olylife-shaken-massager.jpg",
    price: "1 100 USD",
    eyebrow: "OLYLIFE · TESTFORMÁLÁS ÉS MASSZÁZS",
    subtitle: "7 technológia. Egy készülék. Közvetlenül a derékon.",
    intro: "A Shaken Massager intelligens, derékra rögzíthető készülék, amely hét technológiát egyesít, elsősorban a has és a derék célzott kezelésére. Ülés, pihenés vagy könnyű mozgás közben is viselheted, így könnyen beilleszthető a mindennapjaidba.",
    hook: {
      title: "Felcsatolod, és közben élheted a napod",
      text: "Ultrahang, vibráció, hőterápia, masszázs, rádiófrekvencia, vörös fény és PEMF – mindez egy derékra illeszkedő eszközben. Felcsatolod, kiválasztod az üzemmódot, és közben akár olvashatsz, dolgozhatsz vagy pihenhetsz.",
    },
    techsTitle: "7 technológia egyetlen készülékben",
    techs: [
      ["Ultrahang", "Legalább 40 000 Hz-es ultrahang, amely célzottan a bőr alatti rétegekre hat – a testformáló és zsírcsökkentő funkció része."],
      ["Vibráció", "Mechanikus stimuláció a derék és a has területén, a három üzemmód része."],
      ["Hőterápia", "Kellemes, átható melegség a derék körül – külön üzemmódban is használható."],
      ["Masszázs", "Több légpárna váltakozó nyomással, a kézi gyúró masszázshoz hasonló érzéssel."],
      ["RF", "A rádiófrekvencia hőhatása a bőr alatti területek kezelését és a testformálást támogatja."],
      ["Vörös fény", "A bőr és a testformálás támogatására."],
      ["PEMF", "7,8 Hz-es, ultra-alacsony frekvenciájú PEMF – mindhárom üzemmódban működik."],
    ],
    modules: [
      {
        title: "Három különböző üzemmód",
        lead: "Válaszd ki, mire van éppen szükséged",
        text: "",
        subs: [
          { title: "Testformáló mód", text: "Mind a hét technológia együtt dolgozik a derék és a has területén: PEMF, hőterápia, ultrahang, masszázs, vibráció, RF és vörös fény." },
          { title: "Masszázs mód", text: "PEMF, masszázs, vibráció, hőterápia és RF – kényelmesebb, regeneráló használatra." },
          { title: "Hőterápiás mód", text: "PEMF és hőterápia – a legegyszerűbb, komfortközpontú mód a derék melegen tartására." },
        ],
      },
      {
        title: "Intelligens vezérlés okosórával",
        lead: "Mozgás közben is kézben tartod",
        text: "A készülék beépített Bluetooth-kapcsolattal működik, és okosórával is vezérelhető. A dokumentáció szerint az okosóra beépített érzékelőkkel a pulzust, a véroxigénszintet és az alvásminőséget is követi.",
        listTitle: "Az okosórával:",
        list: ["üzemmódot válthatsz", "állíthatod az intenzitást", "használat közben is eléred a funkciókat", "mozgás közben is vezérelheted"],
        note: "Az Oly Watch okosóra később érkezik a kínálatba.",
      },
      {
        title: "Kényelmes, derékra illeszkedő kialakítás",
        lead: "Mozgás, hajolás és fordulás közben is a helyén marad",
        text: "A 70° és 120° között mozgatható csatlakozó követi a derék mozgását. 60–140 cm-es derékbőséghez és 40–130 kg-os testsúlyhoz ajánlott.",
        listTitle: "Prémium anyaghasználat – puha szilikon és 304-es rozsdamentes acél",
        list: ["jó hővezetés", "kopásálló", "korrózióálló", "könnyen tisztítható (alkoholos törlőkendővel)"],
      },
      {
        title: "Mire használható?",
        lead: "Célzott törődés a derék és a has területén",
        text: "",
        list: ["a derék és a has területére", "test-wellness", "masszázs és ellazulás", "melegítő rutin", "testformáló rutin", "az aktív életmód és a fitnesz kiegészítése", "otthoni wellness"],
        list2Title: "Neked szól, ha:",
        list2: ["sokat ülsz", "a wellnessrutinod részeként célzottan foglalkoznál a derekaddal és a hasaddal", "szereted a masszázst és a hőterápiát", "aktív életet élsz", "technológiával egészítenéd ki a testformálást", "olyan készüléket szeretnél, amelyet használat közben viselhetsz", "szülés után formálnád az alakod, de kevés az időd"],
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "Shaken Massager"],
      ["Típus", "Derékra rögzíthető wellness- és masszírozó készülék"],
      ["Technológiák", "7: ultrahang, vibráció, hőterápia, masszázs, RF, vörös fény, PEMF"],
      ["PEMF-frekvencia", "7,8 Hz"],
      ["Ultrahang", "≥ 40 000 Hz"],
      ["Üzemmódok", "Testformáló / Masszázs / Hőterápia"],
      ["Vezérlés", "Kezelőpanel + okosóra"],
      ["Kapcsolat", "Bluetooth"],
      ["Mozgatható csatlakozó", "70°–120°"],
      ["Derékbőség", "60–140 cm"],
      ["Testsúly", "40–130 kg"],
      ["Anyag", "Puha szilikon + 304-es rozsdamentes acél"],
      ["Kijelző", "Kettős kijelző: fokozat, intenzitás, üzemmód, visszaszámláló"],
      ["Elhelyezés", "Derék és has"],
      ["Tisztítás", "Alkoholos törlőkendővel"],
    ],
    usage: ["Naponta legfeljebb 2 alkalom, a kezelések között legalább 4 óra szünettel.", "Egyszerre ne használj két készüléket; ha többet is használsz, a Shaken Massager legyen az első.", "A pontos használati időt és intenzitást a használati útmutató szerint állítsd be.", "Használat után alkoholos törlőkendővel tisztítsd."],
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor.", "Terhesség alatt.", "Súlyos szívritmuszavar vagy angina.", "Epilepszia.", "Akut fertőzés vagy láz.", "Daganatos betegség.", "Mélyvénás trombózis."],
    contraLocal: ["Sérült bőr a derék vagy a has területén: nyílt seb, friss műtéti heg, kiütés, leégés.", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat."],
  },
  "vitality-wand": {
    name: "OlyLife Vitality Wand",
    image: "https://www.olylifeint.com/Res/img/product/OLY-TPC003.png",
    price: "660 USD",
    eyebrow: "OLYLIFE · REGENERÁCIÓ ÉS ELLAZULÁS",
    subtitle: "4 technológia. Egy készülék.",
    intro: "A Vitality Wand egyetlen wellnesskészülékben egyesíti a terahertz-hullámokat, az ultra-hosszú hullámú PEMF-technológiát, a hőenergiát és a légmasszázst. A meleg, az irányított légáram és a frekvenciaalapú technológiák együtt támogatják a mindennapi regenerációt, az ellazulást és a komfortérzetet.",
    hook: {
      title: "Fáradt, feszült vagy túlterhelt a tested?",
      text: "Sokat ülsz vagy állsz, fizikailag megterhelő a munkád, sportolsz – vagy egyszerűen elfáradt a tested egy hosszú nap után. Adj neki időt a regenerálódásra! A Vitality Wand egymagában kiváltja a külön melegítő-, masszázs- és frekvenciás készülékeket.",
    },
    techsTitle: "4 technológia – 1 regenerációs rutin",
    techs: [
      ["Terahertz", "Az elektromágneses spektrum különleges tartománya, „az élet fénye”. Célzottan a kiválasztott testrészre irányítható, és a szervezet természetes folyamatait, a mikrokeringést támogató rutin része lehet."],
      ["PEMF", "Ultra-hosszú hullámú, alacsony frekvenciájú váltakozó mágneses mező, amely a terahertzzel és a hővel együtt dolgozik."],
      ["Hőenergia", "Szabályozott, kellemes meleg, amely segít ellazítani az izmokat. Három fokozat: 60, 70 és 80 °C."],
      ["Légmasszázs", "Irányított légáram egyenletes, folyamatos nyomással, a masszázshoz hasonló érzéssel. Három fokozatban állítható."],
    ],
    modules: [
      {
        title: "Milyen problémára keresel megoldást?",
        lead: "A Vitality Wand sokféle helyzetben segít",
        text: "",
        subs: [
          { title: "Estére nehéznek érzed a tested", text: "Ha sokat ülsz vagy állsz, egy esti regenerációs rutin sokat segíthet." },
          { title: "Sportolsz", text: "A hő, a légmasszázs és a technológia az edzés utáni regenerációt egészíti ki." },
          { title: "Feszesek az izmaid", text: "A szabályozott meleg és az egyenletes légáram célzottan, a kiválasztott területen ad komfortot." },
          { title: "Kikapcsolódnál", text: "Nem kell órákat rászánnod – egy hosszú nap után könnyen beilleszthető az otthoni rutinodba." },
          { title: "Modernebbet keresel a hagyományos masszázsnál", text: "Ez nem egyszerű masszírozó: négy technológiát egyesít egyetlen készülékben." },
        ],
      },
      {
        title: "Nem kell közben a kezedben tartanod",
        lead: "Intelligens állvány, automatikus forgással",
        text: "Az intelligens állványnak köszönhetően kéz nélkül is használhatod, így közben pihenhetsz, olvashatsz vagy egyszerűen ellazulhatsz. Az állvány automatikus forgó funkcióval is rendelkezik, a saját igényeidre szabva.",
        listTitle: "Jellemzők",
        list: ["3 hőfokozat: 60 / 70 / 80 °C", "3 légfokozat, a saját igényeid szerint", "45 perces automatikus kikapcsolás", "Automatikus hűtés használat után", "Automatikus tisztítás a használat végén", "Intelligens állvány automatikus forgással"],
      },
      {
        title: "Kinek ajánljuk?",
        lead: "Neked szól, ha:",
        text: "",
        list: ["sokat ülsz vagy állsz", "fizikailag megterhelő a munkád", "rendszeresen sportolsz", "edzés után ellazulnál", "gyakran feszesek az izmaid", "több időt szánnál a regenerációra", "rendszeres otthoni wellnessrutint szeretnél", "egyetlen, többfunkciós készüléket keresel", "helyileg támogatnád egy testrészed öngyógyító képességét", "kisállatodnak is hatékony segítség lehet"],
        note: "Ne várd meg, amíg teljesen kimerülsz: a regeneráció nem csak akkor fontos, ha már baj van. Tedd a mindennapi rutinod részévé!",
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Termék", "Vitality Wand"],
      ["Technológiák", "Terahertz · PEMF · hőenergia · légmasszázs"],
      ["Hőfokozatok", "60 / 70 / 80 °C"],
      ["Légfokozatok", "3"],
      ["Időzítő", "45 perc, automatikus kikapcsolással"],
      ["Intelligens állvány", "Igen, automatikus forgással"],
      ["Automatikus hűtés", "Igen"],
      ["Automatikus tisztítás", "Igen"],
      ["Kéz nélküli használat", "Igen"],
      ["Kijelző", "Digitális ikonmegjelenítés"],
      ["Felhasználás", "Otthoni wellness, relaxáció, a regeneráció támogatása"],
    ],
    usage: ["Egy használati ciklus 45 perc, utána a készülék automatikusan kikapcsol.", "Válaszd ki a kellemes hőfokot (60 / 70 / 80 °C) és a légfokozatot.", "Az állványra helyezve kéz nélkül is használhatod.", "Használat után a készülék automatikusan lehűl és megtisztítja magát."],
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor.", "Terhesség alatt.", "Súlyos szívritmuszavar vagy angina.", "Epilepszia.", "Akut fertőzés vagy láz.", "Daganatos betegség.", "Mélyvénás trombózis."],
    contraLocal: ["Sérült bőr: nyílt seb, friss műtéti heg, kiütés, leégés.", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat."],
  },
  "sw-lite": {
    name: "OlyLife SW-LITE",
    image: "/media/olylife/olylife-sw-lite.jpg",
    price: "600 USD",
    eyebrow: "OLYLIFE · HIDROGÉNES VÍZ",
    subtitle: "A H Bar következő generációja.",
    intro: "Az SW-LITE modern vízrendszer, amely hidrogénben gazdag vizet állít elő. Továbbfejlesztett vízszűréssel és nagyobb kapacitással a hidrogénes víz a mindennapi folyadékbevitel természetes része lehet.",
    availability: "Várhatóan 2027. március 1-jétől rendelhető.",
    hook: {
      title: "Hidrogénben gazdag víz, minden nap",
      text: "Az SW-LITE a H Bar továbbfejlesztett változata: nagyobb kapacitással és új kialakítással még könnyebben beilleszthető a hidrogénes víz a mindennapjaidba – otthon vagy az irodában.",
    },
    techsTitle: "Fő funkciók",
    techs: [
      ["Hidrogénes víz", "Hidrogénnel dúsított vizet állít elő."],
      ["Vízszűrés", "Beépített szűrőrendszer a tisztább vízért."],
      ["Nagyobb kapacitás", "Továbbfejlesztett kialakítás a korábbi H Barhoz képest."],
      ["Egyszerű használat", "Otthonra és irodába is."],
      ["Modern dizájn", "Kompakt, prémium megjelenés."],
    ],
    modules: [
      {
        title: "Mire jó az SW-LITE? Mit támogat?",
        lead: "Tudatos vízfogyasztás a mindennapokban",
        text: "",
        list: ["a napi folyadékbevitelt", "a megfelelő hidratáltságot", "az energikusabb mindennapokat", "hidrogénben gazdag víz előállítását", "a tudatosabb vízfogyasztást", "a rendszeres ivási szokások kialakítását", "a tisztább, szűrt víz fogyasztását", "a megfelelő folyadékbevitelt aktív életmód és sport mellett", "a regenerációs és pihenési rutint", "az egészségtudatos életmódot"],
        note: "Kiemelten: hidrogénben gazdag víz · szűrt víz · napi hidratálás · tudatos vízfogyasztás · az aktív életmód támogatása",
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "SW-LITE"],
      ["Technológia", "Hidrogéngáz-előállító technológia · vízszűrő rendszer"],
      ["Elődje", "H Bar – nagyobb kapacitással, új kialakítással"],
      ["Felhasználás", "Otthon és iroda"],
      ["Elérhetőség", "Várhatóan 2027. március 1-jétől"],
    ],
  }
};

export function OlyProductPage({ slug }) {
  const p = olyProductPages[slug];
  if (!p) return null;
  return (
    <article className="olyPdp">
      <a className="olyPdpBack" href="#olylife"><ArrowLeft size={14} /> Vissza az OlyLife készülékekhez</a>
      <header className="olyPdpTop">
        <div className="olyPdpImage"><img src={p.image} alt={p.name} /></div>
        <div className="olyPdpInfo">
          <p className="olyPdpEyebrow">{p.eyebrow}</p>
          <h1>{p.name}</h1>
          <p className="olyPdpSubtitle">{p.subtitle}</p>
          {p.price && <p className="olyPdpPrice">{p.price}</p>}
          <p className="olyPdpIntro">{p.intro}</p>
          {p.availability && <p className="olyPdpNote">{p.availability}</p>}
          {p.box && <><h2 className="olyPdpSmallTitle">A csomag tartalma</h2>
          <ul className="olyPdpChecks">{p.box.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></>}
        </div>
      </header>

      {p.hook && <section className="olyPdpHook">
        <h2>{p.hook.title}</h2>
        <p>{p.hook.text}</p>
      </section>}

      {p.techs && <section className="olyPdpTechs">
        <h2>{p.techsTitle || "Technológiák"}</h2>
        <div>{p.techs.map(([n, d]) => <div key={n}><strong>{n}</strong><p>{d}</p></div>)}</div>
      </section>}

      {(p.modules || []).map((m) => (
        <section className="olyPdpModule" key={m.title}>
          <h2>{m.title}</h2>
          <p className="olyPdpLead">{m.lead}</p>
          <p>{m.text}</p>
          {m.list && <h3>{m.listTitle}</h3>}
          {m.list && <ul className="olyPdpChecks">{m.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>}
          {m.list2 && <><h3>{m.list2Title}</h3><ul className="olyPdpChecks">{m.list2.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></>}
          {m.subs && <div className="olyPdpSubs">{m.subs.map((sb) => (
            <div key={sb.title}><h4>{sb.title}</h4><p>{sb.text}</p>{sb.list && <ul className="olyPdpChecks">{sb.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>}</div>
          ))}</div>}
          {m.note && <p className="olyPdpNote">{m.note}</p>}
        </section>
      ))}

      {p.custom && <section className="olyPdpModule">
        <h2>{p.custom.title}</h2>
        <ul className="olyPdpChecks">{p.custom.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
      </section>}

      {p.specs && <section className="olyPdpSpecs">
        <h2>Műszaki adatok</h2>
        <table><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
      </section>}

      {p.usage && p.contra && <div className="olyPdpTwo">
        <section className="olyPdpBox">
          <h2>{p.usageTitle || "Használat"}</h2>
          <ul className="olyPdpChecks">{p.usage.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
        </section>
        <section className="olyPdpBox olyPdpWarn">
          <h2>{p.contraTitle || "Mikor ne használd?"}</h2>
          <ul>{p.contra.map((x) => <li key={x}>{x}</li>)}</ul>
          {p.contraLocal && <><h3>{p.contraLocalTitle || "Helyi ellenjavallatok – ezeken a területeken ne használd"}</h3><ul>{p.contraLocal.map((x) => <li key={x}>{x}</li>)}</ul></>}
          <p>{p.contraNote || "Ha bármilyen egészségügyi kérdésed van, használat előtt kérdezd meg a kezelőorvosodat."}</p>
        </section>
      </div>}

      <p className="olyPdpDisclaimer">Az OlyLife termékek wellness- és szépségápolási eszközök, nem orvostechnikai eszközök, és nem szolgálnak betegségek diagnosztizálására, kezelésére vagy megelőzésére.</p>
    </article>
  );
}
