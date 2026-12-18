import React,{useEffect,useState} from "react";
import "./olylife.css";
import { olyDetails } from "./olylifeDetails.js";
import { TopicHero } from "./topicHero.jsx";
import { OlyProductPage, olyProductPages } from "./olylifeProducts.jsx";
import { OlyAquaReel } from "./olylifeAqua.jsx";

const olyDetailsTranslated = {
  "OlyLife THZ Tera-P90+": {
    "en": {
      "intro": "The THZ Tera-P90+ is a premium three-part home wellness system that brings wellness, massage and beauty-care applications together in one set.",
      "technology": "The main unit works with pulsed electromagnetic fields (PEMF) and terahertz technology. The Frost Age attachment combines radiofrequency (RF) and electrical muscle stimulation (EMS) for face and body care. The Revitaluxe massager combines pulsed, static and rotating magnetic fields, EMS/TENS and red light.",
      "features": "20 intensity levels, an enlarged foot panel that comfortably fits shoe sizes up to EU 47, an infrared remote control, fuse protection and two additional handheld units.",
      "claims": "A complete home wellness experience in one system: deep relaxation, a pleasant recharge and everyday well-being, complemented by face, body and scalp-care routines."
    },
    "de": {
      "intro": "Das THZ Tera-P90+ ist ein hochwertiges, dreiteiliges Wellness-System für zu Hause, das Wellness-, Massage- und Schönheitspflege-Anwendungen in einem Set vereint.",
      "technology": "Das Hauptgerät arbeitet mit gepulsten elektromagnetischen Feldern (PEMF) und Terahertz-Technologie. Der Frost-Age-Aufsatz verbindet Radiofrequenz (RF) und elektrische Muskelstimulation (EMS) für die Gesichts- und Körperpflege. Das Revitaluxe-Massagegerät kombiniert gepulste, statische und rotierende Magnetfelder, EMS/TENS und Rotlicht.",
      "features": "20 Intensitätsstufen, ein vergrößertes Fußpanel, das bequem bis Schuhgröße EU 47 passt, eine Infrarot-Fernbedienung, Sicherungsschutz und zwei zusätzliche Handgeräte.",
      "claims": "Ein komplettes Wellness-Erlebnis für zu Hause in einem System: tiefe Entspannung, angenehmes Auftanken und tägliches Wohlbefinden, ergänzt durch Gesichts-, Körper- und Kopfhautpflege."
    }
  },
  "OlyLife Tera-P90": {
    "en": {
      "intro": "The Tera-P90 is the brand's popular foot-panel wellness device, combining PEMF and terahertz technology for comfortable use at home.",
      "technology": "It works with two forms of energy: pulsed electromagnetic fields (PEMF) and terahertz energy in the 3–3,000 µm wavelength range.",
      "features": "Two selectable energy modes, an energy-transfer foot panel and simple operation that fits easily into a daily routine.",
      "claims": "Pleasant, calming rest at the end of the day, freshness and a recharge – for everyday well-being."
    },
    "de": {
      "intro": "Das Tera-P90 ist das beliebte Wellnessgerät der Marke mit Fußpanel, das PEMF- und Terahertz-Technologie für die bequeme Anwendung zu Hause vereint.",
      "technology": "Es arbeitet mit zwei Energieformen: gepulsten elektromagnetischen Feldern (PEMF) und Terahertz-Energie im Wellenlängenbereich von 3–3.000 µm.",
      "features": "Zwei wählbare Energiemodi, ein Fußpanel zur Energieübertragung und eine einfache Bedienung, die sich leicht in den Alltag einfügt.",
      "claims": "Angenehme, beruhigende Erholung am Abend, Frische und neue Energie – für das tägliche Wohlbefinden."
    }
  },
  "OlyLife Shaken Massager": {
    "en": {
      "intro": "The Shaken Massager is a foldable smart body massager that is worn around the waist and can be used while seated, combining seven technologies in a single device.",
      "technology": "Ultrasound, red light, vibration, radiofrequency (RF), massage, heat and PEMF work together in it. You can choose from four modes: Sculpt, Massage, Thermal and AI Personalized.",
      "features": "A dual-display control panel, space-saving foldable design and skin-friendly material. In the future it can be paired with the Oly Watch smartwatch for personalised settings and data sync; the watch will be added to the range later.",
      "claims": "A comfortable, pleasant massage and warming experience around the waist and core, relaxation while working or resting – for everyday well-being."
    },
    "de": {
      "intro": "Der Shaken Massager ist ein faltbares, smartes Körpermassagegerät, das um die Taille getragen und im Sitzen verwendet werden kann und sieben Technologien in einem Gerät vereint.",
      "technology": "Ultraschall, Rotlicht, Vibration, Radiofrequenz (RF), Massage, Wärme und PEMF arbeiten darin zusammen. Du kannst zwischen vier Modi wählen: Sculpt, Massage, Thermal und AI Personalized.",
      "features": "Ein Bedienfeld mit zwei Displays, ein platzsparendes, faltbares Design und hautfreundliches Material. Künftig lässt es sich mit der Oly Watch Smartwatch für personalisierte Einstellungen und Datensynchronisation koppeln; die Uhr kommt später ins Sortiment.",
      "claims": "Ein bequemes, angenehmes Massage- und Wärmeerlebnis rund um Taille und Rumpf, Entspannung beim Arbeiten oder Ausruhen – für das tägliche Wohlbefinden."
    }
  },
  "OlyLife Vitality Wand": {
    "en": {
      "intro": "The Vitality Wand is a versatile handheld wellness device that combines several energy and massage functions in one elegant wand.",
      "technology": "Terahertz waves, low-frequency PEMF, pleasant heat and air massage with controlled airflow work together in it. The airflow provides even, gentle pressure.",
      "features": "Simple one-button operation, selectable temperature and a smart stand for comfortable hands-free use.",
      "claims": "Targeted, pleasant pampering for any part of the body: relaxation, warmth and a recharge – for everyday well-being."
    },
    "de": {
      "intro": "Der Vitality Wand ist ein vielseitiges Wellness-Handgerät, das mehrere Energie- und Massagefunktionen in einem eleganten Stab vereint.",
      "technology": "Terahertz-Wellen, niederfrequentes PEMF, angenehme Wärme und Luftmassage mit gesteuertem Luftstrom arbeiten darin zusammen. Der Luftstrom sorgt für gleichmäßigen, sanften Druck.",
      "features": "Einfache Ein-Knopf-Bedienung, wählbare Temperatur und ein smarter Ständer für die bequeme Anwendung ohne Hände.",
      "claims": "Gezielte, angenehme Verwöhnung für jeden Körperbereich: Entspannung, Wärme und neue Energie – für das tägliche Wohlbefinden."
    }
  }
};

const products = [
  {name:"OlyLife THZ Tera-P90+",page:"tera-p90-plus",price:"1 650 USD",image:"https://www.olylifeint.com/Res/img/product/OLY-HCA002A.png",category:"wellness",tech:"PEMF · terahertz · RF · EMS · TENS",desc:{hu:"Komplex készülékrendszer főegységgel, Frost Age szépségápolási fejjel és Revitaluxe masszírozóval.",en:"Multi-device system with a main unit, Frost Age beauty attachment and Revitaluxe massager.",de:"Gerätesystem mit Haupteinheit, Frost-Age-Beauty-Aufsatz und Revitaluxe-Massagegerät."}},
  {name:"OlyLife Tera-P90",page:"tera-p90",price:"1 100 USD",image:"https://www.olylifeint.com/Main/assets/product/OLY-HCA002.png",category:"wellness",tech:"PEMF · terahertz",desc:{hu:"Elektromágneses és terahertz-technológiát alkalmazó wellnesskészülék.",en:"Wellness device using electromagnetic and terahertz technologies.",de:"Wellnessgerät mit elektromagnetischer und Terahertz-Technologie."}},
  {name:"OlyLife Shaken Massager",page:"shaken-massager",price:"1 100 USD",infographic:{hu:"/media/olylife/olylife-shaken-massager-info-hu.jpg"},image:"/media/olylife/olylife-shaken-massager.jpg",category:"beauty",tech:"7 az 1-ben: ultrahang · RF · PEMF · vörös fény · vibráció · hő · masszázs",desc:{hu:"Ülő helyzetben használható, intelligens testmasszírozó, amely 7 az 1-ben technológiát egyesít – többek között ultrahangot, rádiófrekvenciát (RF) és PEMF-et. A jövőben az Oly Watch okosórával párosítva személyre szabott, mesterséges intelligenciával támogatott használatra is alkalmas lesz; az óra később érkezik a kínálatba.",en:"An intelligent body massager used while seated, combining 7-in-1 technology – including ultrasound, radiofrequency (RF) and PEMF. In the future it can be paired with the Oly Watch smartwatch for a personalised, AI-supported experience; the watch will be added to the range later.",de:"Ein intelligentes Körpermassagegerät für die Anwendung im Sitzen, das 7-in-1-Technologie vereint – darunter Ultraschall, Radiofrequenz (RF) und PEMF. Künftig lässt es sich mit der Oly Watch Smartwatch für eine personalisierte, KI-gestützte Anwendung koppeln; die Uhr kommt später ins Sortiment."}},
  {name:"OlyLife Vitality Wand",page:"vitality-wand",price:"660 USD",infographic:{hu:"/media/olylife/olylife-vitality-wand-info-hu.jpg"},image:"https://www.olylifeint.com/Res/img/product/OLY-TPC003.png",category:"wellness",tech:"Kézi wellnesskészülék",desc:{hu:"Kézi készülék a márka wellness-kínálatából.",en:"Handheld wellness device from the brand range.",de:"Handgerät aus dem Wellness-Sortiment der Marke."}},
  {name:"OlyLife Galaxy G1-MAX",image:"/media/olylife/olylife-galaxy-g1-max.jpg",page:"galaxy-g1-max",price:"500 USD",category:"beauty",tech:"Szemkörnyéki készülék",upcoming:{hu:"Hamarosan · Érkezés: 2027 január",en:"Coming soon · Arriving January 2027",de:"Demnächst · Ab Januar 2027"},video:{src:"/media/olylife/olylife-new-glasses.mp4",poster:"/media/olylife/olylife-new-glasses-poster.jpg"},desc:{hu:"Az OlyLife új generációs szemkörnyékápoló és relaxációs készüléke, a Galaxy G-One utódja. Várhatóan 2027. január 1-jétől rendelhető.",en:"OlyLife's new-generation eye-care and relaxation device, the successor of the Galaxy G-One. Expected to be available to order from 1 January 2027.",de:"Das Augenpflege- und Entspannungsgerät der neuen Generation von OlyLife, Nachfolger der Galaxy G-One. Voraussichtlich ab 1. Januar 2027 bestellbar."}},
  {name:"OlyLife SW-LITE",page:"sw-lite",price:"600 USD",image:"/media/olylife/olylife-sw-lite.jpg",category:"wellness",tech:"Hidrogénes víz · vízszűrés",upcoming:{hu:"Hamarosan · Érkezés: 2027 március",en:"Coming soon · Arriving March 2027",de:"Demnächst · Ab März 2027"},infographic:{hu:"/media/olylife/olylife-sw-lite-info-hu.jpg"},desc:{hu:"Az SW-LITE a H Bar következő generációja: nagyobb, továbbfejlesztett kialakítással még több hidrogénes vizet ad a mindennapi folyadékbevitelhez. Úgy tervezték, hogy a tiszta, hidrogénben gazdag víz a napi rutin egyszerű része legyen – otthon vagy az irodában.",en:"SW-LITE is the next generation of the H Bar: with a larger, upgraded design it provides even more hydrogen water for everyday hydration. It is designed to make clean, hydrogen-rich water a simple part of your daily routine – at home or in the office.",de:"SW-LITE ist die nächste Generation des H Bar: Mit größerem, verbessertem Design liefert es noch mehr Wasserstoffwasser für die tägliche Flüssigkeitszufuhr. Es wurde entwickelt, damit sauberes, wasserstoffreiches Wasser ein einfacher Teil deiner täglichen Routine wird – zu Hause oder im Büro."}},
  {name:"OlyLife SW-MAX",page:"sw-max",price:"2000 USD",image:"/media/olylife/olylife-sw-max.jpg",category:"wellness",tech:"Intelligens vízrendszer · tisztítás · ásványianyag-dúsítás · hidrogénes víz · melegítés",upcoming:{hu:"Hamarosan · Érkezés: 2027 március",en:"Coming soon · Arriving March 2027",de:"Demnächst · Ab März 2027"},video:{src:"/media/olylife/olylife-spring-water.mp4",poster:"/media/olylife/olylife-spring-water-poster.jpg",ratio:"576/896",caption:{hu:"Bemutatóvideó.",en:"Presentation video.",de:"Präsentationsvideo."}},desc:{hu:"Az SW-MAX az OlyLife intelligens, személyre szabható vízrendszere: egy készülékben ötvözi a víztisztítást, az ásványianyag-dúsítást, a hidrogénben gazdag vizet, az azonnali melegítést és az intelligens adagolást. Várhatóan 2027. március 1-jétől rendelhető.",en:"SW-MAX is OlyLife's intelligent, personalised water system: it combines purification, mineralisation, hydrogen-rich water, instant heating and intelligent dispensing in one device. Expected to be available to order from 1 March 2027.",de:"SW-MAX ist das intelligente, personalisierte Wassersystem von OlyLife: Es vereint Reinigung, Mineralisierung, wasserstoffreiches Wasser, sofortiges Erhitzen und intelligente Ausgabe in einem Gerät. Voraussichtlich ab 1. März 2027 bestellbar."}},
];
const labels={
  hu:{eyebrow:"BEAUTY BY ILDY · KÉSZÜLÉKEK",lead:"Innovatív beauty és wellness technológiák az OlyLife kínálatából.",notice:"Fedezd fel az OlyLife különleges wellness- és szépségápolási készülékeit, technológiáit és felhasználási lehetőségeit.",categories:{beauty:"Szépségápolás",wellness:"Wellness",home:"Otthoni környezet"}},
  en:{eyebrow:"BEAUTY BY ILDY · DEVICES",lead:"Discover OlyLife's beauty and wellness technologies.",notice:"Explore OlyLife wellness and beauty devices, their technologies and everyday applications.",categories:{beauty:"Beauty",wellness:"Wellness",home:"Home environment"}},
  de:{eyebrow:"BEAUTY BY ILDY · GERÄTE",lead:"Entdecke Beauty- und Wellness-Technologien von OlyLife.",notice:"Entdecke OlyLife Wellness- und Beauty-Geräte, ihre Technologien und Anwendungsmöglichkeiten.",categories:{beauty:"Beauty",wellness:"Wellness",home:"Wohnumfeld"}}
};
const olyWhy={
 hu:{title:"Miért az OlyLife?",items:[
  ["01 · RENDSZER","Nem egy készülék – egy egész rendszer","Az OlyLife a technológiákat nem különálló termékekként, hanem egy összehangolt wellnessrendszer részeiként kezeli. A THZ Tera-P90+ a kiegészítőivel együtt öt technológiát egyesít: PEMF, terahertz, vörös fény, EMS és RF."],
  ["02 · TANÚSÍTÁS","Tesztelt, tanúsított készülékek","Az OlyLife készülékei szigorú minőségi teszteken mennek át, és nemzetközi szabványok szerinti tanúsítással rendelkeznek."],
  ["03 · NEMZETKÖZI HÁTTÉR","Nemzetközi vállalat, hivatalos képviseletekkel","2022 óta működő nemzetközi wellness-technológiai vállalat, öt országban hivatalos képviseletekkel. Termékei több mint 80 országban elérhetők."],
  ["04 · TECHNOLÓGIÁK","PEMF. Terahertz. Vörös fény. EMS. RF.","Több technológia, többféle felhasználásra: az otthoni relaxációtól és a testi jólléttől a szépségápolásig."]]},
 en:{title:"Why OlyLife?",items:[
  ["01 · SYSTEM","Not just a device – a complete system","OlyLife treats its technologies not as separate products but as parts of a coordinated wellness system. Together with its accessories, the THZ Tera-P90+ combines five technologies: PEMF, terahertz, red light, EMS and RF."],
  ["02 · CERTIFICATION","Tested, certified devices","OlyLife devices go through stringent quality testing and are certified to international standards."],
  ["03 · INTERNATIONAL BACKGROUND","An international company with official offices","An international wellness technology company operating since 2022, with official offices in five countries. Its products are available in more than 80 countries."],
  ["04 · TECHNOLOGIES","PEMF. Terahertz. Red light. EMS. RF.","Several technologies for different uses: from relaxation at home and physical well-being to beauty care."]]},
 de:{title:"Warum OlyLife?",items:[
  ["01 · SYSTEM","Nicht nur ein Gerät – ein ganzes System","OlyLife behandelt seine Technologien nicht als Einzelprodukte, sondern als Teile eines abgestimmten Wellness-Systems. Mit seinem Zubehör vereint das THZ Tera-P90+ fünf Technologien: PEMF, Terahertz, Rotlicht, EMS und RF."],
  ["02 · ZERTIFIZIERUNG","Geprüfte, zertifizierte Geräte","OlyLife-Geräte durchlaufen strenge Qualitätstests und sind nach internationalen Normen zertifiziert."],
  ["03 · INTERNATIONALER HINTERGRUND","Ein internationales Unternehmen mit offiziellen Niederlassungen","Ein seit 2022 tätiges internationales Wellness-Technologieunternehmen mit offiziellen Niederlassungen in fünf Ländern. Die Produkte sind in mehr als 80 Ländern erhältlich."],
  ["04 · TECHNOLOGIEN","PEMF. Terahertz. Rotlicht. EMS. RF.","Mehrere Technologien für verschiedene Anwendungen: von Entspannung zu Hause und körperlichem Wohlbefinden bis zur Schönheitspflege."]]}
};
const olyTech={
 hu:{title:"Technológiák az OlyLife készülékekben",found:"Megtalálható:",items:[
  ["PEMF","Pulzáló elektromágneses mező","Finom, ritmikusan ismétlődő mágneses impulzusok – kíméletes, csendes és kényelmes.","Tera-P90+, Tera-P90, Vitality Wand, Shaken Massager"],
  ["TERAHERTZ","Terahertz-technológia","Kíméletes, láthatatlan energia a 3–3000 µm-es hullámhossz-tartományban – a modern wellnesstechnológia egyik legújabb iránya.","Tera-P90+, Tera-P90, Vitality Wand"],
  ["VÖRÖS FÉNY","Vörösfény-technológia","Látható vörös fényt használ, amelyet a szépségápolásban és a wellnessben is széles körben alkalmaznak.","Tera-P90+ (Revitaluxe), Shaken Massager"],
  ["EMS","Elektromos izomstimuláció","Enyhe elektromos impulzusok, amelyek megmozgatják az izmokat – frissítő, élénkítő érzés.","Tera-P90+ (Frost Age, Revitaluxe)"],
  ["RF","Rádiófrekvencia","Kellemes, mélyre ható melegítő energia, amely az arc- és testápolási rutin népszerű része.","Tera-P90+ (Frost Age), Shaken Massager"]]},
 en:{title:"Technologies in OlyLife devices",found:"Found in:",items:[
  ["PEMF","Pulsed electromagnetic field","Gentle, rhythmically repeating magnetic pulses – soft, quiet and comfortable.","Tera-P90+, Tera-P90, Vitality Wand, Shaken Massager"],
  ["TERAHERTZ","Terahertz technology","Gentle, invisible energy in the 3–3000 µm wavelength range – one of the newest directions in modern wellness technology.","Tera-P90+, Tera-P90, Vitality Wand"],
  ["RED LIGHT","Red light technology","Uses visible red light, widely applied in beauty care and wellness.","Tera-P90+ (Revitaluxe), Shaken Massager"],
  ["EMS","Electrical muscle stimulation","Gentle electrical pulses that activate the muscles – a refreshing, invigorating feeling.","Tera-P90+ (Frost Age, Revitaluxe)"],
  ["RF","Radiofrequency","Pleasant, deep warming energy – a popular part of face and body care routines.","Tera-P90+ (Frost Age), Shaken Massager"]]},
 de:{title:"Technologien in OlyLife-Geräten",found:"Enthalten in:",items:[
  ["PEMF","Pulsierendes elektromagnetisches Feld","Sanfte, rhythmisch wiederkehrende magnetische Impulse – schonend, leise und angenehm.","Tera-P90+, Tera-P90, Vitality Wand, Shaken Massager"],
  ["TERAHERTZ","Terahertz-Technologie","Sanfte, unsichtbare Energie im Wellenlängenbereich von 3–3000 µm – eine der neuesten Richtungen moderner Wellness-Technologie.","Tera-P90+, Tera-P90, Vitality Wand"],
  ["ROTLICHT","Rotlicht-Technologie","Nutzt sichtbares rotes Licht, das in Schönheitspflege und Wellness weit verbreitet ist.","Tera-P90+ (Revitaluxe), Shaken Massager"],
  ["EMS","Elektrische Muskelstimulation","Sanfte elektrische Impulse, die die Muskeln aktivieren – ein erfrischendes, belebendes Gefühl.","Tera-P90+ (Frost Age, Revitaluxe)"],
  ["RF","Radiofrequenz","Angenehme, tief wärmende Energie – ein beliebter Teil der Gesichts- und Körperpflege.","Tera-P90+ (Frost Age), Shaken Massager"]]}
};
const brandStory = {
 hu:{
  title:"Amikor a technológia találkozik a jólléttel",
  tagline:"Innovatív technológiák. Új lehetőségek. Tudatos életminőség.",
  sections:[
   ["Az OlyLife története és filozófiája","Az OlyLife 2022-ben azzal a vízióval jött létre, hogy a modern technológia lehetőségeit közelebb hozza a mindennapi jólléthez és az életminőség tudatos támogatásához. A márka filozófiájának középpontjában az a gondolat áll, hogy az egészség és a jóllét nem csupán egy-egy életmódbeli döntés eredménye, hanem a fizikai, mentális és társas egyensúly összetett rendszere.","Az OlyLife olyan technológiai megoldások fejlesztésére és elérhetővé tételére törekszik, amelyek a modern életvitel részévé válhatnak – az otthoni relaxációtól és szépségápolástól kezdve a személyes komforton át a lakókörnyezet minőségéig."],
   ["A technológia új dimenziói","Az OlyLife készülékcsalád különböző technológiai megközelítéseket egyesít. A kínálatban többek között impulzusos elektromágneses mezőt (PEMF), terahertz-technológiát, vörös fényt, rádiófrekvenciát (RF), elektromos izomstimulációt (EMS), valamint intelligens masszázs- és hőtechnológiákat alkalmazó készülékek találhatók.","A márka koncepciója túlmutat az egyes eszközökön: olyan integrált wellness- és szépségápolási élményt kíván kialakítani, amelyben a technológia a mindennapi rutinok kiegészítőjévé válik."],
   ["Egy készülékcsalád, többféle élethelyzetre","A THZ Tera-P90 és a THZ Tera-P90+ az OlyLife wellnesskínálatának meghatározó készülékei. A P90+ rendszer a Frost Age Beauty Device és a Revitaluxe Massager kiegészítőkkel a kozmetikai és masszázsfunkciókat is egyesíti."],
   ["Innováció és folyamatos fejlődés","Az OlyLife hosszabb távú elképzeléseiben a hálózatba kapcsolt eszközök, az adatvezérelt megoldások és a mesterséges intelligencia is szerepet kapnak.","A márka célja egy olyan technológiai ökoszisztéma kialakítása, amelyben a különböző készülékek és digitális megoldások egymást kiegészítve járulhatnak hozzá a személyre szabott felhasználói élményhez."],
   ["OlyLife a Beauty by Ildy világában","A Beauty by Ildy olyan szépségápolási és wellnessmegoldásokat mutat be, amelyek új technológiai megközelítéseket kínálnak a hagyományos rutinok mellett.","Az OlyLife készülékcsalád ebbe a szemléletbe illeszkedik: a szépségápolás, a relaxáció, a személyes komfort és a modern technológia találkozását képviseli."]
  ],
  closing:"Fedezd fel az OlyLife készülékeit, és ismerd meg a mögöttük álló technológiákat.",
  collection:"Az OlyLife készülékcsalád"
 },
 en:{title:"Where technology meets well-being",tagline:"Innovative technologies. New possibilities. Mindful quality of life.",sections:[["The OlyLife story","Founded in 2022, OlyLife aims to bring modern technology into everyday wellness and quality-of-life routines."],["New dimensions of technology","The range includes devices using PEMF, terahertz, red light, RF, EMS, massage and heat technologies."],["Devices for different routines","From the Tera-P90 series to the upcoming Galaxy G1-MAX, the range spans personal care, relaxation and home wellness."],["Innovation and development","The brand's longer-term vision includes connected devices, data-driven systems and artificial intelligence."],["OlyLife at Beauty by Ildy","We feature OlyLife as part of our editorial selection of technology-led beauty and wellness devices."]],closing:"Explore the OlyLife collection and its technologies.",collection:"The OlyLife collection"},
 de:{title:"Wo Technologie auf Wohlbefinden trifft",tagline:"Innovative Technologien. Neue Möglichkeiten. Bewusste Lebensqualität.",sections:[["Die Geschichte von OlyLife","OlyLife wurde 2022 gegründet und möchte moderne Technologien für Wellness und alltägliche Lebensqualität zugänglich machen."],["Neue Dimensionen der Technologie","Das Sortiment umfasst Geräte mit PEMF-, Terahertz-, Rotlicht-, RF-, EMS-, Massage- und Wärmetechnologien."],["Geräte für unterschiedliche Routinen","Von der Tera-P90-Serie bis zum kommenden Galaxy G1-MAX reicht das Angebot von persönlicher Pflege bis zu Wellness für zu Hause."],["Innovation und Entwicklung","Zur langfristigen Vision der Marke gehören vernetzte Geräte, datengestützte Systeme und künstliche Intelligenz."],["OlyLife bei Beauty by Ildy","Wir präsentieren OlyLife als Teil unserer Auswahl technologieorientierter Beauty- und Wellnessgeräte."]],closing:"Entdecke die OlyLife-Geräte und ihre Technologien.",collection:"Die OlyLife Geräte"}
};
const olyFilm={
 hu:{kicker:"KARÁCSONYI BEMUTATÓ",title:"Az OlyLife világa egy percben",credit:"Zene és zongora: Devecz Botond"},
 en:{kicker:"HOLIDAY PRESENTATION",title:"The world of OlyLife in one minute",credit:"Music and piano: Botond Devecz"},
 de:{kicker:"WEIHNACHTSPRÄSENTATION",title:"Die Welt von OlyLife in einer Minute",credit:"Musik und Klavier: Botond Devecz"}
};
export function OlyLifePage({lang="hu"}){
 const t=labels[lang]||labels.hu;
 const readSlug=()=>window.location.hash.replace("#","").split("/")[1]||"";
 const [slug,setSlug]=useState(readSlug);
 useEffect(()=>{const fn=()=>{setSlug(readSlug());};window.addEventListener("hashchange",fn);return()=>window.removeEventListener("hashchange",fn);},[]);
 useEffect(()=>{if(olyProductPages[slug])window.scrollTo(0,0);},[slug]);
 if(olyProductPages[slug])return <main className="olyPage"><div className="olyContent"><OlyProductPage slug={slug} lang={lang}/></div></main>;
 return <main className="olyPage">
  <TopicHero eyebrow={t.eyebrow} title="OLYLIFE" lead={t.lead} note={(lang==="hu"?"Hamarosan":lang==="de"?"Demnächst":"Coming soon")+" · Galaxy G1\u2011MAX · SW\u2011LITE · SW\u2011MAX"} backLabel={lang==="hu"?"Vissza a főoldalra":lang==="de"?"Zurück zur Startseite":"Back to home"} videoSrc="/media/olylife/olylife-hero.mp4" videoPoster="/media/olylife/olylife-hero-poster.jpg"/>
  <div className="olyContent">
   <figure style={{margin:"0 auto 2rem",maxWidth:"44rem",textAlign:"center",padding:"1.5rem 1rem"}}>
    <blockquote style={{margin:0,fontFamily:"Georgia, serif",fontStyle:"italic",fontSize:"clamp(1.25rem, 2.5vw, 1.8rem)",lineHeight:1.45,textWrap:"balance"}}>
     {lang==="en"?"“Some things defy a thousand words. You have to experience them for yourself.”":lang==="de"?"„Manches lässt sich selbst mit tausend Worten kaum beschreiben. Man muss es selbst erleben.“":"„Van, amit ezer szóval sem lehet igazán elmesélni. Azt személyesen kell megtapasztalni.”"}
    </blockquote>
    <figcaption style={{marginTop:"1rem",letterSpacing:".06em",fontSize:".9rem"}}>Beauty by Ildy – Wellness Select</figcaption>
   </figure>
   <section className="olyFilm" aria-labelledby="olyFilmTitle"><p className="olyFilmKicker">{(olyFilm[lang]||olyFilm.hu).kicker}</p><h2 id="olyFilmTitle">{(olyFilm[lang]||olyFilm.hu).title}</h2><div className="olyGoldRule"></div><figure className="olyFilmFrame"><video controls playsInline preload="metadata" poster="/media/olylife/olylife-karacsonyi-bemutato-poster.jpg" aria-label={(olyFilm[lang]||olyFilm.hu).title}><source src="/media/olylife/olylife-karacsonyi-bemutato.mp4" type="video/mp4"/></video><figcaption>{(olyFilm[lang]||olyFilm.hu).credit}</figcaption></figure></section>{lang==="hu"&&<><OlyAquaReel slug="galaxy-g1-max"/><OlyAquaReel slug="sw-max" flip/></>}<section className="olyStory" aria-labelledby="olyStoryTitle"><p className="olyStoryKicker">OLYLIFE · BEAUTY BY ILDY</p><h2 id="olyStoryTitle">{brandStory[lang]?.title||brandStory.hu.title}</h2><p className="olyStoryTagline">{brandStory[lang]?.tagline||brandStory.hu.tagline}</p><div className="olyStorySections">{(brandStory[lang]?.sections||brandStory.hu.sections).map(([heading,...paragraphs])=><section key={heading} className="olyStorySection"><h3>{heading}</h3>{paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</section>)}</div><section className="olyWhy" aria-labelledby="olyWhyTitle"><h2 id="olyWhyTitle">{(olyWhy[lang]||olyWhy.hu).title}</h2><div className="olyWhyGrid">{(olyWhy[lang]||olyWhy.hu).items.map(([kicker,title,text])=><article key={kicker}><small>{kicker}</small><h3>{title}</h3><p>{text}</p></article>)}</div></section><section className="olyTechBand" aria-labelledby="olyTechTitle"><h2 id="olyTechTitle">{(olyTech[lang]||olyTech.hu).title}</h2><div className="olyTechGrid">{(olyTech[lang]||olyTech.hu).items.map(([name,full,text,devices])=><article key={name}><strong>{name}</strong><h3>{full}</h3><p>{text}</p><p className="olyTechDevices"><span>{(olyTech[lang]||olyTech.hu).found}</span> {devices}</p></article>)}</div></section><p className="olyStoryClosing">{brandStory[lang]?.closing||brandStory.hu.closing}</p></section><h2 className="olyCollectionTitle">{brandStory[lang]?.collection||brandStory.hu.collection}</h2>
   <div className="olyGrid">{products.map((p)=><article className="olyCard" key={p.name}>
    <div className="olyVisual">{p.image?<img src={p.image} alt={p.name} loading="lazy" decoding="async" onError={(event)=>{event.currentTarget.hidden=true;event.currentTarget.nextElementSibling.hidden=false}}/>:null}<div className="olyVisualFallback" hidden={Boolean(p.image)} aria-hidden="true"><span>OLYLIFE</span><strong>{p.name}</strong></div></div>
    <div className="olyCardBody"><small>{p.upcoming?(p.upcoming[lang]||p.upcoming.hu):t.categories[p.category]}</small><h2>{p.name}</h2><p>{p.desc[lang]||p.desc.hu}</p><p className="olyTech">{p.tech}</p>
    {p.upcoming&&p.video&&<figure className="olyVideo"><video controls playsInline preload="none" poster={p.video.poster} style={p.video.ratio?{aspectRatio:p.video.ratio}:undefined} aria-label={(lang==="hu"?"Videó: ":"Video: ")+p.name}><source src={p.video.src} type="video/mp4"/></video><figcaption>{p.video.caption?(p.video.caption[lang]||p.video.caption.hu):lang==="hu"?"Bemutatóvideó.":lang==="de"?"Präsentationsvideo.":"Presentation video."}</figcaption></figure>}
    {p.infographic?.[lang]&&<figure className="olyInfographic"><a href={p.infographic[lang]} target="_blank" rel="noopener noreferrer"><img src={p.infographic[lang]} alt={p.name+" – termékismertető"} loading="lazy" decoding="async"/></a><figcaption>Koppints a képre a nagyításhoz.</figcaption></figure>}
    {olyDetails[p.name]&&<details className="olyDetails"><summary>{lang==="hu"?"Részletes termékismertető":lang==="de"?"Ausführliche Produktinformationen":"Detailed product information"}</summary>
    {(()=>{const detail=lang==="hu"?olyDetails[p.name]:olyDetailsTranslated[p.name]?.[lang]||olyDetails[p.name];const headings=lang==="de"?["Technologien und Funktionsweise","Funktionen und Ausstattung","Was es bietet"]:lang==="en"?["Technologies and operation","Features and design","What it offers"]:["Technológiák és működés","Funkciók és kialakítás","Amit nyújt"];return <><p>{detail.intro}</p><h3>{headings[0]}</h3><p>{detail.technology}</p><h3>{headings[1]}</h3><p>{detail.features}</p><h3>{headings[2]}</h3><p>{detail.claims}</p></>;})()}
    </details>}{p.page?<a className="olyMore" href={"#olylife/"+p.page}>{p.price?(lang==="hu"?"Részletek és ár":lang==="de"?"Details und Preis":"Details and price"):(lang==="hu"?"Részletek":lang==="de"?"Details":"Details")}</a>:null}</div>
   </article>)}</div>
  </div>
 </main>;
}
