import React, { useState, useRef } from "react";
import { ExternalLink } from "lucide-react";
import "./magazine.css";
import {TopicHero} from "./topicHero.jsx";
import {subpageMedia} from "./subpage-media.js";

const ARTICLES = {
  hu: [
    {
        "tag": "SZEMPIHENTETÉS · 2026. DECEMBER",
        "title": "Fáradt a szemed a nap végére?",
        "dek": "Átlagosan napi 7–9 órát töltünk képernyő előtt: telefon, laptop, tévé. Nem csoda, ha estére a szem fáradt, feszült, és nehezebb kikapcsolni. Ezt hívjuk digitális szemfáradtságnak, és ma ez az egyik leggyakoribb szemmel kapcsolatos panasz.",
        "image": {
            "src": "/media/magazine/faradt-szem-kek.jpg",
            "alt": "Kék szem közelről, fénycsíkkal"
        },
        "body": [
            "Miért fárad el a szem? A képernyő előtt a szem szinte megállás nélkül fókuszál, és közben jóval ritkábban pislogunk. Ehhez sokszor túl erős vagy túl gyenge fény és görnyedt testtartás is társul. Ilyenkor jelentkezhet szemszárazság, fejfájás, homályos látás, és a nyak meg a váll is megfeszülhet."
        ],
        "image2": {
            "src": "/media/magazine/kepernyo-feny-szemuveg.jpg",
            "alt": "Szemüveges arc képernyőfénnyel és számsorokkal"
        },
        "tipsTitle": "Néhány egyszerű szokás, ami sokat segíthet:",
        "tips": [
            "20-20-20 szabály: 20 percenként nézz 20 másodpercig valami 6 méternél távolabbi pontra",
            "Pislogj tudatosan, mert képernyő előtt sokkal ritkábban pislogunk",
            "Állítsd be a fényerőt a környezethez, és figyelj, hogy ne essen közvetlen fény a képernyőre",
            "A monitor szemmagasságban, nagyjából 50–70 centire legyen tőled, és ülj egyenesen",
            "Este kapcsold be az éjszakai módot, és lefekvés előtt egy órával tedd le a telefont",
            "Adj a szemednek pár perc meleget és teljes sötétséget, ez az egyik legjobb módja az ellazulásnak",
            "Ha a panaszok gyakran visszatérnek, érdemes szemvizsgálatra menni"
        ],
        "outro": "A Beauty by Ildy oldalán olyan modern eszközöket is bemutatunk, amelyek melegítéssel, masszázzsal és nyugtató programokkal segíthetnek a szem és a test ellazulásában. 🩵",
        "cta": "SZEMPIHENTETŐ ESZKÖZ MEGTEKINTÉSE",
        "href": "#olylife/galaxy-g1-max"
    },
    {
        "tag": "MENOPAUZA 40+/50+ · 2026. NOVEMBER 18.",
        "title": "Menopauza hormonok nélkül: mit ajánl az új európai szakmai állásfoglalás?",
        "dek": "A European Society of Gynecology 2026. november 18-án közzétett konszenzusdokumentuma értékeli a hőhullámok, az alvási és hangulati panaszok, valamint a hüvelyi és húgyúti tünetek hormonmentes kezelési lehetőségeit.",
        "body": [
            "A menopauza nem egyetlen tünetet jelent. A hőhullámok és az éjszakai izzadás mellett a közérzet, az alvás és a hüvelyi-húgyúti egészség is érintett lehet. A hormonkezelés sok nőnél hatékony, de ellenjavallat, egyéni kockázat vagy személyes döntés miatt nem mindenki számára megfelelő. Az új európai szakmai állásfoglalás ezért azt vizsgálja, mely hormonmentes megoldások mögött áll érdemi klinikai bizonyíték.",
            "A hőhullámok gyógyszeres kezelésében a neurokininreceptor-antagonisták — köztük a fezolinetant és az elinzanetant — a legjobban alátámasztott hormonmentes lehetőségek közé tartoznak. Bizonyos antidepresszánsok és más gyógyszerek szintén segíthetnek, de a hatás, az ellenjavallatok és a mellékhatások eltérők. Ezek vényköteles orvosi kezelések, nem kozmetikumok vagy általános wellness-termékek; az európai engedélyezést és a magyarországi elérhetőséget készítményenként kell ellenőrizni.",
            "A kognitív viselkedésterápia és a klinikai hipnózis a hőhullámokhoz kapcsolódó megterhelést, az alvást és az életminőséget javíthatja. Ez nem feltétlenül jelenti azt, hogy maguk a hőhullámok ugyanilyen mértékben ritkulnak. Az étrend, a rendszeres mozgás és az életmódi támogatás az általános egészség része, de nem helyettesítik a célzott tünetkezelést.",
            "A fitoösztrogének, növényi kivonatok, akupunktúra és más kiegészítő eljárások bizonyítékai változóak vagy korlátozottak. Egy készítmény természetes eredete önmagában nem igazolja sem a hatásosságát, sem a biztonságát. Különösen fontos a gyógyszerkölcsönhatások és az egyéni betegségek figyelembevétele.",
            "A menopauzához társuló hüvelyszárazság és egyéb urogenitális panaszok esetén a síkosítók, hidratálók, egyes hialuronsavas készítmények és a medencefenék-terápia tüneti segítséget adhatnak. Az állásfoglalás szerint a hüvelyi lézerkezelés rutinszerű alkalmazását a jelenlegi bizonyítékok nem támasztják alá. Egy eszköz technológiai újdonsága vagy CE-jelzése nem bizonyítja a klinikai eredményességét.",
            "A dokumentum szakértői konszenzus, amely szakirodalmi áttekintésre, klinikai irányelvekre és humán vizsgálatokra épül; nem új, egyetlen készüléken vagy készterméken végzett klinikai kísérlet. Nem közölhető belőle minden kezelésre egységes százalékos javulás. A választásnál a tünetek súlyossága, a kórtörténet, a mellékhatások és a helyi gyógyszerengedélyezés számít.",
            "A Beauty by Ildy álláspontja: a hormonmentes kezelés nem egyetlen csodatermék. A legjobb megoldás személyre szabott, bizonyítékokon alapuló orvosi és életmódi döntés. Tartós vagy súlyos panaszoknál nőgyógyásszal vagy menopauza-szakrendeléssel érdemes egyeztetni. Ez a cikk tájékoztatás, nem személyes kezelési javaslat."
        ],
        "source": "European Society of Gynecology · Gynecological Endocrinology · 2026.11.18",
        "url": "https://doi.org/10.1080/09513590.2026.2751783"
    },
    {
      tag:"MENOPAUZA 40+/50+ · 2026. SZEPTEMBER",
      title:"Hőhullámok világszerte: egy új metaanalízis megmutatja, mennyire gyakoriak valójában",
      dek:"A Climacteric folyóiratban 2026. szeptember 16-án megjelent szisztematikus áttekintés és metaanalízis a menopauzális vazomotoros tünetek globális előfordulását vizsgálta.",
      body:[
        "A hőhullámok és az éjszakai izzadás a menopauza legismertebb tünetei közé tartoznak, de gyakoriságuk régiónként, életkoronként és a menopauza szakasza szerint is eltérhet. Az új összegzés célja az volt, hogy több ország adataiból átfogóbb képet adjon.",
        "Az ilyen metaanalízisek azért fontosak, mert nem egyetlen klinika vagy ország tapasztalatát emelik általános érvényűvé. Ugyanakkor az eltérő kérdőívek, definíciók és vizsgált populációk miatt a számokat mindig a módszertani háttérrel együtt kell értelmezni.",
        "Beauty by Ildy-szempontból a tanulság egyszerű: a menopauzás jóllét nem rétegtéma. A tünetek gyakoriak, de az egyéni terhelés nagyon különböző lehet, ezért a wellness-tartalmaknál különválasztjuk az életmódtámogatást, a nem hormonális lehetőségeket és az orvosi kezelést."
      ],
      source:"Climacteric / PubMed · 2026.09.16",
      url:"https://pubmed.ncbi.nlm.nih.gov/42747278/"
    },
    {
      tag:"FRISS TUDOMÁNY · 2026. SZEPTEMBER",
      title:"Exoszóma-hype után: most jön a minőségellenőrzés korszaka?",
      dek:"Egy 2026. szeptember 9-én megjelent szakirodalmi áttekintés szerint a bőrre szánt mikrobiom-eredetű vezikulák körül a marketingnyelv gyorsabban fejlődött, mint az egységes azonosítási és minőségbiztosítási szabályok.",
      body:[
        "Az „exoszóma” szó 2026-ban már nem csak laboratóriumi kifejezés: egyre több kozmetikai kommunikációban jelenik meg. A friss koreai szakirodalmi áttekintés azonban arra figyelmeztet, hogy a különböző eredetű extracelluláris vezikulákat nem lehet automatikusan egyetlen kategóriaként kezelni.",
        "A valódi kérdés ezért nem az, hogy szerepel-e az „exosome” szó a csomagoláson, hanem az, hogy pontosan miből származik az anyag, hogyan azonosították, hogyan standardizálták a gyártást, és milyen minőségellenőrzést végeztek.",
        "Beauty by Ildy-szempontból ez fontos váltás: a következő időszakban az exoszóma-jellegű termékeknél nem a trendi kulcsszó lesz az első szűrő, hanem a forrás, a gyártási minőség, az alkalmazott technológia és az állítások bizonyítékszintje."
      ],
      source:"PubMed / Genes & Genomics · 2026.09.09",
      url:"https://pubmed.ncbi.nlm.nih.gov/42714753/"
    },
    {
      tag:"INTELLIGENS WELLNESS · 2026",
      title:"Prysm iO: 15 másodperc alatt bőrkarotinoid-mérés — mire jó valójában?",
      dek:"A Nu Skin 2026-ban fogyasztói piacra vitte a Prysm iO platformot, amely ujjbegyen végzett, nem invazív méréssel 15 másodperc alatt becsüli a bőr karotinoidszintjét.",
      body:[
        "A Prysm iO a beauty tech és a wellness tech határán mozog. A gyártó közlése szerint a készülék a bőr karotinoidszintjét méri, majd az eredményt digitális platformon keresztül követhetővé teszi.",
        "Ez nem vérvizsgálat és nem diagnosztikai eszköz. Inkább egy trendkövető mérés: arra lehet érdekes, hogy ugyanazon embernél időben hogyan változik egy biomarker-jellegű érték a táplálkozás, életmód és kiegészítők mellett.",
        "A technológia azért különösen érdekes, mert jól mutatja, merre tart a wellness: egyszeri termékajánlás helyett folyamatos mérés, visszajelzés és személyre szabottabb digitális élmény felé."
      ],
      source:"Nu Skin Enterprises · 2026.04.02",
      url:"https://ir.nuskin.com/news-releases/news-release-details/nu-skin-launches-prysm-iotm-revolutionary-ai-powered-platform"
    },
    {
      tag:"BEAUTY TECH RADAR · 2026. SZEPTEMBER",
      title:"LED és mikroáram már nem rétegtermék: ezt mutatják a 2026-os beauty díjak",
      dek:"Az Allure 2026-os Best of Beauty bőrápolási válogatásában külön beauty-device kategória is hangsúlyos, többek között LED- és mikroáramos készülékekkel.",
      body:[
        "Az otthoni beauty eszközök néhány éve még különleges kiegészítőnek számítottak; 2026-ban már a mainstream bőrápolási válogatások részei. Az Allure idei listáján például LED-es maszk és mikroáramos eszköz is szerepel.",
        "Ez önmagában nem klinikai bizonyíték — egy szerkesztőségi díj nem helyettesít kontrollált vizsgálatot. Viszont jól jelzi a fogyasztói irányt: a bőrápolás egyre inkább formula + eszköz + rutin kombinációvá válik.",
        "A Beauty by Ildy ezért külön kezeli majd a technológiákat: mire van valódi evidencia, milyen teljesítményt lehet otthoni használattól reálisan várni, és hol kezdődik a túlzó marketing."
      ],
      source:"Allure Best of Beauty 2026 · Skin Care Winners",
      url:"https://www.allure.com/story/best-of-beauty-2026-skin-care-product-winners"
    }
,

    {
      tag:"LONGEVITY · 2026",
      title:"A bőr mint az öregedés egyik legláthatóbb biomarkere",
      dek:"Egy 2026-os EMBO Journal áttekintés a bőröregedést már nem pusztán kozmetikai kérdésként kezeli, hanem a szöveti öregedés és regeneráció egyik jól megfigyelhető modelljeként.",
      body:[
        "A friss áttekintés szerint a bőr öregedésében egyszerre vesz részt a sejtszeneszcencia, a mitokondriális működés változása, a mikrobiom, a hormonális szabályozás, a gyulladás és a környezeti exposzóma.",
        "Ez azért fontos, mert a longevity-szemlélet nem egyetlen „anti-aging” összetevőt keres. Inkább azt vizsgálja, hogyan tartható fenn hosszabb ideig a barrier, a regenerációs képesség, az immunvédelem és a szöveti rugalmasság.",
        "A Beauty by Ildy Longevity tartalmaiban ezért különválasztjuk a bizonyított bőrápolási lépéseket a még kísérleti, biológiai öregedést célzó megközelítésektől."
      ],
      source:"EMBO Journal / PubMed · 2026.07",
      url:"https://pubmed.ncbi.nlm.nih.gov/42168603/"
    },
    {
      tag:"LONGEVITY SCIENCE · 2026. AUGUSZTUS",
      title:"NAD+: az egyik legfelkapottabb longevity-téma — de mit tudunk emberben?",
      dek:"A NAD+ biológiája erős tudományos alapokon áll, de a 2026-os áttekintések szerint az emberi anti-aging eredmények jóval kevésbé egyértelműek, mint a marketing sugallja.",
      body:[
        "A NAD+ kulcsszereplő az energia-anyagcserében, a DNS-javításhoz kapcsolódó folyamatokban és több sejtes stresszválaszban. Szintje és anyagcseréje az életkorral változik, ezért az NR, NMN és más NAD+-fokozó stratégiák a longevity-ipar központi témájává váltak.",
        "Egy 2026-os szisztematikus áttekintés 33 humán intervenciós vizsgálatot azonosított, de az eredmények végpontonként és készítményenként heterogének. A biológiai plausibilitás tehát nem ugyanaz, mint a bizonyított klinikai fiatalító hatás.",
        "A legérdekesebb kérdés most nem az, hogy „emeli-e a NAD+-ot”, hanem hogy ez milyen emberi egészség- vagy funkcionális kimenetelben jelent valódi, tartós előnyt."
      ],
      source:"Ageing Research Reviews / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41655607/"
    },
    {
      tag:"SKIN LONGEVITY · 2026",
      title:"Alvás, mozgás, stressz, étrend: a skin longevity nem csak krém kérdése",
      dek:"Egy 2026-os életmód-orvostani áttekintés szerint több hétköznapi tényező is összefügg a barrierrel, kollagénnel, gyulladással és a látható bőröregedéssel.",
      body:[
        "A bőröregedést nem lehet teljesen leválasztani az életmódról. A friss review humán és preklinikai adatok alapján a táplálkozást, mozgást, alvást, stresszt, dohányzást és alkoholfogyasztást is értékelte.",
        "A rendszeres mozgás, megfelelő alvás és kedvezőbb étrendi mintázatok több mechanizmuson keresztül kapcsolódhatnak a bőr jobb működéséhez, míg a krónikus stressz és a rossz alvás ronthatja a barrier-helyreállást és fokozhatja a gyulladásos jelátvitelt.",
        "Ez nem azt jelenti, hogy egyetlen életmódtipp „megfiatalítja” a bőrt. A longevity itt inkább összeadódó, hosszú távú kockázatcsökkentést és funkciómegőrzést jelent."
      ],
      source:"American Journal of Lifestyle Medicine / PubMed · 2026.05.15",
      url:"https://pubmed.ncbi.nlm.nih.gov/42145807/"
    },
    {
      tag:"BEAUTY EVIDENCE · 2026",
      title:"Kollagénitalok: miért mondanak egymásnak ellent a friss elemzések?",
      dek:"2025–2026-ban egyszerre jelentek meg kedvező és jóval szkeptikusabb összegzések az orális kollagén bőrre gyakorolt hatásáról.",
      body:[
        "Egy 2026-os umbrella review több korábbi metaanalízist összesítve kedvező kapcsolatot talált a kollagénbevitel és több bőrparaméter között. Más, szigorúbb elemzés viszont azt találta, hogy a jobb minőségű vagy ipari finanszírozástól független vizsgálatokban a hatás jóval kevésbé meggyőző.",
        "A különbség egyik oka az eltérő vizsgálati minőség, a készítmények, dózisok és végpontok heterogenitása. A „kollagén működik / nem működik” típusú címek ezért túl egyszerűek.",
        "Beauty by Ildy-szempontból a helyes megközelítés: termékspecifikus adatok, dózis, vizsgálati minőség, finanszírozás és reális hatásméret — nem pusztán az, hogy a címkén szerepel-e a kollagén."
      ],
      source:"Aesthetic Surgery Journal Open Forum / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41809116/"
    },
    {
      tag:"MENOPAUSE & SKIN · 2026",
      title:"Menopauza és bőröregedés: miért lett újra kutatási fókusz az ösztrogén?",
      dek:"2026-ban több szakmai közlemény és áttekintés is újra előtérbe hozta az ösztrogén bőrre gyakorolt hatását és a lokális hormonális megközelítések kérdését.",
      body:[
        "Az ösztrogén szerepet játszik többek között a kollagén-, elasztin-, pigmentációs és sebgyógyulási folyamatokban. Menopauza után ezek közül több mechanizmus megváltozhat, ami hozzájárulhat a szárazsághoz, elvékonyodáshoz és rugalmasságvesztéshez.",
        "A 2026-os irodalom azonban nem azt jelenti, hogy a hormonális kezelés általános beauty-megoldás lenne. A biztonság, indikáció, készítményforma és egyéni kockázat miatt ez orvosi kérdés.",
        "A beauty trend szempontjából mégis fontos: a menopauzás bőr egyre kevésbé „életkori bőrtípusként”, és egyre inkább külön biológiai állapotként jelenik meg a kutatásban."
      ],
      source:"Journal of the American Academy of Dermatology / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/40854497/"
    },
    {
      tag:"BEAUTY TECH EVIDENCE · 2026. AUGUSZTUS",
      title:"Otthoni beauty készülékek: mely technológiák mögött van most a legtöbb bizonyíték?",
      dek:"Egy 2026 augusztusi GRADE-alapú áttekintés látványos különbséget talált az otthoni lézer, LED, rádiófrekvencia és más eszköztípusok evidenciaszintje között.",
      body:[
        "A review szerint az otthoni frakcionált nem ablatív lézerek kapták a legerősebb, Level A evidenciát arcrejuvenációban. A LED és a rádiófrekvencia Level B, mérsékelt minőségű bizonyítékot kapott.",
        "Ez fontos ellenpontja annak az elképzelésnek, hogy minden otthoni beauty device lényegében ugyanazt tudja. A technológia neve önmagában sem elég: hullámhossz, energia, dózis, kialakítás és konkrét klinikai vizsgálat is számít.",
        "Ezért a Beauty by Ildy készülékértékeléseiben külön fogjuk jelölni a technológia általános evidenciáját és az adott konkrét készülék saját bizonyítékait."
      ],
      source:"Dermatologic Surgery / PubMed · 2026.08.04",
      url:"https://pubmed.ncbi.nlm.nih.gov/42545315/"
    }
  ],
  en: [
    {
        "tag": "EYE RELAXATION · DECEMBER 2026",
        "title": "Tired eyes by the end of the day?",
        "dek": "On average we spend 7–9 hours a day in front of screens: phone, laptop, TV. No wonder our eyes feel tired and tense by the evening, and switching off becomes harder. This is called digital eye strain, and today it is one of the most common eye-related complaints.",
        "image": {
            "src": "/media/magazine/faradt-szem-kek.jpg",
            "alt": "Close-up of a blue eye in a strip of light"
        },
        "body": [
            "Why do eyes get tired? In front of a screen the eyes focus almost non-stop, and we blink far less often. Light that is too bright or too dim and a hunched posture often add to this. Dry eyes, headaches and blurred vision may follow, and the neck and shoulders can tense up too."
        ],
        "image2": {
            "src": "/media/magazine/kepernyo-feny-szemuveg.jpg",
            "alt": "Face with glasses lit by screen light and code"
        },
        "tipsTitle": "A few simple habits that can help a lot:",
        "tips": [
            "The 20-20-20 rule: every 20 minutes, look at something more than 6 metres (20 feet) away for 20 seconds",
            "Blink consciously, because we blink much less in front of a screen",
            "Match the screen brightness to your surroundings and avoid direct light falling on the screen",
            "Keep the monitor at eye level, about 50–70 cm away, and sit upright",
            "Switch on night mode in the evening and put your phone down an hour before bed",
            "Give your eyes a few minutes of warmth and complete darkness, one of the best ways to relax",
            "If the discomfort keeps coming back, it is worth having an eye examination"
        ],
        "outro": "On Beauty by Ildy we also present modern devices that can help the eyes and body relax with warmth, massage and soothing programmes. 🩵",
        "cta": "VIEW THE EYE RELAXATION DEVICE",
        "href": "#olylife/galaxy-g1-max"
    },
    {
        "tag": "MENOPAUSE 40+/50+ · 18 NOVEMBER 2026",
        "title": "Menopause without hormones: what does the new European consensus recommend?",
        "dek": "A European Society of Gynecology statement published on 18 November 2026 reviews evidence-based non-hormonal approaches to hot flushes, sleep and mood symptoms, and genitourinary symptoms.",
        "body": [
            "Menopause can affect vasomotor symptoms, sleep, mood and genitourinary health. Hormone therapy remains effective for many people, but contraindications, personal risk or preference can make non-hormonal options important.",
            "For hot flushes, neurokinin receptor antagonists including fezolinetant and elinzanetant are among the most strongly supported non-hormonal medicines. Some antidepressants and other prescription medicines can also help, with different adverse effects and contraindications. Regulatory approval and availability must be checked country by country.",
            "Cognitive behavioural therapy and clinical hypnosis can reduce symptom-related distress and improve sleep and quality of life; this is not identical to demonstrating a reduction in the frequency of hot flushes. Lifestyle measures support overall health but may not replace targeted treatment.",
            "Evidence for phytoestrogens, botanical supplements, acupuncture and other complementary approaches ranges from moderate to limited. Natural does not automatically mean effective or safe.",
            "For genitourinary symptoms, lubricants, moisturisers, some hyaluronic-acid preparations and pelvic-floor training may offer symptomatic benefit. Current evidence does not support routine vaginal laser therapy.",
            "This is a professional consensus based on a structured review of clinical evidence, not a new trial of a specific product or device. Treatment choice should consider symptoms, medical history, adverse effects and local authorisation. This article is informational and not individual medical advice."
        ],
        "source": "European Society of Gynecology · Gynecological Endocrinology · 2026.11.18",
        "url": "https://doi.org/10.1080/09513590.2026.2751783"
    },
    {
      tag:"MENOPAUSE 40+/50+ · SEPTEMBER 2026",
      title:"Hot flushes worldwide: a new meta-analysis maps how common vasomotor symptoms really are",
      dek:"A systematic review and meta-analysis published in Climacteric on September 16, 2026 examined the global prevalence of menopausal vasomotor symptoms.",
      body:[
        "Hot flushes and night sweats are among the best-known menopause symptoms, but prevalence can vary by region, age and stage of the menopause transition. The new synthesis set out to combine data across populations for a broader picture.",
        "Meta-analyses like this matter because they reduce the temptation to generalise from one clinic or country. At the same time, differences in questionnaires, definitions and study populations mean prevalence figures still need methodological context.",
        "For Beauty by Ildy, the practical message is that menopausal wellbeing is not a niche topic. Symptoms are common, but burden varies widely, so we separate lifestyle support, non-hormonal options and medical treatment in our wellness coverage."
      ],
      source:"Climacteric / PubMed · 2026-09-16",
      url:"https://pubmed.ncbi.nlm.nih.gov/42747278/"
    },
    {
      tag:"NEW SCIENCE · SEPTEMBER 2026",
      title:"After the exosome hype: is quality control becoming the real story?",
      dek:"A review published on September 9, 2026 argues that terminology around microbiome-derived vesicles in skin-directed cosmetics has moved faster than harmonised identity and quality standards.",
      body:[
        "In 2026, “exosome” is no longer confined to the laboratory; it has entered cosmetic marketing. The new review warns that extracellular vesicles from different biological sources should not automatically be treated as one uniform category.",
        "The useful question is therefore not simply whether a product says “exosome”, but what the material is derived from, how it was identified, how manufacturing was standardised and what quality controls were applied.",
        "For Beauty by Ildy, this changes the filter: source, manufacturing quality, delivery technology and evidence behind claims matter more than the fashionable keyword itself."
      ],
      source:"PubMed / Genes & Genomics · 2026-09-09",
      url:"https://pubmed.ncbi.nlm.nih.gov/42714753/"
    },
    {
      tag:"INTELLIGENT WELLNESS · 2026",
      title:"Prysm iO: a 15-second skin carotenoid scan — what does it actually tell you?",
      dek:"Nu Skin brought Prysm iO to consumers in 2026, using a non-invasive fingertip scan to estimate skin carotenoid levels in about 15 seconds.",
      body:[
        "Prysm iO sits between beauty tech and wellness tech. According to Nu Skin, the device measures skin carotenoid levels and turns the result into a trackable digital wellness signal.",
        "It is not a blood test and it is not a diagnostic device. Its more realistic role is longitudinal tracking: observing how the same person’s reading changes over time alongside diet, lifestyle and supplementation.",
        "The bigger story is the direction of wellness technology: from one-off product recommendations toward repeated measurement, feedback loops and more personalised digital experiences."
      ],
      source:"Nu Skin Enterprises · 2026-04-02",
      url:"https://ir.nuskin.com/news-releases/news-release-details/nu-skin-launches-prysm-iotm-revolutionary-ai-powered-platform"
    },
    {
      tag:"BEAUTY TECH RADAR · SEPTEMBER 2026",
      title:"LED and microcurrent are going mainstream — the 2026 beauty awards show the shift",
      dek:"Allure’s 2026 Best of Beauty skincare selection gives visible space to at-home devices, including LED and microcurrent technology.",
      body:[
        "Only a few years ago at-home devices felt like a niche extra. In 2026 they are increasingly presented as part of mainstream skincare, with LED and microcurrent devices appearing in major editorial selections.",
        "An editorial award is not clinical proof. It does, however, signal a consumer shift: skincare is increasingly becoming a formula + device + routine ecosystem.",
        "Beauty by Ildy will separate excitement from evidence: what a technology can realistically do at home, what parameters matter, and where marketing begins to overpromise."
      ],
      source:"Allure Best of Beauty 2026 · Skin Care Winners",
      url:"https://www.allure.com/story/best-of-beauty-2026-skin-care-product-winners"
    }
,

    {
      tag:"LONGEVITY · 2026",
      title:"Skin as one of the most visible biomarkers of aging",
      dek:"A 2026 EMBO Journal review treats skin aging not only as a cosmetic issue, but as an observable model of tissue aging and regeneration.",
      body:[
        "The review describes skin aging as a convergence of cellular senescence, mitochondrial changes, microbiome shifts, hormonal signaling, inflammation and environmental exposome effects.",
        "That matters because a longevity framework does not look for one miracle anti-aging ingredient. It asks how barrier function, regeneration, immune defense and tissue resilience can be maintained for longer.",
        "Beauty by Ildy therefore separates established skin-care interventions from experimental approaches that aim to modify deeper biology of aging."
      ],
      source:"EMBO Journal / PubMed · 2026-07",
      url:"https://pubmed.ncbi.nlm.nih.gov/42168603/"
    },
    {
      tag:"LONGEVITY SCIENCE · AUGUST 2026",
      title:"NAD+: one of longevity’s hottest topics — what do human studies actually show?",
      dek:"NAD+ biology is scientifically compelling, but 2026 reviews show that human anti-aging outcomes are much less settled than the marketing often implies.",
      body:[
        "NAD+ is central to energy metabolism and multiple pathways linked to DNA repair and cellular stress responses. Because NAD+ metabolism changes with age, NR, NMN and other NAD+-boosting strategies have become major longevity topics.",
        "A 2026 systematic review identified 33 human intervention studies, yet outcomes remain heterogeneous across compounds and endpoints. Biological plausibility is not the same as proven clinical rejuvenation.",
        "The key question now is no longer simply whether a strategy raises NAD+-related markers, but whether it produces meaningful and durable improvements in human function or health."
      ],
      source:"Ageing Research Reviews / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41655607/"
    },
    {
      tag:"SKIN LONGEVITY · 2026",
      title:"Sleep, exercise, stress and diet: skin longevity is not only about creams",
      dek:"A 2026 lifestyle-medicine review links everyday behaviours with barrier function, collagen biology, inflammation and visible skin aging.",
      body:[
        "Skin aging cannot be completely separated from lifestyle. The review assessed nutrition, physical activity, sleep, psychological stress, smoking and alcohol across human and preclinical evidence.",
        "Regular activity, sufficient sleep and healthier dietary patterns may support skin function through several pathways, while chronic stress and poor sleep can impair barrier recovery and increase inflammatory signaling.",
        "This does not mean one lifestyle hack rejuvenates skin. In longevity terms, the value is cumulative: preserving function and reducing avoidable stressors over time."
      ],
      source:"American Journal of Lifestyle Medicine / PubMed · 2026-05-15",
      url:"https://pubmed.ncbi.nlm.nih.gov/42145807/"
    },
    {
      tag:"BEAUTY EVIDENCE · 2026",
      title:"Collagen drinks: why are recent reviews reaching different conclusions?",
      dek:"Recent 2025–2026 evidence includes both favorable syntheses and much more skeptical analyses of oral collagen for skin outcomes.",
      body:[
        "A 2026 umbrella review reported favorable associations across several skin outcomes, while another rigorous meta-analysis found that results weakened substantially in higher-quality or non-industry-funded studies.",
        "Differences in study quality, formulations, doses and endpoints help explain the disagreement. Simple headlines saying collagen either “works” or “doesn’t work” flatten a more complicated evidence base.",
        "Our filter is therefore product-specific: dose, trial quality, funding, comparator and realistic effect size matter more than the word collagen on the label."
      ],
      source:"Aesthetic Surgery Journal Open Forum / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41809116/"
    },
    {
      tag:"MENOPAUSE & SKIN · 2026",
      title:"Menopause and skin aging: why estrogen is back in the research spotlight",
      dek:"Several 2026 publications have renewed attention on estrogen’s role in skin physiology and the question of topical hormonal approaches.",
      body:[
        "Estrogen influences processes linked to collagen, elastin, pigmentation and wound repair. After menopause, changes in these pathways can contribute to dryness, thinning and loss of elasticity.",
        "That does not make hormonal treatment a general beauty recommendation. Safety, indication, formulation and individual risk make this a medical decision.",
        "The wider beauty shift is important: menopausal skin is increasingly being studied as a distinct biological context rather than simply an age bracket."
      ],
      source:"Journal of the American Academy of Dermatology / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/40854497/"
    },
    {
      tag:"BEAUTY TECH EVIDENCE · AUGUST 2026",
      title:"At-home beauty devices: which technologies currently have the strongest evidence?",
      dek:"An August 2026 GRADE-based review found striking differences in evidence quality between home fractional lasers, LED, radiofrequency and other modalities.",
      body:[
        "Home fractional nonablative lasers received Level A evidence for facial rejuvenation in the review. LED and radiofrequency received Level B, moderate-quality evidence.",
        "This is a useful counterweight to treating every home device as equivalent. Technology labels are not enough: wavelength, energy, dose, design and device-specific clinical testing all matter.",
        "Beauty by Ildy will therefore distinguish between evidence for a technology class and evidence for a particular device."
      ],
      source:"Dermatologic Surgery / PubMed · 2026-08-04",
      url:"https://pubmed.ncbi.nlm.nih.gov/42545315/"
    }
  ],
  de: [
    {
        "tag": "AUGENENTSPANNUNG · DEZEMBER 2026",
        "title": "Müde Augen am Ende des Tages?",
        "dek": "Im Durchschnitt verbringen wir täglich 7–9 Stunden vor Bildschirmen: Handy, Laptop, Fernseher. Kein Wunder, dass die Augen abends müde und angespannt sind und das Abschalten schwerer fällt. Man spricht von digitaler Augenbelastung, heute eine der häufigsten Beschwerden rund um die Augen.",
        "image": {
            "src": "/media/magazine/faradt-szem-kek.jpg",
            "alt": "Nahaufnahme eines blauen Auges im Lichtstreifen"
        },
        "body": [
            "Warum ermüden die Augen? Vor dem Bildschirm fokussieren die Augen fast ununterbrochen, und wir blinzeln deutlich seltener. Hinzu kommen oft zu helles oder zu schwaches Licht und eine gebeugte Haltung. Dann können trockene Augen, Kopfschmerzen und verschwommenes Sehen auftreten, und auch Nacken und Schultern verspannen sich leicht."
        ],
        "image2": {
            "src": "/media/magazine/kepernyo-feny-szemuveg.jpg",
            "alt": "Gesicht mit Brille im Bildschirmlicht mit Zahlenreihen"
        },
        "tipsTitle": "Ein paar einfache Gewohnheiten, die viel bewirken können:",
        "tips": [
            "Die 20-20-20-Regel: Schau alle 20 Minuten 20 Sekunden lang auf einen Punkt, der mehr als 6 Meter entfernt ist",
            "Blinzle bewusst, denn vor dem Bildschirm blinzeln wir viel seltener",
            "Passe die Helligkeit an die Umgebung an und achte darauf, dass kein direktes Licht auf den Bildschirm fällt",
            "Der Monitor sollte auf Augenhöhe und etwa 50–70 cm entfernt stehen, und sitz aufrecht",
            "Schalte abends den Nachtmodus ein und leg das Handy eine Stunde vor dem Schlafengehen weg",
            "Gönn deinen Augen ein paar Minuten Wärme und völlige Dunkelheit, eine der besten Arten zu entspannen",
            "Wenn die Beschwerden immer wiederkehren, lohnt sich eine augenärztliche Untersuchung"
        ],
        "outro": "Bei Beauty by Ildy stellen wir auch moderne Geräte vor, die mit Wärme, Massage und beruhigenden Programmen helfen können, Augen und Körper zu entspannen. 🩵",
        "cta": "ZUM AUGENENTSPANNUNGSGERÄT",
        "href": "#olylife/galaxy-g1-max"
    },
    {
        "tag": "MENOPAUSE 40+/50+ · 18. NOVEMBER 2026",
        "title": "Menopause ohne Hormone: Was empfiehlt die neue europäische Stellungnahme?",
        "dek": "Die European Society of Gynecology bewertet in ihrer am 18. November 2026 veröffentlichten Stellungnahme nicht hormonelle Behandlungen von Hitzewallungen, Schlaf- und Stimmungssymptomen sowie urogenitalen Beschwerden.",
        "body": [
            "Die Menopause kann Hitzewallungen, Schlaf, Stimmung und die urogenitale Gesundheit beeinflussen. Eine Hormontherapie ist für viele Frauen wirksam, kommt aber wegen Gegenanzeigen, individuellen Risiken oder persönlicher Präferenzen nicht immer infrage.",
            "Zu den am besten belegten nicht hormonellen Arzneimitteln gegen Hitzewallungen gehören Neurokininrezeptor-Antagonisten wie Fezolinetant und Elinzanetant. Auch bestimmte Antidepressiva und weitere verschreibungspflichtige Medikamente können helfen. Nebenwirkungen, Gegenanzeigen, Zulassung und Verfügbarkeit sind individuell zu prüfen.",
            "Kognitive Verhaltenstherapie und klinische Hypnose können die Belastung durch Beschwerden verringern und Schlaf sowie Lebensqualität verbessern. Das ist nicht gleichbedeutend mit einer nachgewiesenen gleich großen Abnahme der Hitzewallungen. Lebensstilmaßnahmen fördern die allgemeine Gesundheit, ersetzen aber nicht jede gezielte Behandlung.",
            "Für Phytoöstrogene, pflanzliche Präparate, Akupunktur und weitere ergänzende Methoden ist die Evidenz unterschiedlich stark oder begrenzt. Natürlich bedeutet nicht automatisch wirksam oder sicher.",
            "Bei urogenitalen Beschwerden können Gleitmittel, Feuchtigkeitspräparate, bestimmte Hyaluronsäureprodukte und Beckenbodentraining Symptome lindern. Die routinemäßige vaginale Lasertherapie wird durch die derzeitige Evidenz nicht gestützt.",
            "Es handelt sich um einen fachlichen Konsens auf Grundlage einer strukturierten Literaturauswertung, nicht um eine neue klinische Prüfung eines bestimmten Produkts oder Geräts. Entscheidungen sollten Beschwerden, Krankengeschichte, Risiken und lokale Zulassungen berücksichtigen. Dieser Beitrag ersetzt keine individuelle ärztliche Beratung."
        ],
        "source": "European Society of Gynecology · Gynecological Endocrinology · 2026.11.18",
        "url": "https://doi.org/10.1080/09513590.2026.2751783"
    },
    {
      tag:"MENOPAUSE 40+/50+ · SEPTEMBER 2026",
      title:"Hitzewallungen weltweit: Eine neue Metaanalyse zeigt, wie häufig vasomotorische Symptome wirklich sind",
      dek:"Eine am 16. September 2026 in Climacteric veröffentlichte systematische Übersichtsarbeit und Metaanalyse untersuchte die globale Häufigkeit menopausaler vasomotorischer Symptome.",
      body:[
        "Hitzewallungen und nächtliches Schwitzen gehören zu den bekanntesten Menopausesymptomen, ihre Häufigkeit kann jedoch je nach Region, Alter und Phase der Menopause variieren. Die neue Analyse bündelt Daten aus unterschiedlichen Populationen.",
        "Solche Metaanalysen sind wichtig, weil sie verhindern, dass Erfahrungen aus einer einzelnen Klinik oder einem Land verallgemeinert werden. Unterschiedliche Fragebögen, Definitionen und Studienpopulationen müssen bei der Interpretation dennoch berücksichtigt werden.",
        "Für Beauty by Ildy ist die praktische Botschaft klar: Menopausales Wohlbefinden ist kein Nischenthema. Die Symptome sind häufig, ihre Belastung aber sehr individuell; deshalb trennen wir Lifestyle-Unterstützung, nicht-hormonelle Optionen und medizinische Behandlung klar voneinander."
      ],
      source:"Climacteric / PubMed · 16.09.2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/42747278/"
    },
    {
      tag:"NEUE FORSCHUNG · SEPTEMBER 2026",
      title:"Nach dem Exosomen-Hype: Wird Qualitätskontrolle jetzt zum wichtigsten Thema?",
      dek:"Ein am 9. September 2026 veröffentlichter Review zeigt, dass die Terminologie rund um mikrobiom-abgeleitete Vesikel in Kosmetik schneller gewachsen ist als einheitliche Identitäts- und Qualitätsstandards.",
      body:[
        "2026 ist „Exosom“ längst nicht mehr nur ein Laborbegriff, sondern Teil des Kosmetikmarketings. Der neue Review warnt davor, extrazelluläre Vesikel unterschiedlicher Herkunft automatisch als eine einheitliche Kategorie zu behandeln.",
        "Die entscheidende Frage lautet deshalb nicht nur, ob „Exosome“ auf der Verpackung steht, sondern woher das Material stammt, wie es identifiziert wurde, wie die Herstellung standardisiert ist und welche Qualitätskontrollen angewendet wurden.",
        "Für Beauty by Ildy bedeutet das: Herkunft, Herstellungsqualität, Technologie und Evidenz hinter den Claims sind wichtiger als das Trendwort selbst."
      ],
      source:"PubMed / Genes & Genomics · 09.09.2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/42714753/"
    },
    {
      tag:"INTELLIGENT WELLNESS · 2026",
      title:"Prysm iO: Haut-Carotinoide in 15 Sekunden — was sagt der Scan wirklich aus?",
      dek:"Nu Skin brachte Prysm iO 2026 für Verbraucher auf den Markt. Ein nicht invasiver Fingerscan schätzt den Carotinoidwert der Haut in etwa 15 Sekunden.",
      body:[
        "Prysm iO liegt zwischen Beauty Tech und Wellness Tech. Laut Nu Skin misst das Gerät Carotinoidwerte der Haut und macht den Messwert digital über die Zeit verfolgbar.",
        "Es ist weder Bluttest noch Diagnosegerät. Sinnvoller ist es als Verlaufswert zu verstehen: Wie verändert sich der Messwert derselben Person im Zeitverlauf zusammen mit Ernährung, Lebensstil und Supplementierung?",
        "Das Spannende ist die Richtung der Branche: weg von einmaligen Produktempfehlungen, hin zu wiederholter Messung, Feedback und stärker personalisierten digitalen Wellness-Erlebnissen."
      ],
      source:"Nu Skin Enterprises · 02.04.2026",
      url:"https://ir.nuskin.com/news-releases/news-release-details/nu-skin-launches-prysm-iotm-revolutionary-ai-powered-platform"
    },
    {
      tag:"BEAUTY TECH RADAR · SEPTEMBER 2026",
      title:"LED und Mikrostrom werden Mainstream — Beauty Awards 2026 zeigen den Wandel",
      dek:"In Allures Best-of-Beauty-Hautpflegeauswahl 2026 spielen Home-Devices sichtbar mit, darunter LED- und Mikrostrom-Technologien.",
      body:[
        "Vor wenigen Jahren galten Home-Devices noch als Nischenprodukt. 2026 werden sie zunehmend als Teil normaler Hautpflege präsentiert; LED- und Mikrostrom-Geräte erscheinen in großen redaktionellen Auswahlen.",
        "Ein redaktioneller Award ist kein klinischer Wirksamkeitsnachweis. Er zeigt aber deutlich den Konsumententrend: Hautpflege entwickelt sich zu einem System aus Formulierung + Gerät + Routine.",
        "Beauty by Ildy trennt deshalb Trend von Evidenz: Was kann eine Technologie zu Hause realistisch leisten, welche Parameter sind wichtig und wo beginnt überzogenes Marketing?"
      ],
      source:"Allure Best of Beauty 2026 · Skin Care Winners",
      url:"https://www.allure.com/story/best-of-beauty-2026-skin-care-product-winners"
    }
,

    {
      tag:"LONGEVITY · 2026",
      title:"Die Haut als einer der sichtbarsten Biomarker des Alterns",
      dek:"Ein Review im EMBO Journal 2026 betrachtet Hautalterung nicht nur kosmetisch, sondern als gut beobachtbares Modell für Gewebealterung und Regeneration.",
      body:[
        "Der Review beschreibt Hautalterung als Zusammenspiel von Zellseneszenz, mitochondrialen Veränderungen, Mikrobiom, Hormonsignalen, Entzündung und Exposom.",
        "Das ist für Longevity wichtig: Statt nach einem einzigen Anti-Aging-Wirkstoff zu suchen, geht es darum, Barriere, Regeneration, Immunfunktion und Geweberesilienz möglichst lange zu erhalten.",
        "Beauty by Ildy trennt deshalb etablierte Hautpflege klar von experimentellen Ansätzen, die tiefer in die Biologie des Alterns eingreifen sollen."
      ],
      source:"EMBO Journal / PubMed · 07/2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/42168603/"
    },
    {
      tag:"LONGEVITY SCIENCE · AUGUST 2026",
      title:"NAD+: eines der größten Longevity-Themen — was zeigen Humanstudien wirklich?",
      dek:"Die NAD+-Biologie ist wissenschaftlich spannend, doch Reviews aus 2026 zeigen: Anti-Aging-Effekte beim Menschen sind deutlich weniger eindeutig als die Werbung vermuten lässt.",
      body:[
        "NAD+ spielt eine zentrale Rolle im Energiestoffwechsel sowie in Prozessen rund um DNA-Reparatur und zelluläre Stressantworten. Deshalb sind NR, NMN und andere NAD+-Strategien zu großen Longevity-Themen geworden.",
        "Ein systematischer Review von 2026 identifizierte 33 Humaninterventionsstudien, doch die Ergebnisse unterscheiden sich stark nach Substanz und Endpunkt. Biologische Plausibilität ist nicht gleich klinisch bewiesene Verjüngung.",
        "Die entscheidende Frage lautet inzwischen nicht mehr nur, ob NAD+-bezogene Marker steigen, sondern ob daraus relevante und anhaltende funktionelle Vorteile beim Menschen entstehen."
      ],
      source:"Ageing Research Reviews / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41655607/"
    },
    {
      tag:"SKIN LONGEVITY · 2026",
      title:"Schlaf, Bewegung, Stress und Ernährung: Skin Longevity ist mehr als Hautpflege",
      dek:"Ein Review aus 2026 verbindet alltägliche Lebensstilfaktoren mit Barrierefunktion, Kollagenbiologie, Entzündung und sichtbarer Hautalterung.",
      body:[
        "Hautalterung lässt sich nicht vollständig vom Lebensstil trennen. Der Review bewertet Ernährung, Bewegung, Schlaf, psychischen Stress, Rauchen und Alkohol anhand humaner und präklinischer Daten.",
        "Regelmäßige Bewegung, ausreichender Schlaf und günstigere Ernährungsmuster können die Hautfunktion über mehrere Mechanismen unterstützen; chronischer Stress und schlechter Schlaf können dagegen Barrierereparatur und Entzündungssignale ungünstig beeinflussen.",
        "Das bedeutet nicht, dass ein einzelner Lifestyle-Hack die Haut verjüngt. Longevity meint hier den langfristigen Erhalt von Funktion und die Reduktion vermeidbarer Belastungen."
      ],
      source:"American Journal of Lifestyle Medicine / PubMed · 15.05.2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/42145807/"
    },
    {
      tag:"BEAUTY EVIDENCE · 2026",
      title:"Kollagen-Drinks: Warum kommen neue Reviews zu unterschiedlichen Ergebnissen?",
      dek:"Die Evidenz aus 2025–2026 enthält sowohl positive Zusammenfassungen als auch deutlich skeptischere Analysen zu oralem Kollagen und Hautparametern.",
      body:[
        "Ein Umbrella Review 2026 fand günstige Zusammenhänge bei mehreren Hautparametern. Eine andere strengere Metaanalyse zeigte dagegen, dass Effekte in hochwertigeren oder nicht industrie-finanzierten Studien deutlich schwächer ausfielen.",
        "Unterschiede in Studienqualität, Produkten, Dosierungen und Endpunkten erklären einen Teil des Widerspruchs. Einfache Aussagen wie „Kollagen wirkt“ oder „wirkt nicht“ greifen daher zu kurz.",
        "Unser Maßstab bleibt produktspezifisch: Dosis, Studienqualität, Finanzierung, Vergleichsgruppe und realistische Effektgröße."
      ],
      source:"Aesthetic Surgery Journal Open Forum / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/41809116/"
    },
    {
      tag:"MENOPAUSE & SKIN · 2026",
      title:"Menopause und Hautalterung: Warum Östrogen wieder stärker erforscht wird",
      dek:"Mehrere Publikationen aus 2026 rücken die Rolle von Östrogen in der Hautphysiologie und die Frage topischer hormoneller Ansätze wieder stärker in den Fokus.",
      body:[
        "Östrogen beeinflusst Prozesse rund um Kollagen, Elastin, Pigmentierung und Wundheilung. Nach der Menopause können Veränderungen dieser Signalwege zu Trockenheit, dünnerer Haut und Elastizitätsverlust beitragen.",
        "Das macht Hormontherapie nicht zu einer allgemeinen Beauty-Empfehlung. Sicherheit, Indikation, Formulierung und individuelles Risiko machen dies zu einer medizinischen Entscheidung.",
        "Der wichtige Trend ist ein anderer: Menopausale Haut wird zunehmend als eigener biologischer Kontext untersucht und nicht nur als Altersgruppe."
      ],
      source:"Journal of the American Academy of Dermatology / PubMed · 2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/40854497/"
    },
    {
      tag:"BEAUTY TECH EVIDENCE · AUGUST 2026",
      title:"Home-Beauty-Geräte: Welche Technologien haben derzeit die stärkste Evidenz?",
      dek:"Ein GRADE-basierter Review vom August 2026 zeigt deutliche Unterschiede zwischen fraktionierten Heimlasern, LED, Radiofrequenz und anderen Verfahren.",
      body:[
        "Fraktionierte nicht-ablative Heimlaser erhielten Level-A-Evidenz für Gesichtsrejuvenation. LED und Radiofrequenz wurden mit Level B, also moderater Evidenz, bewertet.",
        "Das ist ein wichtiger Gegenpol zur Annahme, alle Home-Devices seien vergleichbar. Wellenlänge, Energie, Dosis, Bauform und gerätespezifische klinische Daten bleiben entscheidend.",
        "Beauty by Ildy trennt deshalb die Evidenz einer Technologieklasse von der Evidenz eines konkreten Geräts."
      ],
      source:"Dermatologic Surgery / PubMed · 04.08.2026",
      url:"https://pubmed.ncbi.nlm.nih.gov/42545315/"
    }
  ]
};

// Pinned feature: always first on the Magazine page, whatever the filter.
// New articles go into ARTICLES and appear below it.
const FEATURED = {
  hu: {
    tag: "OLYLIFE · KIEMELT TÉMA",
    title: "PEMF és terahertz: az otthoni wellness új generációja az OlyLife készülékeiben",
    dek: "A pulzáló elektromágneses mező (PEMF) az egyik legizgalmasabb technológia, amely ma az otthoni wellnessben megjelenik. Az OlyLife erre építve olyan készülékcsaládot hozott létre, amely több modern technológiát egyesít egyetlen kényelmes, otthon is használható rendszerben.",
    body: [
      "Mi az a PEMF? A PEMF (Pulsed Electromagnetic Field – magyarul: pulzáló elektromágneses mező) finom, pulzáló elektromágneses mezővel dolgozik. A technológia évtizedek óta foglalkoztatja a kutatókat és a professzionális wellness szakembereit. Az igazi újdonság az, hogy ma már kompakt, egyszerűen kezelhető és elegáns otthoni készülékekben is elérhető.",
      "Az OlyLife megközelítése: a THZ Tera-P90 és a THZ Tera-P90+ a PEMF-et terahertz-technológiával kombinálja. A lábpaneles kialakításnak köszönhetően a használat rendkívül egyszerű: kényelmesen ülve, a napi pihenés részeként illeszthető be a rutinba. A P90+ 20 fokozatú erősségállítással mindenki a saját komfortérzetéhez igazíthatja az élményt.",
      "Több technológia egy rendszerben: a Tera-P90+ két kiegészítője tovább bővíti a lehetőségeket. A Frost Age Beauty Device rádiófrekvenciás (RF) és elektromos izomstimulációs (EMS) funkciókat ötvöz a bőrápolási rituálékhoz. A Revitaluxe masszírozó pulzáló, statikus és forgó mágneses mezővel, EMS/TENS funkciókkal és vörös fénnyel dolgozik, a masszázs mellett a fejbőr ápolását is szolgálva.",
      "Miért izgalmas mindez? Mert a csúcstechnológia ma már nemcsak a szakmai szalonok kiváltsága. Az OlyLife készülékei a modern technológiát elegáns, egyszerűen használható formában hozzák el otthonra, hogy a pihenés, a feltöltődés és a tudatos szépségápolás a mindennapok természetes része lehessen."
    ],
    cta: "AZ OLYLIFE KÉSZÜLÉKEI",
    href: "#olylife"
  },
  en: {
    tag: "OLYLIFE · FEATURE",
    title: "PEMF and terahertz: the new generation of home wellness in OlyLife devices",
    dek: "Pulsed electromagnetic field (PEMF) technology is one of the most exciting innovations reaching home wellness today. Building on it, OlyLife has created a device family that brings several modern technologies together in one comfortable system for use at home.",
    body: [
      "What is PEMF? PEMF (Pulsed Electromagnetic Field) works with a gentle, pulsing electromagnetic field. Researchers and professional wellness specialists have been interested in the technology for decades. What is truly new is that it is now available in compact, easy-to-use and elegant home devices.",
      "The OlyLife approach: the THZ Tera-P90 and THZ Tera-P90+ combine PEMF with terahertz technology. Thanks to the foot-panel design, use is remarkably simple: comfortably seated, as part of a daily moment of rest. With 20 intensity levels, the P90+ lets everyone tailor the experience to their own comfort.",
      "Several technologies in one system: two accessories extend the Tera-P90+ even further. The Frost Age Beauty Device combines radio frequency (RF) and electrical muscle stimulation (EMS) for skincare rituals. The Revitaluxe massager works with pulsed, static and rotating magnetic fields, EMS/TENS functions and red light, for massage and scalp care.",
      "Why is this exciting? Because advanced technology is no longer reserved for professional salons. OlyLife devices bring it home in an elegant, easy-to-use form, so that rest, recharging and mindful beauty care can become a natural part of everyday life."
    ],
    cta: "OLYLIFE DEVICES",
    href: "#olylife"
  },
  de: {
    tag: "OLYLIFE · IM FOKUS",
    title: "PEMF und Terahertz: die neue Generation des Home-Wellness in OlyLife-Geräten",
    dek: "Die pulsierende elektromagnetische Feldtechnologie (PEMF) gehört zu den spannendsten Innovationen im Home-Wellness. Darauf aufbauend hat OlyLife eine Gerätefamilie entwickelt, die mehrere moderne Technologien in einem komfortablen System für zu Hause vereint.",
    body: [
      "Was ist PEMF? PEMF (Pulsed Electromagnetic Field) arbeitet mit einem sanften, pulsierenden elektromagnetischen Feld. Forschende und professionelle Wellness-Fachleute beschäftigen sich seit Jahrzehnten mit dieser Technologie. Neu ist, dass sie heute in kompakten, einfach bedienbaren und eleganten Geräten für zu Hause verfügbar ist.",
      "Der OlyLife-Ansatz: THZ Tera-P90 und THZ Tera-P90+ kombinieren PEMF mit Terahertz-Technologie. Dank der Fußplatte ist die Anwendung denkbar einfach: bequem im Sitzen, als Teil einer täglichen Ruhepause. Mit 20 Intensitätsstufen lässt sich das Erlebnis beim P90+ ganz an das eigene Wohlgefühl anpassen.",
      "Mehrere Technologien in einem System: Zwei Zusatzgeräte erweitern den Tera-P90+. Das Frost Age Beauty Device verbindet Radiofrequenz (RF) und elektrische Muskelstimulation (EMS) für Pflegerituale. Der Revitaluxe-Massager arbeitet mit pulsierenden, statischen und rotierenden Magnetfeldern, EMS/TENS-Funktionen und Rotlicht, für Massage und Kopfhautpflege.",
      "Warum ist das spannend? Weil Spitzentechnologie nicht mehr nur professionellen Salons vorbehalten ist. OlyLife-Geräte bringen sie in eleganter, einfach bedienbarer Form nach Hause, damit Entspannung, neue Energie und bewusste Schönheitspflege selbstverständlich zum Alltag gehören."
    ],
    cta: "OLYLIFE-GERÄTE",
    href: "#olylife"
  }
};

const COPY={
 hu:{back:"Vissza a főoldalra",eyebrow:"BEAUTY BY ILDY · MAGAZIN",title:"Friss beauty radar",lead:"Új technológiák, friss kutatások és valóban érdekes piaci mozgások.",source:"FORRÁS",all:"MIND",cats:["LONGEVITY","BEAUTY TECH","MENOPAUZA 40+/50+","NEW SCIENCE","TREND RADAR"]},
 en:{back:"Back to home",eyebrow:"BEAUTY BY ILDY · MAGAZINE",title:"Fresh beauty radar",lead:"New technology, fresh research and market shifts worth watching.",source:"SOURCE",all:"ALL",cats:["LONGEVITY","BEAUTY TECH","MENOPAUSE 40+/50+","NEW SCIENCE","TREND RADAR"]},
 de:{back:"Zurück zur Startseite",eyebrow:"BEAUTY BY ILDY · MAGAZIN",title:"Fresh Beauty Radar",lead:"Neue Technologien, aktuelle Forschung und relevante Marktbewegungen.",source:"QUELLE",all:"ALLE",cats:["LONGEVITY","BEAUTY TECH","MENOPAUSE 40+/50+","NEW SCIENCE","TREND RADAR"]}
};

const MAG_CATS=["LONGEVITY","BEAUTY TECH","MENOPAUSE 40+/50+","NEW SCIENCE","TREND RADAR"];

const CATEGORY_BY_INDEX=[
  "BEAUTY TECH",      // tired eyes / screen time (2026-12)
  "MENOPAUSE 40+/50+", // 2026 ESG consensus
  "MENOPAUSE 40+/50+", // global vasomotor symptoms meta-analysis
  "NEW SCIENCE",      // exosome
  "TREND RADAR",      // Prysm iO
  "BEAUTY TECH",      // awards / devices
  "LONGEVITY",        // skin biomarker
  "LONGEVITY",        // NAD+
  "LONGEVITY",        // lifestyle / skin
  "TREND RADAR",      // collagen evidence debate
  "MENOPAUSE 40+/50+",// estrogen / menopause
  "BEAUTY TECH"       // home device evidence
];

export function MagazinePage({lang="hu"}){
  const t=COPY[lang]||COPY.hu;
  const articles=ARTICLES[lang]||ARTICLES.hu;
  const [active,setActive]=useState("ALL");
  const filtered=articles
    .map((a,i)=>({...a,_cat:CATEGORY_BY_INDEX[i]||"TREND RADAR"}))
    .filter(a=>active==="ALL"||a._cat===active);
  const bodyRef=useRef(null);
  // A chosen topic shows only its articles (the pinned feature stays under ALL) and scrolls to the first one.
  const choose=cat=>{
    setActive(cat);
    requestAnimationFrame(()=>{const el=bodyRef.current;if(!el)return;const header=document.querySelector("header");const off=(header?header.getBoundingClientRect().height:0)+12;window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-off,behavior:"smooth"});});
  };
  return <main className="magPage">
    <TopicHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} backLabel={t.back} videoSrc={subpageMedia.magazine.video} videoPoster={subpageMedia.magazine.poster}/>
    <nav className="magFilters" aria-label="Magazine categories" ref={bodyRef}>
      <button className={active==="ALL"?"active":""} aria-pressed={active==="ALL"} onClick={()=>choose("ALL")}>{t.all}</button>
      {t.cats.map((label,i)=>{
        const cat=MAG_CATS[i];
        return <button key={cat} className={active===cat?"active":""} aria-pressed={active===cat} onClick={()=>choose(cat)}>{label}</button>
      })}
    </nav>
    <section className="magBody">
      {active==="ALL"&&(()=>{const f=FEATURED[lang]||FEATURED.hu;return <article className="magArticle isFeatured" id="mag-featured">
        <div className="magArticleHead"><span>{f.tag}</span></div>
        <h2>{f.title}</h2>
        <p className="magDek">{f.dek}</p>
        <div className="magArticleText">{f.body.map((p,idx)=><p key={idx}>{p}</p>)}</div>
        <a className="magSource" href={f.href}>{f.cta} →</a>
      </article>;})()}
      {filtered.map((a,i)=><article className="magArticle" key={a.title} id={`mag-${i+1}`}>
        <div className="magArticleHead"><span>{(()=>{const label=t.cats[MAG_CATS.indexOf(a._cat)]||a._cat;return a.tag.startsWith(label)?a.tag:`${label} · ${a.tag}`;})()}</span><span>{String(i+1).padStart(2,"0")}</span></div>
        <h2>{a.title}</h2>
        <p className="magDek">{a.dek}</p>
        {a.image&&<figure className="magFigure"><img src={a.image.src} alt={a.image.alt} loading="lazy" decoding="async"/></figure>}
        <div className="magArticleText">{a.body.map((p,idx)=><p key={idx}>{p}</p>)}</div>
        {a.image2&&<figure className="magFigure"><img src={a.image2.src} alt={a.image2.alt} loading="lazy" decoding="async"/></figure>}
        {a.tips&&<div className="magArticleText magTips">{a.tipsTitle&&<p className="magTipsTitle">{a.tipsTitle}</p>}<ul>{a.tips.map((tip,idx)=><li key={idx}><span aria-hidden="true">💠</span>{tip}</li>)}</ul></div>}
        {a.outro&&<div className="magArticleText"><p className="magOutro">{a.outro}</p></div>}
        {a.href?<a className="magSource" href={a.href}>{a.cta} →</a>
          :<a className="magSource" href={a.url} target="_blank" rel="noopener noreferrer">{t.source}: {a.source}<ExternalLink size={13}/></a>}
      </article>)}
    </section>
  </main>;
}
