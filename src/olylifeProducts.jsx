import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import { olyProductText, olyUi } from "./olylifeProductsI18n.js";
import { OlyOrder } from "./olylifeOrder.jsx";
import { OlyAquaReel } from "./olylifeAqua.jsx";

// Full OlyLife product pages (#olylife/<slug>). Own editorial wording,
// wellness and cosmetic language only – no medical or therapeutic claims.
export const olyProductPages = {
  "tera-p90-plus": {
    name: "OlyLife THz Tera-P90+",
    image: "https://www.olylifeint.com/Res/img/product/OLY-HCA002A.png",
    price: "1 650 USD",
    eyebrow: "OLYLIFE · OTTHONI WELLNESSRENDSZER",
    techsTitle: "A rendszer öt technológiája",
    subtitle: "Öt technológia összhangban – egyetlen készülékcsaládban.",
    intro:
      "A THz Tera-P90+ egyetlen rendszerben egyesíti a PEMF-et, a terahertz-technológiát, a vörös fényt, az EMS-t és az RF-et. A lábpaneles főegység mellé a Revitaluxe masszírozó és a Frost Age arcápoló készülék is a csomag része – így a regeneráció, a jó közérzet és a bőrápolás egy helyen, otthon valósulhat meg.",
    box: ["THz Tera-P90+ főegység", "Revitaluxe masszírozó", "Frost Age arcápoló készülék", "Vezeték nélküli infravörös távirányító", "Tápegység, vezető gélek és használati útmutató"],
    benefits: ["támogathatja a vérkeringést és a mikrokeringést", "segíthet csillapítani a hát-, derék-, nyak- és ízületi fájdalmakat (TENS)", "hozzájárulhat a gyorsabb regenerációhoz", "segíthet ellazítani a feszült, fáradt izmokat", "támogathatja a kollagéntermelést és a bőr feszességét", "segíthet csökkenteni a ráncok látványát", "támogathatja a hajhagymák működését hajhullás esetén", "a kisállatodnak is jót tehet"],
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
        listTitle: "Neked való, ha szeretnél:",
        list: ["feszesebb, rugalmasabb bőrt", "üdébb, szebb bőrképet", "kiemelni az arc és a test kontúrjait", "kevésbé látható ráncokat", "technológiával kiegészíteni a szépségápolási rutinodat"],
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
      title: "A saját igényeidre hangolva",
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
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor.", "Terhesség alatt.", "Súlyos szívritmuszavar vagy angina.", "Epilepszia.", "Akut fertőzés vagy láz.", "Daganatos betegség.", "Mélyvénás trombózis."],
    contraLocal: ["Sérült bőr: nyílt seb, friss műtéti heg, kiütés, leégés.", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat."],
  },
  "tera-p90": {
    name: "OlyLife THz Tera-P90",
    image: "https://www.olylifeint.com/Main/assets/product/OLY-HCA002.png",
    price: "1 100 USD",
    eyebrow: "OLYLIFE · OTTHONI WELLNESSRENDSZER",
    subtitle: "PEMF és terahertz – kényelmesen, a saját otthonodban.",
    intro:
      "A Tera-P90 két technológiát egyesítő otthoni wellnessrendszer: a PEMF és a terahertz-technológia egyetlen lábpaneles készülékben dolgozik együtt, hogy támogassa a szervezet természetes folyamatait és a sejtek működését.",
    box: ["THz Tera-P90 főegység", "Tápegység", "Használati útmutató"],
    benefits: ["támogathatja a vérkeringést és a mikrokeringést", "jólesik, ha gyakran fázik a kezed-lábad, vagy estére elnehezül a lábad", "hozzájárulhat a gyorsabb regenerációhoz terhelés után", "segíthet ellazítani a merev, feszes izmokat", "támogathatja a szervezet öngyógyító képességét", "több energiát és jobb közérzetet adhat", "a kisállatodnak is jót tehet"],
    hook: {
      title: "Amikor a szervezeted több törődést kér",
      text: "Fáradtság, lassabb regenerálódás, gyengébbnek érzett keringés, feszes izmok – és az érzés, hogy a szervezeted már nem működik olyan lendületesen, mint régen. A Tera-P90 otthoni technológia, amely a PEMF és a terahertz-energia együttes erejével támogatja a szervezet természetes folyamatait.",
    },
    techsTitle: "Így dolgozik a két technológia",
    techs: [
      ["PEMF", "1 MHz-es pulzáló bioelektromágneses energia, amely a sejtek közötti kommunikációt és a sejtek energiafolyamatait támogatja – a regenerációért, a vitalitásért és a jobb közérzetért."],
      ["Terahertz", "A 3–3000 µm-es tartományba eső energia, amelyet „az élet fényeként” is emlegetnek. A molekuláris folyamatokkal kölcsönhatásba lépve támogatja a mikrokeringést és a szövetek működését."],
    ],
    modules: [
      {
        title: "Kinek ajánljuk?",
        lead: "Neked szól, ha ezek közül több is ismerős:",
        text: "",
        list: ["gyakran fázik a kezed és a lábad", "estére elnehezül a lábad", "terhelés után nehezebben töltődsz fel", "merevnek, feszesnek érzed az izmaidat", "hiányzik a napi lendületed", "tudatosan támogatnád a szervezeted regenerációját", "sokszor kimerültnek érzed magad", "a napod nagy részét ülve vagy állva töltöd", "sportolsz, és fontos számodra a gyors regeneráció"],
      },
      {
        title: "Rendszeres törődés a mindennapokban",
        lead: "Ne csak akkor figyelj magadra, amikor már elfáradtál",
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
    subtitle: "Hét technológia, amely a derekadra simul.",
    intro: "A Shaken Massager intelligens, derékra rögzíthető készülék, amely hét technológiát egyesít, elsősorban a has és a derék célzott kezelésére. Ülés, pihenés vagy könnyű mozgás közben is viselheted, így könnyen beilleszthető a mindennapjaidba.",
    benefits: ["elősegítheti a zsírégetést a has és a derék területén", "támogathatja a testkontúrozást, a feszesebb derék- és hasvonalat", "hozzájárulhat a törzsizmok erősítéséhez", "segítséget nyújthat a szülés utáni alakformálásban", "támogathatja a bőr feszességét", "ellazíthatja a derék izmait, kellemes melegséget ad"],
    hook: {
      title: "Felcsatolod, és közben élheted a napod",
      text: "Ultrahang, vibráció, hőterápia, masszázs, rádiófrekvencia, vörös fény és PEMF – mindez egy derékra illeszkedő eszközben. Felcsatolod, kiválasztod az üzemmódot, és közben akár olvashatsz, dolgozhatsz vagy pihenhetsz.",
    },
    techsTitle: "Mit rejt a Shaken?",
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
        title: "Válassz üzemmódot",
        lead: "Három beállítás, három különböző élmény",
        text: "",
        subs: [
          { title: "Testformáló mód", text: "Mind a hét technológia együtt dolgozik a derék és a has területén: PEMF, hőterápia, ultrahang, masszázs, vibráció, RF és vörös fény." },
          { title: "Masszázs mód", text: "PEMF, masszázs, vibráció, hőterápia és RF – kényelmesebb, regeneráló használatra." },
          { title: "Hőterápiás mód", text: "PEMF és hőterápia – a legegyszerűbb, komfortközpontú mód a derék melegen tartására." },
        ],
      },
      {
        title: "Irányítás a csuklódról",
        lead: "Mozgás közben is kézben tartod",
        text: "A készülék beépített Bluetooth-kapcsolattal működik, és okosórával is vezérelhető. Az okosóra beépített érzékelőivel a pulzusodat, a véroxigénszintedet és az alvásod minőségét is nyomon követheted.",
        listTitle: "Az okosórával:",
        list: ["üzemmódot válthatsz", "állíthatod az intenzitást", "használat közben is eléred a funkciókat", "mozgás közben is vezérelheted"],
        note: "Az Oly Watch okosóra később érkezik a kínálatba.",
      },
      {
        title: "Úgy illeszkedik, mintha rád szabták volna",
        lead: "Mozgás, hajolás és fordulás közben is a helyén marad",
        text: "A 70° és 120° között mozgatható csatlakozó követi a derék mozgását. 60–140 cm-es derékbőséghez és 40–130 kg-os testsúlyhoz ajánlott.",
        listTitle: "Minőségi anyagok: puha szilikon és 304-es rozsdamentes acél",
        list: ["jó hővezetés", "kopásálló", "korrózióálló", "könnyen tisztítható (alkoholos törlőkendővel)"],
      },
      {
        title: "Hol és hogyan segít?",
        lead: "Célzott törődés a derék és a has területén",
        text: "",
        list: ["a derék és a has ápolása", "a test kényeztetése", "masszázs, ellazulás", "melegítő kezelés", "alakformáló rutin", "kiegészítés az aktív életmódhoz és az edzéshez", "wellness a saját otthonodban"],
        list2Title: "Neked szól, ha:",
        list2: ["a napod nagy része ülésből áll", "célzottan törődnél a derekaddal és a hasaddal", "imádod a masszázst és a meleg érzését", "mozgalmas, aktív életet élsz", "a testformálást modern technológiával támogatnád", "használat közben sem szeretnél egy helyben ülni", "a szülés után visszanyernéd az alakod, de kevés a szabadidőd"],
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
    subtitle: "Négy technológia egyetlen elegáns pálcában.",
    intro: "A Vitality Wand egyetlen wellnesskészülékben egyesíti a terahertz-hullámokat, az ultra-hosszú hullámú PEMF-technológiát, a hőenergiát és a légmasszázst. A meleg, az irányított légáram és a frekvenciaalapú technológiák együtt támogatják a mindennapi regenerációt, az ellazulást és a komfortérzetet.",
    benefits: ["segíthet ellazítani a feszült izmokat", "támogathatja a helyi vérkeringést és a mikrokeringést", "hozzájárulhat a gyorsabb regenerációhoz edzés vagy egy hosszú nap után", "támogathatja egy adott testrész öngyógyító képességét", "kellemes melegséget és komfortérzetet ad", "a kisállatodnak is jót tehet"],
    hook: {
      title: "Egy hosszú nap után a tested is pihenést kér",
      text: "Sokat ülsz vagy állsz, fizikailag megterhelő a munkád, sportolsz – vagy egyszerűen elfáradt a tested egy hosszú nap után. Ilyenkor jólesik egy kis feltöltődés. A Vitality Wand egymagában több készüléket helyettesít: melegít, masszíroz, és frekvenciás technológiával is dolgozik.",
    },
    techsTitle: "Négy technológia egy regeneráló pillanatért",
    techs: [
      ["Terahertz", "Az elektromágneses spektrum különleges tartománya, „az élet fénye”. Célzottan a kiválasztott testrészre irányítható, és a szervezet természetes folyamatait, a mikrokeringést támogató rutin része lehet."],
      ["PEMF", "Ultra-hosszú hullámú, alacsony frekvenciájú váltakozó mágneses mező, amely a terahertzzel és a hővel együtt dolgozik."],
      ["Hőenergia", "Szabályozott, kellemes meleg, amely segít ellazítani az izmokat. Három fokozat: 60, 70 és 80 °C."],
      ["Légmasszázs", "Irányított légáram egyenletes, folyamatos nyomással, a masszázshoz hasonló érzéssel. Három fokozatban állítható."],
    ],
    modules: [
      {
        title: "Melyik helyzet ismerős?",
        lead: "A Vitality Wand sokféle élethelyzetben a segítségedre lehet",
        text: "",
        subs: [
          { title: "Estére elnehezül a tested", text: "Ha sokat ülsz vagy állsz, egy esti regenerációs rutin sokat segíthet." },
          { title: "Rendszeresen edzel", text: "A hő, a légmasszázs és a technológia az edzés utáni regenerációt egészíti ki." },
          { title: "Merevnek érzed az izmaidat", text: "A szabályozott meleg és az egyenletes légáram célzottan, a kiválasztott területen ad komfortot." },
          { title: "Végre kikapcsolnál", text: "Nem kell órákat rászánnod – egy hosszú nap után könnyen beilleszthető az otthoni rutinodba." },
          { title: "A klasszikus masszázsnál többre vágysz", text: "Ez nem egyszerű masszírozó: négy technológiát egyesít egyetlen készülékben." },
        ],
      },
      {
        title: "Kéz nélkül is használhatod",
        lead: "Intelligens állvány, automatikus forgással",
        text: "Az intelligens állványnak köszönhetően kéz nélkül is használhatod, így közben pihenhetsz, olvashatsz vagy egyszerűen ellazulhatsz. Az állvány automatikus forgó funkcióval is rendelkezik, a saját igényeidre szabva.",
        listTitle: "Jellemzők",
        list: ["3 hőfokozat: 60 / 70 / 80 °C", "3 légfokozat, a saját igényeid szerint", "45 perces automatikus kikapcsolás", "Automatikus hűtés használat után", "Automatikus tisztítás a használat végén", "Intelligens állvány automatikus forgással"],
      },
      {
        title: "Kinek ajánljuk?",
        lead: "Neked szól, ha:",
        text: "",
        list: ["a napodat főleg ülve vagy állva töltöd", "fizikailag megterhelő munkát végzel", "rendszeresen mozogsz, edzel", "edzés után szívesen lazítanál", "gyakran feszülnek az izmaid", "több figyelmet szánnál a regenerációra", "otthoni wellnessrutint építenél", "egyetlen készülékben keresed a legtöbb funkciót", "egy adott testrészed öngyógyító képességét támogatnád", "a kisállatod is élvezheti a jótékony hatását"],
        note: "A regeneráció nem csak akkor fontos, amikor már baj van – építsd be a hétköznapjaidba.",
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
    subtitle: "A H Bar megújult utódja.",
    intro: "Az SW-LITE modern vízrendszer, amely hidrogénben gazdag vizet állít elő. Továbbfejlesztett vízszűréssel és nagyobb kapacitással a hidrogénes víz a mindennapi folyadékbevitel természetes része lehet.",
    availability: "Várhatóan 2027. március 1-jétől rendelhető.",
    benefits: ["antioxidánsként segíthet csökkenteni az oxidatív stresszt", "támogathatja a sejtek védelmét és egészséges működését", "hozzájárulhat a gyulladásos folyamatok mérsékléséhez", "segíthet a gyorsabb regenerációban sport és fizikai terhelés után", "mérsékelheti a fáradtságérzetet, több energiát adhat", "támogathatja a bőr hidratáltságát és üde megjelenését", "segít a megfelelő folyadékbevitelben", "tisztább, szűrt vizet ad a mindennapokra"],
    hook: {
      title: "Hidrogénben gazdag víz, minden nap",
      text: "Az SW-LITE a H Bar továbbfejlesztett változata: nagyobb kapacitással és új kialakítással még könnyebben beilleszthető a hidrogénes víz a mindennapjaidba – otthon vagy az irodában.",
    },
    techsTitle: "Amit tud",
    techs: [
      ["Hidrogénes víz", "Hidrogénnel dúsított vizet állít elő."],
      ["Vízszűrés", "Beépített szűrőrendszer a tisztább vízért."],
      ["Nagyobb kapacitás", "Továbbfejlesztett kialakítás a korábbi H Barhoz képest."],
      ["Egyszerű használat", "Otthonra és irodába is."],
      ["Modern dizájn", "Kompakt, prémium megjelenés."],
    ],
    modules: [
      { title: "Miben segítheti a hidrogénes víz a szervezetet?", lead: "Apró molekula, sokrétű támogatás", text: "A molekuláris hidrogén (H₂) a legkisebb molekula, ezért könnyen eljut a sejtekhez. Antioxidánsként segíthet semlegesíteni a káros szabad gyököket, így támogathatja a szervezet természetes védekezését az oxidatív stresszel szemben." },
      {
        title: "Miben segít az SW-LITE?",
        lead: "Vele könnyebb, hogy:",
        text: "",
        list: ["naponta elegendő folyadékot igyál", "jól hidratált maradj", "lendületesebbek legyenek a napjaid", "hidrogénben gazdag víz legyen mindig kéznél", "tudatosabban igyál vizet", "kialakuljon a rendszeres ivás szokása", "tisztább, szűrt vizet fogyassz", "sport és aktív életmód mellett is elég folyadékhoz juss", "a pihenés és a regeneráció is támogatást kapjon", "az egészségtudatos életmódod része legyen"],
        note: "Röviden: hidrogénben gazdag, szűrt víz a mindennapi hidratáláshoz és az aktív életmódhoz.",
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
  },
  "sw-max": {
    name: "OlyLife SW-MAX",
    image: "/media/olylife/olylife-sw-max.jpg",
    price: "2000 USD",
    eyebrow: "OLYLIFE · INTELLIGENS VÍZRENDSZER",
    subtitle: "Személyre szabott víz, egy készülékben.",
    intro: "Az SW-MAX az OlyLife intelligens, személyre szabható vízrendszere. Egyetlen készülékben ötvözi a víztisztítást, az ásványianyag-dúsítást, a hidrogénben gazdag vizet, az azonnali melegítést és az intelligens adagolást, mindezt egy összekapcsolt wellness-rendszer részeként.",
    availability: "Várhatóan 2027. március 1-jétől rendelhető.",
    hook: {
      title: "Tisztább víz, a te igényeidhez igazítva",
      text: "Az okoskarkötővel és az Otralive alkalmazással összekapcsolva az SW-MAX a felhasználói adatok alapján személyre szabottabb hidratálást támogat – így a vízfogyasztás tudatosabb része lehet az egészségtudatos életmódnak.",
    },
    techsTitle: "Amit tud",
    techs: [
      ["Víztisztítás", "Segít eltávolítani a szennyeződéseket a tisztább, jobb ízű vízért."],
      ["Ásványianyag-dúsítás", "Ásványi anyagokkal egészíti ki a vizet a kiegyensúlyozott, jó ízért."],
      ["Hidrogénben gazdag víz", "Hidrogénben gazdag vizet ad a napi rutinhoz."],
      ["Azonnali melegítés", "Forró víz, amikor szükséged van rá."],
      ["Intelligens adagolás", "A kívánt hőmérsékletű és mennyiségű vizet adja."],
    ],
    modules: [
      {
        title: "Beépített technológia",
        lead: "Egy rendszer, sok funkció",
        text: "",
        list: ["fejlett víztisztítás", "ásványianyag-dúsító technológia", "hidrogénfejlesztés", "azonnali melegítés", "vezérlés alkalmazással", "okoskarkötő-kapcsolat", "fiókos szűrőcsere", "intelligens vízrendszer"],
      },
      {
        title: "Okosabb, személyre szabott élmény",
        lead: "Okoskarkötő · Otralive app · adatelemzés",
        text: "Az SW-MAX együttműködik az okoskarkötővel és az Otralive alkalmazással. A wellness-adataid elemzése alapján a készülék az igényeidhez igazodva támogatja a hidratálásodat, és idővel egyre jobban alkalmazkodik hozzád.",
      },
      {
        title: "SW-LITE vagy SW-MAX?",
        lead: "Melyik illik hozzád?",
        text: "Az SW-LITE (600 USD) a H Bar továbbfejlesztett utódja: hidrogénben gazdag, szűrt vizet ad otthonra vagy az irodába. Az SW-MAX (2000 USD) ennél többet tud: ásványianyag-dúsítással, azonnali melegítéssel, intelligens adagolással, appos vezérléssel és okoskarkötő-kapcsolattal teljes, személyre szabott vízrendszer.",
        note: "Röviden: aki egyszerű, hidrogénben gazdag vizet szeretne, annak az SW-LITE; aki mindent egy készülékben, annak az SW-MAX.",
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "SW-MAX"],
      ["Funkciók", "Víztisztítás · ásványianyag-dúsítás · hidrogénben gazdag víz · azonnali melegítés · intelligens adagolás"],
      ["Kapcsolat", "Okoskarkötő · Otralive alkalmazás"],
      ["Szűrőcsere", "Fiókos kialakítás"],
      ["Elérhetőség", "Várhatóan 2027. március 1-jétől"],
    ],
  },
  "galaxy-g1-max": {
    name: "OlyLife Galaxy G1-MAX",
    image: "/media/olylife/olylife-galaxy-g1-max.jpg",
    price: "500 USD",
    eyebrow: "OLYLIFE · SZEMKÖRNYÉK ÉS RELAXÁCIÓ",
    subtitle: "A Galaxy G-One új generációs utódja.",
    intro: "A Galaxy G1-MAX személyre szabható szemkörnyékápoló és relaxációs készülék. Egyetlen eszközben ötvözi a melegítést és a hűtést, a légpárnás és a vibrációs masszázst, a fehér zajt, a 7,8 Hz-es PEMF-et (pulzáló elektromágneses tér) és az EEG-érzékelést (az agy elektromos aktivitásának mérését).",
    availability: "Várhatóan 2027. január 1-jétől rendelhető.",
    benefits: ["segíthet ellazítani a fáradt, megterhelt szemet", "hozzájárulhat a szemkörnyék felfrissüléséhez", "elősegítheti a nyugodtabb elalvást", "támogathatja a frissebb, energikusabb ébredést", "segíthet oldani a feszültséget és a stresszt", "elmélyítheti a meditáció és a pihenés élményét"],
    hook: {
      title: "Új generáció, több lehetőség",
      text: "A G1-MAX megtartja mindazt, amit a G-One használói szerettek – a szemkörnyéki légpárnás masszázst, a vibrációt és a kellemes melegítést –, és intelligens funkciókkal, bővebb programkínálattal egészíti ki, változatlan áron.",
    },
    techsTitle: "Amit tud",
    techs: [
      ["EEG-visszajelzés", "Valós időben mutatja az agyi aktivitás változásait."],
      ["Személyre szabás", "Az Otralive alkalmazás mesterséges intelligenciával ad javaslatokat, a beállítások pedig egyénileg módosíthatók."],
      ["Állítható PEMF", "7,8 Hz-es PEMF, egyénileg beállítható frekvenciával."],
      ["Meleg és hideg terápia", "Váltakozó melegítés és hűtés a szem környékén."],
      ["Masszázs és vibráció", "Ritmikus légpárnás masszázs és finom vibráció a szem körül."],
      ["Fehér zaj", "Egyenletes, nyugtató háttérhang az ellazuláshoz."],
    ],
    modules: [
      {
        title: "Programok a nap minden szakaszára",
        lead: "Már nemcsak a szem pihentetésére",
        text: "A G1-MAX külön programokat kínál az esti lecsendesedéshez, a reggeli ébredéshez és a meditációhoz, így a napi rutinod több pontján is helyet kaphat.",
        subs: [
          { title: "Alvás", text: "Esti, elalvás előtti rutinhoz." },
          { title: "Ébredés", text: "Lefekvés előtt vagy a reggeli rutin részeként." },
          { title: "Meditáció", text: "Az ellazulás és a lecsendesedés támogatására." },
        ],
      },
    ],
    specs: [
      ["Márka", "OlyLife"],
      ["Modell", "Galaxy G1-MAX"],
      ["Elődje", "Galaxy G-One"],
      ["Technológia", "Melegítés és hűtés · légpárnás és vibrációs masszázs · fehér zaj · 7,8 Hz PEMF · EEG-érzékelés"],
      ["Alkalmazás", "Otralive"],
      ["Garancia", "2 év"],
      ["Elérhetőség", "Várhatóan 2027. január 1-jétől"],
    ],
  },
};

export function OlyProductPage({ slug, lang = "hu" }) {
  const base = olyProductPages[slug];
  if (!base) return null;
  const tr = lang !== "hu" ? olyProductText[lang]?.[slug] : null;
  const p = tr ? { ...base, ...tr } : base;
  const ui = olyUi[tr ? lang : "hu"];
  return (
    <article className="olyPdp">
      <a className="olyPdpBack" href="#olylife"><ArrowLeft size={14} /> {ui.back}</a>
      <header className="olyPdpTop">
        <div className="olyPdpImage"><img src={p.image} alt={p.name} /></div>
        <div className="olyPdpInfo">
          <p className="olyPdpEyebrow">{p.eyebrow}</p>
          <h1>{p.name}</h1>
          <p className="olyPdpSubtitle">{p.subtitle}</p>
          {p.price && <p className="olyPdpPrice">{p.price}</p>}
          <p className="olyPdpIntro">{p.intro}</p>
          {p.availability && <p className="olyPdpNote">{p.availability}</p>}
          <OlyOrder slug={slug} name={p.name} price={p.price} lang={tr ? lang : "hu"} />
          {p.box && <><h2 className="olyPdpSmallTitle">{ui.box}</h2>
          <ul className="olyPdpChecks">{p.box.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></>}
        </div>
      </header>

      {(slug === "galaxy-g1-max" || slug === "sw-max") && !tr && <OlyAquaReel slug={slug} withLink={false} />}

      {p.hook && <section className="olyPdpHook">
        <h2>{p.hook.title}</h2>
        <p>{p.hook.text}</p>
      </section>}

      {p.benefits && <section className="olyPdpBenefits">
        <h2>{ui.benefits}</h2>
        <ul className="olyPdpChecks">{p.benefits.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
      </section>}

      {p.techs && <section className="olyPdpTechs">
        <h2>{p.techsTitle || ui.techs}</h2>
        <div>{p.techs.map(([n, d]) => <div key={n}><strong>{n}</strong><p>{d}</p></div>)}</div>
      </section>}

      {(p.modules || []).map((m) => (
        <section className="olyPdpModule" key={m.title}>
          <h2>{m.title}</h2>
          {slug === "tera-p90-plus" && m.title.includes("Frost Age") && lang === "hu" && (
            <figure style={{textAlign:"center", margin:"1.5rem auto",maxWidth:"42rem",padding:"1.4rem 1rem",borderBlock:"1px solid #c5aa7866",textWrap:"balance"}}>
              <strong style={{fontFamily:"Georgia, serif",fontSize:"clamp(1.3rem, 3vw, 1.8rem)",lineHeight:1.35}}>Mi minden fér bele 20 percbe, ha ezt az időt kizárólag önmagadra fordítod?</strong>
              <p>Arcizomstimuláció, rádiófrekvenciás technológia és az otthoni szépségápolás új lehetőségei.</p>
              <blockquote style={{margin:"1rem auto",font:"italic 1.2rem/1.5 Georgia, serif"}}>„Van, amit ezer szóval sem lehet igazán elmesélni. Azt személyesen kell megtapasztalni.”</blockquote>
              <figcaption style={{letterSpacing:".06em"}}>Beauty by Ildy – Wellness Select</figcaption>
            </figure>
          )}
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
        <h2>{ui.specs}</h2>
        <table><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
      </section>}

      {p.usage && p.contra && <div className="olyPdpTwo">
        <section className="olyPdpBox">
          <h2>{p.usageTitle || ui.usage}</h2>
          <ul className="olyPdpChecks">{p.usage.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
        </section>
        <section className="olyPdpBox olyPdpWarn">
          <h2>{p.contraTitle || ui.contra}</h2>
          <ul>{p.contra.map((x) => <li key={x}>{x}</li>)}</ul>
          {p.contraLocal && <><h3>{p.contraLocalTitle || ui.contraLocal}</h3><ul>{p.contraLocal.map((x) => <li key={x}>{x}</li>)}</ul></>}
          <p>{p.contraNote || ui.contraNote}</p>
        </section>
      </div>}

      <p className="olyPdpDisclaimer">{ui.disclaimer}</p>
      <p className="olyPdpPartner">{ui.partner}</p>
    </article>
  );
}
