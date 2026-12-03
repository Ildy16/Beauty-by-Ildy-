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
    subtitle: "Öt technológia. Egyetlen rendszer.",
    intro:
      "A THz Tera-P90+ az OlyLife legteljesebb otthoni rendszere: a lábpaneles főegység mellé a Frost Age arcápoló és a Revitaluxe masszírozó is a csomag része. Egyetlen készülékcsaládban kapod meg a feltöltődést, a célzott masszázst és az arcápolási rutint.",
    box: ["THz Tera-P90+ főegység", "Revitaluxe masszírozó", "Frost Age arcápoló készülék", "Vezeték nélküli infravörös távirányító", "Tápegység és használati útmutató"],
    hook: {
      title: "Hosszú nap, fáradt láb, feszes izmok?",
      text: "Ha este úgy érzed, hogy a tested és a bőröd is megérdemelne egy kis törődést, a Tera-P90+ ebben segít. Nem kell külön készüléket választanod minden célra: egy rendszerben kapod a pihentető lábpanelt, a kényeztető masszázst és a látványos arcápolást.",
    },
    techs: [
      ["PEMF", "Pulzáló elektromágneses mező – finom, ritmikus impulzusok."],
      ["Terahertz", "Láthatatlan, kíméletes energia a modern wellness világából."],
      ["Vörös fény", "650 nm-es vörös fény a test- és fejbőrápoláshoz."],
      ["EMS", "Enyhe elektromos impulzusok, amelyek megmozgatják az izmokat."],
      ["RF", "1 MHz-es rádiófrekvencia a feszesebb hatású bőrápoláshoz."],
    ],
    modules: [
      {
        title: "1. Főegység: PEMF + terahertz",
        lead: "Lábpaneles alapkészülék a mindennapi feltöltődéshez",
        text: "A főegység a pulzáló elektromágneses mezőt (PEMF) és a terahertz-technológiát egyesíti. Kényelmesen, ülve használod: a lábadat a rozsdamentes acél kezelőfelületre helyezed, a többit a készülék végzi. Kellemes, átható melegség és nyugodt pihenés a nap végén.",
        listTitle: "Mit tud?",
        list: ["PEMF- és terahertz-technológia egy készülékben", "Kellemes, hőalapú működés", "304-es rozsdamentes acél kezelőfelület", "20 fokozatban állítható intenzitás", "Vezeték nélküli infravörös távirányító"],
      },
      {
        title: "2. Frost Age arcápoló: RF + EMS",
        lead: "Amikor a külső megjelenés is számít",
        text: "A Frost Age 1 MHz-es rádiófrekvenciát (RF) és elektromos izomstimulációt (EMS) ötvöz. Az RF kellemes melegséggel dolgozik a bőrön, az EMS pedig finoman megmozgatja az arcizmokat. A két mód külön-külön vagy egymás után is használható, 3 intenzitási fokozattal.",
        listTitle: "Ideális választás, ha szeretnéd:",
        list: ["feszesebbnek és üdébbnek látni a bőrödet", "kiemelni az arc kontúrjait", "a finom vonalak kevésbé látványos megjelenését", "technológiával kiegészíteni a szépségápolási rutinodat"],
        note: "Javasolt használat: RF 10 perc, EMS 10 perc, hetente több alkalommal.",
      },
      {
        title: "3. Revitaluxe masszírozó: EMS, TENS, vörös fény",
        lead: "Ha a testednek lazításra van szüksége",
        text: "A Revitaluxe háromfejes kézi masszírozó: 7,8 Hz-es PEMF-et, 650 nm-es vörös fényt, EMS és TENS funkciót, mágneses és forgó mechanikus masszázst kombinál. A nyak, a váll, a hát, a derék és a láb kényeztetésére egyaránt alkalmas.",
        listTitle: "Amit nyújt:",
        list: ["ellazítja a feszült, fáradt izmokat", "kellemes, mélyre ható masszázsélmény", "melegség és komfortérzet a kezelt területen", "vörös fény a test- és fejbőrápolási rutinhoz"],
      },
    ],
    custom: {
      title: "Személyre szabható használat",
      list: ["20 intenzitási fokozat – a saját komfortérzetedhez igazítható", "Továbbfejlesztett lábpanel, akár 47-es cipőméretig", "Infravörös távirányító a kényelmes vezérléshez", "Biztosítékos védelem a biztonságos működésért", "Külön fogantyúk a Frost Age és a Revitaluxe használatához"],
    },
    specs: [
      ["Modell", "THz Tera-P90+"],
      ["Technológiák", "PEMF · terahertz · vörös fény · EMS · RF"],
      ["Intenzitás", "20 fokozat"],
      ["Kezelőfelület", "304-es rozsdamentes acél, 31,31 × 14,1 cm"],
      ["Lábméret", "47-es méretig"],
      ["Vezérlés", "Infravörös távirányító vagy kézi vezérlés"],
      ["Revitaluxe", "7,8 Hz PEMF · 650 nm vörös fény · 3000 Gs mágneses masszázs · 6000 fordulat/perc"],
      ["Frost Age", "1 MHz RF · EMS · 3 fokozat"],
      ["Vezető gél", "Youthful Glow Gel vagy OptiRelax Gel, 100 g (külön kapható)"],
      ["Szín", "Fehér / zöld"],
    ],
    usage: ["Egy kezelés legfeljebb 20 perc.", "Naponta legfeljebb 2 alkalom, a kezelések között legalább 4 óra szünettel.", "A talpad teljes felülettel érjen a kezelőfelületre, a lábad legyen kényelmesen, kis terpeszben.", "Tiszta, száraz bőrfelületen használd."],
    contra: ["Szívritmus-szabályozó (pacemaker), beültetett defibrillátor vagy más beültetett elektronikus eszköz", "6 hónapon belüli implantátum-beültetés, fémimplantátum, protézis vagy stent", "Terhesség vagy annak gyanúja", "Epilepszia", "Akut fertőző vagy lázas állapot", "Daganatos betegség", "Mélyvénás trombózis", "Sérült, gyulladt vagy leégett bőr a kezelt területen", "14 éves kor alatt"],
  },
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
          <p className="olyPdpPrice">{p.price}</p>
          <p className="olyPdpIntro">{p.intro}</p>
          <h2 className="olyPdpSmallTitle">A csomag tartalma</h2>
          <ul className="olyPdpChecks">{p.box.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
          <span className="olyDisabled">Vásárlás hamarosan</span>
        </div>
      </header>

      <section className="olyPdpHook">
        <h2>{p.hook.title}</h2>
        <p>{p.hook.text}</p>
      </section>

      <section className="olyPdpTechs">
        <h2>Öt technológia egy rendszerben</h2>
        <div>{p.techs.map(([n, d]) => <div key={n}><strong>{n}</strong><p>{d}</p></div>)}</div>
      </section>

      {p.modules.map((m) => (
        <section className="olyPdpModule" key={m.title}>
          <h2>{m.title}</h2>
          <p className="olyPdpLead">{m.lead}</p>
          <p>{m.text}</p>
          <h3>{m.listTitle}</h3>
          <ul className="olyPdpChecks">{m.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
          {m.note && <p className="olyPdpNote">{m.note}</p>}
        </section>
      ))}

      <section className="olyPdpModule">
        <h2>{p.custom.title}</h2>
        <ul className="olyPdpChecks">{p.custom.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
      </section>

      <section className="olyPdpSpecs">
        <h2>Műszaki adatok</h2>
        <table><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
      </section>

      <div className="olyPdpTwo">
        <section className="olyPdpBox">
          <h2>Használat</h2>
          <ul className="olyPdpChecks">{p.usage.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
        </section>
        <section className="olyPdpBox olyPdpWarn">
          <h2>Mikor ne használd?</h2>
          <ul>{p.contra.map((x) => <li key={x}>{x}</li>)}</ul>
          <p>Ha bármilyen egészségügyi kérdésed van, használat előtt kérdezd meg a kezelőorvosodat.</p>
        </section>
      </div>

      <p className="olyPdpDisclaimer">Az OlyLife termékek wellness- és szépségápolási eszközök, nem orvostechnikai eszközök, és nem szolgálnak betegségek diagnosztizálására, kezelésére vagy megelőzésére.</p>
    </article>
  );
}
