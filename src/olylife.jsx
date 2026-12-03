import React from "react";
import "./olylife.css";
import { olyDetails } from "./olylifeDetails.js";

const olyDetailsTranslated = {
  "OlyLife THZ Tera-P90+": {
    "en": {
      "intro": "A three-part system combining wellness, massage and cosmetic functions.",
      "technology": "The main unit uses pulsed electromagnetic fields (PEMF) and terahertz technology. The Frost Age attachment combines radiofrequency (RF) and electrical muscle stimulation (EMS). The Revitaluxe massager combines pulsed, static and rotating magnetic fields, EMS/TENS and red light.",
      "features": "The manufacturer lists 20 intensity settings, an enlarged foot panel designed for shoe sizes up to EU 47, an infrared remote, fuse protection and two additional handheld units.",
      "claims": "The manufacturer promotes relaxation, general wellbeing, skin-firming and scalp-care benefits. These are not independently established clinical outcomes for this device."
    },
    "de": {
      "intro": "Ein dreiteiliges Gerätesystem, das Wellness-, Massage- und kosmetische Anwendungen kombiniert.",
      "technology": "Das Hauptgerät nutzt gepulste elektromagnetische Felder (PEMF) und Terahertz-Technologie. Der Frost-Age-Aufsatz kombiniert Radiofrequenz (RF) und elektrische Muskelstimulation (EMS). Das Revitaluxe-Massagegerät verbindet gepulste, statische und rotierende Magnetfelder mit EMS/TENS und Rotlicht.",
      "features": "Der Hersteller nennt 20 Intensitätsstufen, ein vergrößertes Fußpanel für Schuhgrößen bis EU 47, eine Infrarot-Fernbedienung, Sicherungsschutz und zwei zusätzliche Handgeräte.",
      "claims": "Der Hersteller bewirbt Entspannung, allgemeines Wohlbefinden, Hautstraffung und Kopfhautpflege. Klinisch belegte Wirkungen speziell dieses Geräts sind damit nicht nachgewiesen."
    }
  },
  "OlyLife Tera-P90": {
    "en": {
      "intro": "A foot-panel wellness device presented by the manufacturer as combining PEMF and terahertz technologies.",
      "technology": "The manufacturer refers to bioelectromagnetic and terahertz energy. According to the manufacturer, the terahertz energy works in a 3–3,000 µm wavelength range and penetrates 4–5 cm beneath the skin.",
      "features": "Two energy modes, an energy-transfer foot panel and straightforward home operation are described.",
      "claims": "Claims about microcirculation, metabolism, pain, inflammation, fatigue and body contouring are manufacturer claims, not established therapeutic benefits."
    },
    "de": {
      "intro": "Ein Wellnessgerät mit Fußpanel, das laut Hersteller PEMF- und Terahertz-Technologien kombiniert.",
      "technology": "Der Hersteller nennt bioelektromagnetische und Terahertz-Energie. Laut Hersteller arbeitet die Terahertz-Energie im Wellenlängenbereich von 3–3.000 µm und dringt 4–5 cm unter die Haut ein.",
      "features": "Beschrieben werden zwei Energiemodi, ein Fußpanel zur Energieübertragung und eine einfache Anwendung zu Hause.",
      "claims": "Aussagen zu Mikrozirkulation, Stoffwechsel, Schmerzen, Entzündungen, Müdigkeit und Körperformung stammen vom Hersteller und sind keine nachgewiesenen therapeutischen Wirkungen."
    }
  },
  "OlyLife Shaken Massager": {
    "en": {
      "intro": "A foldable device for seated body massage, marketed for massage and body contouring.",
      "technology": "The manufacturer lists ultrasound, red light, vibration, radiofrequency (RF), massage, heat and PEMF. The named modes are Sculpt, Massage, Thermal and AI Personalized.",
      "features": "A dual-display control panel, foldable construction and skin-friendly materials are described. The manufacturer says an Oly Watch can enable personalised settings and data synchronisation.",
      "claims": "Fat-burning, body-shaping and core-muscle-strengthening claims have not been substantiated by independent clinical evidence for this particular device."
    },
    "de": {
      "intro": "Ein faltbares Gerät für die Körpermassage im Sitzen, das auch zur Körperkonturierung beworben wird.",
      "technology": "Der Hersteller nennt Ultraschall, Rotlicht, Vibration, Radiofrequenz (RF), Massage, Wärme und PEMF. Die Programme heißen Sculpt, Massage, Thermal und AI Personalized.",
      "features": "Beschrieben werden ein Bedienfeld mit zwei Displays, eine faltbare Konstruktion und hautfreundliche Materialien. Laut Hersteller ermöglicht die Verbindung mit einer Oly Watch personalisierte Einstellungen und Datensynchronisation.",
      "claims": "Behauptungen über Fettverbrennung, Körperformung und Stärkung der Rumpfmuskulatur sind für dieses konkrete Gerät nicht durch unabhängige klinische Nachweise belegt."
    }
  },
  "OlyLife Vitality Wand": {
    "en": {
      "intro": "A handheld wellness device combining several energy and massage functions.",
      "technology": "The manufacturer describes terahertz waves, low-frequency PEMF, heat transfer and air massage using controlled airflow intended to deliver relatively even pressure.",
      "features": "Single-button operation, selectable temperature and a smart stand for hands-free use are described.",
      "claims": "Claims concerning improved microcirculation, relief of fatigue or pain, detoxification and anti-inflammatory effects have not been independently established for this device."
    },
    "de": {
      "intro": "Ein handgeführtes Wellnessgerät, das mehrere Energie- und Massagefunktionen verbindet.",
      "technology": "Der Hersteller beschreibt Terahertz-Wellen, niederfrequente PEMF, Wärmeübertragung und Luftmassage mit kontrolliertem Luftstrom für möglichst gleichmäßigen Druck.",
      "features": "Genannt werden Ein-Knopf-Bedienung, einstellbare Temperatur und ein intelligenter Ständer zur freihändigen Anwendung.",
      "claims": "Aussagen zur Mikrozirkulation, zur Linderung von Müdigkeit oder Schmerzen sowie zu Entgiftung und entzündungshemmenden Wirkungen sind für dieses Gerät nicht unabhängig belegt."
    }
  }
};

const products = [
  {name:"OlyLife THZ Tera-P90+",image:"https://www.olylifeint.com/Res/img/product/OLY-HCA002A.png",category:"wellness",tech:"PEMF · terahertz · RF · EMS · TENS",desc:{hu:"Komplex készülékrendszer főegységgel, Frost Age szépségápolási fejjel és Revitaluxe masszírozóval.",en:"Multi-device system with a main unit, Frost Age beauty attachment and Revitaluxe massager.",de:"Gerätesystem mit Haupteinheit, Frost-Age-Beauty-Aufsatz und Revitaluxe-Massagegerät."}},
  {name:"OlyLife Tera-P90",image:"https://www.olylifeint.com/Main/assets/product/OLY-HCA002.png",category:"wellness",tech:"PEMF · terahertz",desc:{hu:"Elektromágneses és terahertz-technológiát alkalmazó wellnesskészülék.",en:"Wellness device using electromagnetic and terahertz technologies.",de:"Wellnessgerät mit elektromagnetischer und Terahertz-Technologie."}},
  {name:"OlyLife Shaken Massager",category:"beauty",tech:"Masszázs · vibráció · RF · fény",desc:{hu:"Több technológiát kombináló testmasszírozó és kozmetikai készülék.",en:"Body massager combining several cosmetic technologies.",de:"Körpermassagegerät mit mehreren kosmetischen Technologien."}},
  {name:"OlyLife Vitality Wand",infographic:{hu:"/media/olylife/olylife-vitality-wand-info-hu.jpg"},image:"https://www.olylifeint.com/Res/img/product/OLY-TPC003.png",category:"wellness",tech:"Kézi wellnesskészülék",desc:{hu:"Kézi készülék a márka wellness-kínálatából.",en:"Handheld wellness device from the brand range.",de:"Handgerät aus dem Wellness-Sortiment der Marke."}},
  {name:"OlyLife Galaxy G1-MAX",category:"beauty",tech:"Szemkörnyéki készülék",upcoming:{hu:"Hamarosan · Érkezés: 2027 január",en:"Coming soon · Arriving January 2027",de:"Demnächst · Ab Januar 2027"},video:{src:"/media/olylife/olylife-new-glasses.mp4",poster:"/media/olylife/olylife-new-glasses-poster.jpg"},desc:{hu:"Az OlyLife új szemkörnyéki készüléke, amely 2027 januárjában érkezik. A pontos műszaki adatokat és a magyarországi árat a megjelenéskor tesszük közzé.",en:"OlyLife's new eye-area device, arriving in January 2027. Full specifications and the Hungarian price will be published at launch.",de:"Das neue Augengerät von OlyLife erscheint im Januar 2027. Technische Daten und den Preis für Ungarn veröffentlichen wir zur Markteinführung."}},
  {name:"OlyLife SW-LITE",image:"/media/olylife/olylife-sw-lite.jpg",category:"wellness",tech:"Hidrogénes víz · vízszűrés",upcoming:{hu:"Hamarosan · Érkezés: 2027 március",en:"Coming soon · Arriving March 2027",de:"Demnächst · Ab März 2027"},video:{src:"/media/olylife/olylife-spring-water.mp4",poster:"/media/olylife/olylife-spring-water-poster.jpg",ratio:"576/896",caption:{hu:"Bemutatóvideó.",en:"Presentation video.",de:"Präsentationsvideo."}},infographic:{hu:"/media/olylife/olylife-sw-lite-info-hu.jpg"},desc:{hu:"Az SW-LITE a H Bar következő generációja: nagyobb, továbbfejlesztett kialakítással még több hidrogénes vizet ad a mindennapi folyadékbevitelhez. Úgy tervezték, hogy a tiszta, hidrogénben gazdag víz a napi rutin egyszerű része legyen – otthon vagy az irodában.",en:"SW-LITE is the next generation of the H Bar: with a larger, upgraded design it provides even more hydrogen water for everyday hydration. It is designed to make clean, hydrogen-rich water a simple part of your daily routine – at home or in the office.",de:"SW-LITE ist die nächste Generation des H Bar: Mit größerem, verbessertem Design liefert es noch mehr Wasserstoffwasser für die tägliche Flüssigkeitszufuhr. Es wurde entwickelt, damit sauberes, wasserstoffreiches Wasser ein einfacher Teil deiner täglichen Routine wird – zu Hause oder im Büro."}},
];
const labels={
  hu:{eyebrow:"BEAUTY BY ILDY · KÉSZÜLÉKEK",lead:"Innovatív beauty és wellness technológiák az OlyLife kínálatából.",notice:"Fedezd fel az OlyLife különleges wellness- és szépségápolási készülékeit, technológiáit és felhasználási lehetőségeit.",button:"Vásárlás hamarosan",source:"Hivatalos OlyLife terméklista",categories:{beauty:"Szépségápolás",wellness:"Wellness",home:"Otthoni környezet"}},
  en:{eyebrow:"BEAUTY BY ILDY · DEVICES",lead:"Discover OlyLife's beauty and wellness technologies.",notice:"Explore OlyLife wellness and beauty devices, their technologies and everyday applications.",button:"Purchasing coming soon",source:"Official OlyLife product list",categories:{beauty:"Beauty",wellness:"Wellness",home:"Home environment"}},
  de:{eyebrow:"BEAUTY BY ILDY · GERÄTE",lead:"Entdecke Beauty- und Wellness-Technologien von OlyLife.",notice:"Entdecke OlyLife Wellness- und Beauty-Geräte, ihre Technologien und Anwendungsmöglichkeiten.",button:"Kauf bald verfügbar",source:"Offizielle OlyLife-Produktliste",categories:{beauty:"Beauty",wellness:"Wellness",home:"Wohnumfeld"}}
};
const olyFaq={
 hu:{title:"Gyakori kérdések",items:[
  ["Gyógyászati eszközök az OlyLife készülékei?","Nem. Az OlyLife készülékei otthoni wellness- és szépségápolási eszközök, nem betegségek diagnosztizálására vagy kezelésére szolgálnak."],
  ["Otthon is használhatók?","Igen. A készülékeket otthoni használatra tervezték, hogy a mindennapi rutin kényelmes részei lehessenek."],
  ["Mire figyeljek használat előtt?","Mindig a használati útmutató szerint használd a készüléket. Pacemaker vagy más beültetett elektronikus eszköz, várandósság, epilepszia vagy komolyabb egészségi probléma esetén használat előtt kérd ki orvosod véleményét."],
  ["Melyik készülék való nekem?","A THZ Tera-P90+ a legösszetettebb rendszer, a Tera-P90 kompaktabb PEMF- és terahertz-készülék, a Vitality Wand kézi eszköz, a Shaken Massager pedig ülő testmasszázsra készült. Ha bizonytalan vagy, írj nekünk, és segítünk választani."],
  ["Mikor érkeznek az új készülékek?","A Galaxy G1-MAX 2027 januárjában, az SW-LITE 2027 márciusában érkezik."]]},
 en:{title:"Frequently asked questions",items:[
  ["Are OlyLife devices medical devices?","No. OlyLife devices are home wellness and beauty devices; they are not intended to diagnose or treat any disease."],
  ["Can they be used at home?","Yes. The devices are designed for home use as a comfortable part of your daily routine."],
  ["What should I check before use?","Always follow the user manual. If you have a pacemaker or another implanted electronic device, are pregnant, have epilepsy or a serious health condition, ask your doctor before use."],
  ["Which device is right for me?","The THZ Tera-P90+ is the most complete system, the Tera-P90 is a more compact PEMF and terahertz device, the Vitality Wand is handheld and the Shaken Massager is designed for seated body massage. If you are unsure, write to us and we will help you choose."],
  ["When will the new devices arrive?","The Galaxy G1-MAX arrives in January 2027 and the SW-LITE in March 2027."]]},
 de:{title:"Häufige Fragen",items:[
  ["Sind OlyLife-Geräte Medizinprodukte?","Nein. OlyLife-Geräte sind Wellness- und Beauty-Geräte für zu Hause; sie dienen nicht der Diagnose oder Behandlung von Krankheiten."],
  ["Kann man sie zu Hause verwenden?","Ja. Die Geräte sind für die Anwendung zu Hause als angenehmer Teil der täglichen Routine konzipiert."],
  ["Worauf sollte ich vor der Anwendung achten?","Befolge immer die Bedienungsanleitung. Bei Herzschrittmacher oder anderen implantierten elektronischen Geräten, in der Schwangerschaft, bei Epilepsie oder ernsthaften gesundheitlichen Problemen frage vor der Anwendung deinen Arzt."],
  ["Welches Gerät passt zu mir?","Das THZ Tera-P90+ ist das umfassendste System, das Tera-P90 ein kompakteres PEMF- und Terahertz-Gerät, der Vitality Wand ein Handgerät und der Shaken Massager für die Körpermassage im Sitzen gedacht. Wenn du unsicher bist, schreib uns – wir helfen dir bei der Auswahl."],
  ["Wann kommen die neuen Geräte?","Der Galaxy G1-MAX erscheint im Januar 2027, der SW-LITE im März 2027."]]}
};
const brandStory = {
 hu:{
  title:"Amikor a technológia találkozik a jólléttel",
  tagline:"Innovatív technológiák. Új lehetőségek. Tudatos életminőség.",
  sections:[
   ["Az OlyLife története és filozófiája","Az OlyLife 2022-ben azzal a vízióval jött létre, hogy a modern technológia lehetőségeit közelebb hozza a mindennapi jólléthez és az életminőség tudatos támogatásához. A márka filozófiájának középpontjában az a gondolat áll, hogy az egészség és a jóllét nem csupán egy-egy életmódbeli döntés eredménye, hanem a fizikai, mentális és társas egyensúly összetett rendszere.","Az OlyLife olyan technológiai megoldások fejlesztésére és elérhetővé tételére törekszik, amelyek a modern életvitel részévé válhatnak – az otthoni relaxációtól és szépségápolástól kezdve a személyes komforton át a lakókörnyezet minőségéig."],
   ["Nemzetközi jelenlét","Az OlyLife nemzetközi vállalat, amely Hongkongban, Malajziában (Kuala Lumpur, Johor Bahru), Szingapúrban, Thaiföldön és Indonéziában működő egységekkel van jelen. Küldetésüket így fogalmazzák meg: az egészség támogatása és az élet gazdagítása.","A gyártó szerint készülékei szigorú teszteken mentek át, és nemzetközi szabványok szerinti tanúsítvánnyal rendelkeznek."],
   ["A technológia új dimenziói","Az OlyLife készülékcsalád különböző technológiai megközelítéseket egyesít. A kínálatban többek között impulzusos elektromágneses mezőt (PEMF), terahertz-technológiát, rádiófrekvenciát (RF), elektromos izomstimulációt (EMS), valamint intelligens masszázs- és hőtechnológiákat alkalmazó készülékek találhatók.","A márka koncepciója túlmutat az egyes eszközökön: olyan integrált wellness- és szépségápolási élményt kíván kialakítani, amelyben a technológia a mindennapi rutinok kiegészítőjévé válik."],
   ["Egy készülékcsalád, többféle élethelyzetre","A THZ Tera-P90 és a THZ Tera-P90+ az OlyLife wellnesskínálatának meghatározó készülékei. A P90+ rendszer a Frost Age Beauty Device és a Revitaluxe Massager kiegészítőkkel a kozmetikai és masszázsfunkciókat is egyesíti."],
   ["Innováció és folyamatos fejlődés","Az OlyLife hosszabb távú elképzeléseiben a hálózatba kapcsolt eszközök, az adatvezérelt megoldások és a mesterséges intelligencia is szerepet kapnak.","A márka célja egy olyan technológiai ökoszisztéma kialakítása, amelyben a különböző készülékek és digitális megoldások egymást kiegészítve járulhatnak hozzá a személyre szabott felhasználói élményhez."],
   ["OlyLife a Beauty by Ildy világában","A Beauty by Ildy olyan szépségápolási és wellnessmegoldásokat mutat be, amelyek új technológiai megközelítéseket kínálnak a hagyományos rutinok mellett.","Az OlyLife készülékcsalád ebbe a szemléletbe illeszkedik: a szépségápolás, a relaxáció, a személyes komfort és a modern technológia találkozását képviseli."]
  ],
  closing:"Fedezd fel az OlyLife készülékeit, és ismerd meg a mögöttük álló technológiákat.",
  collection:"Az OlyLife készülékcsalád"
 },
 en:{title:"Where technology meets well-being",tagline:"Innovative technologies. New possibilities. Mindful quality of life.",sections:[["The OlyLife story","Founded in 2022, OlyLife aims to bring modern technology into everyday wellness and quality-of-life routines."],["International presence","OlyLife is an international company with entities in Hong Kong, Malaysia (Kuala Lumpur, Johor Bahru), Singapore, Thailand and Indonesia. Its stated mission: empowering health and enriching life.","According to the manufacturer, its devices have passed stringent testing and hold certifications to international standards."],["New dimensions of technology","The range includes devices using PEMF, terahertz, RF, EMS, massage and heat technologies."],["Devices for different routines","From the Tera-P90 series to the upcoming Galaxy G1-MAX, the range spans personal care, relaxation and home wellness."],["Innovation and development","The brand's longer-term vision includes connected devices, data-driven systems and artificial intelligence."],["OlyLife at Beauty by Ildy","We feature OlyLife as part of our editorial selection of technology-led beauty and wellness devices."]],closing:"Explore the OlyLife collection and its technologies.",collection:"The OlyLife collection"},
 de:{title:"Wo Technologie auf Wohlbefinden trifft",tagline:"Innovative Technologien. Neue Möglichkeiten. Bewusste Lebensqualität.",sections:[["Die Geschichte von OlyLife","OlyLife wurde 2022 gegründet und möchte moderne Technologien für Wellness und alltägliche Lebensqualität zugänglich machen."],["Internationale Präsenz","OlyLife ist ein internationales Unternehmen mit Gesellschaften in Hongkong, Malaysia (Kuala Lumpur, Johor Bahru), Singapur, Thailand und Indonesien. Die erklärte Mission: Gesundheit stärken und das Leben bereichern.","Laut Hersteller wurden die Geräte strengen Tests unterzogen und nach internationalen Normen zertifiziert."],["Neue Dimensionen der Technologie","Das Sortiment umfasst Geräte mit PEMF-, Terahertz-, RF-, EMS-, Massage- und Wärmetechnologien."],["Geräte für unterschiedliche Routinen","Von der Tera-P90-Serie bis zum kommenden Galaxy G1-MAX reicht das Angebot von persönlicher Pflege bis zu Wellness für zu Hause."],["Innovation und Entwicklung","Zur langfristigen Vision der Marke gehören vernetzte Geräte, datengestützte Systeme und künstliche Intelligenz."],["OlyLife bei Beauty by Ildy","Wir präsentieren OlyLife als Teil unserer Auswahl technologieorientierter Beauty- und Wellnessgeräte."]],closing:"Entdecke die OlyLife-Geräte und ihre Technologien.",collection:"Die OlyLife Geräte"}
};
export function OlyLifePage({lang="hu"}){
 const t=labels[lang]||labels.hu;
 return <main className="olyPage">
  <header className="olyHero"><p>{t.eyebrow}</p><h1>OLYLIFE</h1><div className="olyGoldRule"/><p className="olyLead">{t.lead}</p></header>
  <div className="olyContent"><section className="olyStory" aria-labelledby="olyStoryTitle"><p className="olyStoryKicker">OLYLIFE · BEAUTY BY ILDY</p><h2 id="olyStoryTitle">{brandStory[lang]?.title||brandStory.hu.title}</h2><p className="olyStoryTagline">{brandStory[lang]?.tagline||brandStory.hu.tagline}</p><div className="olyStorySections">{(brandStory[lang]?.sections||brandStory.hu.sections).map(([heading,...paragraphs])=><section key={heading} className="olyStorySection"><h3>{heading}</h3>{paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</section>)}</div><p className="olyStoryClosing">{brandStory[lang]?.closing||brandStory.hu.closing}</p></section><h2 className="olyCollectionTitle">{brandStory[lang]?.collection||brandStory.hu.collection}</h2>
   <div className="olyGrid">{products.map((p)=><article className="olyCard" key={p.name}>
    <div className="olyVisual">{p.image?<img src={p.image} alt={p.name} loading="lazy" decoding="async" onError={(event)=>{event.currentTarget.hidden=true;event.currentTarget.nextElementSibling.hidden=false}}/>:null}<div className="olyVisualFallback" hidden={Boolean(p.image)} aria-hidden="true"><span>OLYLIFE</span><strong>{p.name}</strong></div></div>
    <div className="olyCardBody"><small>{p.upcoming?(p.upcoming[lang]||p.upcoming.hu):t.categories[p.category]}</small><h2>{p.name}</h2><p>{p.desc[lang]||p.desc.hu}</p><p className="olyTech">{p.tech}</p>
    {p.upcoming&&p.video&&<figure className="olyVideo"><video controls playsInline preload="none" poster={p.video.poster} style={p.video.ratio?{aspectRatio:p.video.ratio}:undefined} aria-label={(lang==="hu"?"Videó: ":"Video: ")+p.name}><source src={p.video.src} type="video/mp4"/></video><figcaption>{p.video.caption?(p.video.caption[lang]||p.video.caption.hu):lang==="hu"?"A gyártó előzetes bemutatóvideója.":lang==="de"?"Vorab-Präsentationsvideo des Herstellers.":"Manufacturer's preview video."}</figcaption></figure>}
    {p.infographic?.[lang]&&<figure className="olyInfographic"><a href={p.infographic[lang]} target="_blank" rel="noopener noreferrer"><img src={p.infographic[lang]} alt={p.name+" – termékismertető"} loading="lazy" decoding="async"/></a><figcaption>Koppints a képre a nagyításhoz.</figcaption></figure>}
    {olyDetails[p.name]&&<details className="olyDetails"><summary>{lang==="hu"?"Részletes termékismertető":lang==="de"?"Ausführliche Produktinformationen":"Detailed product information"}</summary>
    {(()=>{const detail=lang==="hu"?olyDetails[p.name]:olyDetailsTranslated[p.name]?.[lang]||olyDetails[p.name];const headings=lang==="de"?["Technologien und Funktionsweise","Funktionen und Ausstattung","Vom Hersteller beworbene Vorteile"]:lang==="en"?["Technologies and operation","Features and design","Benefits claimed by the manufacturer"]:["Technológiák és működés","Funkciók és kialakítás","A gyártó által kommunikált előnyök"];return <><p>{detail.intro}</p><h3>{headings[0]}</h3><p>{detail.technology}</p><h3>{headings[1]}</h3><p>{detail.features}</p><h3>{headings[2]}</h3><p>{detail.claims}</p></>;})()}
    <a href={olyDetails[p.name].source} target="_blank" rel="noopener noreferrer">{lang==="hu"?"Hivatalos gyártói termékadatlap":lang==="de"?"Offizielle Herstellerseite":"Official manufacturer page"} ↗</a>
    </details>}<span className="olyDisabled">{t.button}</span></div>
   </article>)}</div>
   <section className="olyFaq" aria-labelledby="olyFaqTitle"><h2 id="olyFaqTitle">{(olyFaq[lang]||olyFaq.hu).title}</h2>{(olyFaq[lang]||olyFaq.hu).items.map(([q,answer])=><details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</section>
   <a className="olySource" href="https://www.olylifeint.com/Main/En/products.php" target="_blank" rel="noopener noreferrer">{t.source} ↗</a>
  </div>
 </main>;
}
