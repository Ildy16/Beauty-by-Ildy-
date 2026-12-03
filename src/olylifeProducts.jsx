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
    contra: ["Beültetett elektronikus eszköz: szívritmus-szabályozó (pacemaker), beültetett defibrillátor", "Terhesség korai szakasza; terhesség alatt a has és a derék területén tilos (szülési fájdalomnál csak szakember felügyeletével)", "Súlyos szívritmuszavar vagy angina – a mellkason nem használható", "Epilepszia – a nyakon és a fejen nem használható", "Akut fertőzés vagy láz", "Daganatos betegség – a daganaton és annak közelében nem használható", "Mélyvénás trombózis – az érintett végtagon nem használható"],
    contraLocal: ["Sérült bőr: nyílt seb, friss műtéti heg, kiütés, leégés", "Érzéketlen bőrterület (pl. súlyos neuropátia) – égési sérülés észrevétlenül is kialakulhat", "A nyak elülső oldala (nyaki verőér, carotis-szinusz) – hirtelen vérnyomásesést okozhat", "Szem és száj – fejen és arcon csak erre kialakított mikroáramú készülék használható, hagyományos TENS nem"],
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
          {m.list2 && <><h3>{m.list2Title}</h3><ul className="olyPdpChecks">{m.list2.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></>}
          {m.subs && <div className="olyPdpSubs">{m.subs.map((sb) => (
            <div key={sb.title}><h4>{sb.title}</h4><p>{sb.text}</p><ul className="olyPdpChecks">{sb.list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul></div>
          ))}</div>}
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
          {p.contraLocal && <><h3>Helyi ellenjavallatok – ezeken a területeken ne használd</h3><ul>{p.contraLocal.map((x) => <li key={x}>{x}</li>)}</ul></>}
          <p>Ha bármilyen egészségügyi kérdésed van, használat előtt kérdezd meg a kezelőorvosodat.</p>
        </section>
      </div>

      <p className="olyPdpDisclaimer">Az OlyLife termékek wellness- és szépségápolási eszközök, nem orvostechnikai eszközök, és nem szolgálnak betegségek diagnosztizálására, kezelésére vagy megelőzésére.</p>
    </article>
  );
}
