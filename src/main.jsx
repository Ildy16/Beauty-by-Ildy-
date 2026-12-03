import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  Microscope,
  HeartPulse,
} from "lucide-react";
import { LegalPage, legalLabels } from "./legal.jsx";
import { LongevityPage } from "./longevity.jsx";
import { WellnessPage } from "./wellness.jsx";
import { BeautyTechPage } from "./beautytech.jsx";
import { IngredientsPage } from "./ingredients.jsx";
import { MedicubePdrnProduct } from "./product.jsx";
import { ProductsPage, ProductDetail } from "./products.jsx";
import { BeautyFinder } from "./beautyFinder.jsx";
import { NuSkinPage } from "./brandPages.jsx";
import { OlyLifePage } from "./olylife.jsx";
import { DoterraPage } from "./doterra.jsx";
import { Promotions } from "./promotions.jsx";
import { MagazinePage } from "./magazine.jsx";
import { SolutionsVisualNav } from "./solutionsVisualNav.jsx";
import "./styles.css";

const copy = {
  hu: {
    nav: [
      ["MEGOLDÁSOK", "solutions"],
      ["SZÉPSÉGTECH", "beauty-tech-guide"],
      ["JÓLLÉT", "wellness"],
      ["HOSSZÚ ÉLET", "longevity"],
      ["HATÓANYAGOK", "ingredients"],
      ["TERMÉKEK", "products"],
      ["BEAUTY ÚTVONAL", "beauty-finder"],
      ["OLYLIFE", "olylife"],
      ["NU SKIN", "nuskin"],
      ["ILLÓOLAJOK", "doterra"],
      ["MAGAZIN", "magazine"],
      ["AKCIÓK", "promotions"],
    ],
    eyebrow: "BEAUTY • TECHNOLOGY • WELLNESS",
    title: "A szépség új dimenziója",
    sub: "Bőrápolás, innovatív technológia és wellness – kívül-belül.",
    kbeautyOffer: { label: "KOREAI BŐRÁPOLÁS · 5% KEDVEZMÉNY", before: "Rendelj a ", shop: "The Box and Beauty", url: "https://theboxandbeauty.hu/", after: " oldalán, és fizetés előtt írd be a kódot:", code: "Beautyby5" },
    cta: "Fedezd fel a válogatást",
    finderCta: "PRÓBÁLD KI A BEAUTY ÚTVONALAT",
    solutionsTitle: "Megoldások",
    choose: "MIRE VAN SZÜKSÉGED?",
    needs: [
      "Ráncok & feszesség",
      "Hidratálás",
      "Barrier & érzékenység",
      "Pigmentáció",
      "Pórusok",
      "Problémás bőr",
      "Haj & fejbőr",
      "Energia & vitalitás",
    ],
    pillars: [
      [
        "BEAUTY",
        "Tudatos bőrápolás",
        "Hatóanyagok, formulák és célzott megoldások a bőr különböző igényeire.",
      ],
      [
        "BEAUTY TECH",
        "Technológia otthon",
        "RF (rádiófrekvencia), LED, lézer, mikroáram és más innovatív otthoni beauty technológiák.",
      ],
      [
        "WELLNESS",
        "Belső egyensúly",
        "Vitaminok, étrend-kiegészítők és wellness megoldások a mindennapi vitalitás támogatására.",
      ],
    ],
    hairTitle: "Haj & fejbőr",
    hairText:
      "Célzott haj- és fejbőrápolás, gondosan válogatott formulákkal és technológiákkal.",
    routines: "VÁLOGATOTT RUTINOK",
    routineSub:
      "Egymásra épülő megoldások a bőrápolástól a beauty technológián át a wellnessig.",
    routineCards: [
      ["RAGYOGÁS RUTIN", "Fény, hidratáltság, egységesebb bőrérzet."],
      ["AGE-WELL RUTIN", "Retinoid, peptidek és célzott beauty tech."],
      [
        "BARRIER HELYREÁLLÍTÁS",
        "Kímélő, barrier-központú rutin érzékenyebb időszakokra.",
      ],
      ["ENERGIA RESET", "Mindennapi vitalitást támogató wellness-válogatás."],
    ],
    standards: "MI ALAPJÁN VÁLOGATUNK?",
    standardCards: [
      [
        "Hatékonyság",
        "Összetétel, hatóanyagok, technológia és elérhető vizsgálatok.",
      ],
      [
        "Biztonság",
        "INCI, irritációs kockázat, használati korlátok és ésszerű állítások.",
      ],
      [
        "Valódi érték",
        "Minőség, használhatóság és ár-érték arány – a partnerkapcsolatoktól függetlenül.",
      ],
    ],
    brands: "VÁLOGATOTT MÁRKÁK",
    brandSub:
      "Innováció, minőség és valódi hozzáadott érték alapján válogatott márkák.",
    magTitle: "MAGAZIN & ÚTMUTATÓK",
    magCards: [
      ["A menopauzás hőhullámok gyakorisága","2026. szeptemberi metaanalízis arról, mennyire gyakoriak a menopauzális vazomotoros tünetek."],
      ["Exoszóma-hype után: minőségellenőrzés","Friss áttekintés arról, miért fontosabb a forrás és a standardizálás, mint maga az „exoszóma” szó."],
      ["Otthoni beauty készülékek: hol a legerősebb evidencia?","A 2026-os GRADE-alapú áttekintés különbséget tesz lézer, LED, RF és más technológiák között."],
    ],
    discover: "FEDEZD FEL",
    explore: "MEGNÉZEM",
    editorial: "SZERKESZTŐI TARTALOM",
    readGuide: "ÚTMUTATÓ MEGNYITÁSA",
    footer: "Beauty. Technology. Wellness.",
    disclaimer:
      "Egyes linkek partnerlinkek lehetnek. A vásárlás a partner weboldalán történik; a válogatás ettől független.",
  },
  en: {
    nav: [
      ["COSMETIC INGREDIENTS", "ingredients"],
      ["BEAUTY TECH", "beauty-tech-guide"],
      ["WELLNESS", "wellness"],
      ["LONGEVITY", "longevity"],
      ["SOLUTIONS", "solutions"],
      ["PRODUCTS", "products"],
      ["BEAUTY FINDER", "beauty-finder"],
      ["OLYLIFE", "olylife"],
      ["NU SKIN", "nuskin"],
      ["ESSENTIAL OILS", "doterra"],
      ["MAGAZINE", "magazine"],
      ["OFFERS", "promotions"],
    ],
    eyebrow: "BEAUTY • TECHNOLOGY • WELLNESS",
    title: "A new dimension of beauty",
    sub: "Skincare, innovative technology and wellness – inside and out.",
    cta: "Explore the edit",
    finderCta: "TRY THE BEAUTY FINDER",
    solutionsTitle: "Solutions",
    choose: "WHAT DO YOU NEED?",
    needs: [
      "Wrinkles & firmness",
      "Hydration",
      "Barrier & sensitivity",
      "Pigmentation",
      "Pores",
      "Blemish-prone skin",
      "Hair & scalp",
      "Energy & vitality",
    ],
    pillars: [
      [
        "BEAUTY",
        "Intentional skincare",
        "Actives, formulas and targeted solutions for different skin needs.",
      ],
      [
        "BEAUTY TECH",
        "Technology at home",
        "RF (radiofrequency), LED, laser, microcurrent and other innovative at-home beauty technologies.",
      ],
      [
        "WELLNESS",
        "Inner balance",
        "Vitamins, supplements and wellness solutions to support everyday vitality.",
      ],
    ],
    hairTitle: "Hair & scalp",
    hairText:
      "Targeted hair and scalp care with carefully selected formulas and technologies.",
    routines: "CURATED ROUTINES",
    routineSub:
      "Complementary solutions spanning skincare, beauty technology and wellness.",
    routineCards: [
      [
        "GLOW ROUTINE",
        "Radiance, hydration and a more even-looking complexion.",
      ],
      ["AGE-WELL ROUTINE", "Retinoids, peptides and targeted beauty tech."],
      [
        "BARRIER RESET",
        "A gentle barrier-focused routine for sensitive periods.",
      ],
      ["ENERGY RESET", "A wellness edit for everyday vitality."],
    ],
    standards: "HOW WE CURATE",
    standardCards: [
      ["Efficacy", "Formulation, actives, technology and available evidence."],
      [
        "Safety",
        "INCI, irritation potential, use limitations and responsible claims.",
      ],
      [
        "Real value",
        "Quality, usability and value for money — independent of partner relationships.",
      ],
    ],
    brands: "CURATED BRANDS",
    brandSub:
      "Brands selected for innovation, quality and meaningful added value.",
    magTitle: "MAGAZINE & GUIDES",
    magCards: [
      ["How common are menopausal hot flashes?","A September 2026 meta-analysis maps the global prevalence of menopausal vasomotor symptoms."],
      ["After the exosome hype: quality control","A fresh review asks why source, characterisation and standardisation matter more than the fashionable keyword itself."],
      ["At-home beauty devices: where is the evidence strongest?","A 2026 GRADE-based review distinguishes laser, LED, RF and other technologies by evidence level."],
    ],
    discover: "DISCOVER",
    explore: "EXPLORE",
    editorial: "EDITORIAL",
    readGuide: "READ GUIDE",
    footer: "Beauty. Technology. Wellness.",
    disclaimer:
      "Some links may be affiliate links. Purchases take place on partner websites; curation remains independent.",
  },
  de: {
    nav: [
      ["KOSMETISCHE INHALTSSTOFFE", "ingredients"],
      ["BEAUTY TECH", "beauty-tech-guide"],
      ["WELLNESS", "wellness"],
      ["LONGEVITY", "longevity"],
      ["LÖSUNGEN", "solutions"],
      ["PRODUKTE", "products"],
      ["BEAUTY FINDER", "beauty-finder"],
      ["OLYLIFE", "olylife"],
      ["NU SKIN", "nuskin"],
      ["ÄTHERISCHE ÖLE", "doterra"],
      ["MAGAZIN", "magazine"],
      ["ANGEBOTE", "promotions"],
    ],
    eyebrow: "BEAUTY • TECHNOLOGIE • WELLNESS",
    title: "Eine neue Dimension der Schönheit",
    sub: "Hautpflege, innovative Technologie und Wellness – von innen und außen.",
    cta: "Auswahl entdecken",
    finderCta: "BEAUTY FINDER TESTEN",
    solutionsTitle: "Lösungen",
    choose: "WAS BRAUCHST DU?",
    needs: [
      "Falten & Festigkeit",
      "Feuchtigkeit",
      "Barriere & Sensibilität",
      "Pigmentierung",
      "Poren",
      "Unreine Haut",
      "Haar & Kopfhaut",
      "Energie & Vitalität",
    ],
    pillars: [
      [
        "BEAUTY",
        "Bewusste Hautpflege",
        "Wirkstoffe, Formulierungen und gezielte Lösungen für unterschiedliche Hautbedürfnisse.",
      ],
      [
        "BEAUTY TECH",
        "Technologie für zu Hause",
        "RF (Radiofrequenz), LED, Laser, Mikrostrom und weitere innovative Beauty-Technologien für zu Hause.",
      ],
      [
        "WELLNESS",
        "Innere Balance",
        "Vitamine, Nahrungsergänzungsmittel und Wellness-Lösungen zur Unterstützung der täglichen Vitalität.",
      ],
    ],
    hairTitle: "Haar & Kopfhaut",
    hairText:
      "Gezielte Haar- und Kopfhautpflege mit sorgfältig ausgewählten Formulierungen und Technologien.",
    routines: "KURATIERTE ROUTINEN",
    routineSub:
      "Aufeinander abgestimmte Lösungen von Hautpflege über Beauty-Technologie bis Wellness.",
    routineCards: [
      [
        "GLOW-ROUTINE",
        "Ausstrahlung, Feuchtigkeit und ein ebenmäßigeres Hautbild.",
      ],
      [
        "AGE-WELL-ROUTINE",
        "Retinoide, Peptide und gezielte Beauty-Technologie.",
      ],
      [
        "BARRIERE-RESET",
        "Sanfte, barrierestärkende Routine für sensible Phasen.",
      ],
      ["ENERGIE-RESET", "Wellness-Auswahl für tägliche Vitalität."],
    ],
    standards: "WIE WIR AUSWÄHLEN",
    standardCards: [
      [
        "Wirksamkeit",
        "Formulierung, Wirkstoffe, Technologie und verfügbare Evidenz.",
      ],
      [
        "Sicherheit",
        "INCI, Reizpotenzial, Anwendungsgrenzen und verantwortungsvolle Aussagen.",
      ],
      [
        "Echter Wert",
        "Qualität, Anwendbarkeit und Preis-Leistungs-Verhältnis — unabhängig von Partnerbeziehungen.",
      ],
    ],
    brands: "KURATIERTE MARKEN",
    brandSub:
      "Ausgewählte Marken mit Fokus auf Innovation, Qualität und echten Mehrwert.",
    magTitle: "MAGAZIN & GUIDES",
    magCards: [
      ["Wie häufig sind Hitzewallungen in den Wechseljahren?","Eine Metaanalyse vom September 2026 untersucht die globale Häufigkeit menopausaler vasomotorischer Symptome."],
      ["Nach dem Exosomen-Hype: Qualitätskontrolle","Ein aktueller Review zeigt, warum Quelle, Charakterisierung und Standardisierung wichtiger sind als das Trendwort allein."],
      ["Home-Beauty-Geräte: Wo ist die Evidenz am stärksten?","Ein GRADE-basierter Review von 2026 unterscheidet Laser, LED, RF und weitere Technologien nach Evidenzniveau."],
    ],
    discover: "ENTDECKEN",
    explore: "ANSEHEN",
    editorial: "REDAKTION",
    readGuide: "GUIDE ÖFFNEN",
    footer: "Beauty. Technology. Wellness.",
    disclaimer:
      "Einige Links können Partnerlinks sein. Der Kauf erfolgt auf Partnerseiten; die Auswahl bleibt unabhängig.",
  },
};

const brands = {
  hu: [
    ["Nu Skin", "MÁR ELÉRHETŐ", "Beauty tech + bőrápolás + wellness"],
    ["OlyLife", "BEMUTATÓ", "Wellness- és beauty készülékek"],
    ["doTERRA", "MÁR ELÉRHETŐ", "Illóolajok + aromás wellness"],
    ["HubisLab", "VÁLOGATOTT", "Professzionális K-beauty"],
    ["Biodance", "VÁLOGATOTT", "K-beauty + PDRN"],
    ["Aestura", "VÁLOGATOTT", "Barrier-ápolás"],
    ["NIRA", "VÁLOGATOTT", "Otthoni lézertechnológia"],
    ["CurrentBody", "VÁLOGATOTT", "LED + beauty tech"],
    ["Medicube", "VÁLOGATOTT", "K-beauty + készülékek"],
    ["IOPE", "VÁLOGATOTT", "Koreai kutatásalapú bőrápolás"],
    ["Sulwhasoo", "VÁLOGATOTT", "Prémium koreai bőrápolás"],
    ["Genabelle", "VÁLOGATOTT", "Klinikai hátterű PDRN bőrápolás"],
  ],
  en: [
    ["Nu Skin", "AVAILABLE NOW", "Beauty tech + skincare + wellness"],
    ["OlyLife", "PREVIEW", "Wellness and beauty devices"],
    ["doTERRA", "AVAILABLE NOW", "Essential oils + aromatic wellness"],
    ["HubisLab", "CURATED", "Professional K-beauty"],
    ["Biodance", "CURATED", "K-beauty + PDRN"],
    ["Aestura", "CURATED", "Barrier care"],
    ["NIRA", "CURATED", "At-home laser"],
    ["CurrentBody", "CURATED", "LED + beauty tech"],
    ["Medicube", "CURATED", "K-beauty + devices"],
    ["IOPE", "CURATED", "Korean R&D skincare"],
    ["Sulwhasoo", "CURATED", "Premium Korean skincare"],
    ["Genabelle", "CURATED", "Clinic-born PDRN skincare"],
  ],
  de: [
    ["Nu Skin", "JETZT VERFÜGBAR", "Beauty Tech + Hautpflege + Wellness"],
    ["OlyLife", "VORSCHAU", "Wellness- und Beauty-Geräte"],
    ["doTERRA", "JETZT VERFÜGBAR", "Ätherische Öle + aromatisches Wellness"],
    ["HubisLab", "AUSGEWÄHLT", "Professionelle K-Beauty"],
    ["Biodance", "AUSGEWÄHLT", "K-Beauty + PDRN"],
    ["Aestura", "AUSGEWÄHLT", "Barrierpflege"],
    ["NIRA", "AUSGEWÄHLT", "Laser für zu Hause"],
    ["CurrentBody", "AUSGEWÄHLT", "LED + Beauty Tech"],
    ["Medicube", "AUSGEWÄHLT", "K-Beauty + Geräte"],
    ["IOPE", "AUSGEWÄHLT", "Koreanische R&D-Hautpflege"],
    ["Sulwhasoo", "AUSGEWÄHLT", "Premium-Hautpflege aus Korea"],
    ["Genabelle", "AUSGEWÄHLT", "Klinisch inspirierte PDRN-Hautpflege"],
  ],
};

const needTargets = [
  "routines",
  "routines",
  "routines",
  "routines",
  "routines",
  "routines",
  "hair",
  "wellness",
];
const legalTypes = [
  "imprint",
  "privacy",
  "cookies",
  "terms",
  "affiliate",
  "health",
];
function currentLegal() {
  const h = window.location.hash.replace("#", "");
  return h.startsWith("legal-") ? h.slice(6) : null;
}
function currentPage() {
  const h = window.location.hash.replace("#", "").split("/")[0];
  if (
    [
      "solutions",
      "longevity",
      "wellness",
      "wellness-women",
      "wellness-menopause",
      "wellness-healthy-aging",
      "beauty-tech-guide",
      "ingredients",
      "products",
      "beauty-finder",
      "nuskin",
      "olylife",
      "doterra",
      "magazine",
      "promotions",
      "product-medicube-pdrn",
    ].includes(h)
  )
    return h;
  if (h.startsWith("product-")) return h;
  return null;
}
const seoCopy={
  hu:{
    home:["Beauty by Ildy — Beauty, Technology & Wellness","Válogatott bőrápolás, beauty tech, wellness, longevity és bizonyítékokra épülő útmutatók."],
    solutions:["Megoldások | Beauty by Ildy","Célzott szépség-, beauty tech- és wellness megoldások bőrre, hajra és jóllétre."],
    ingredients:["Kozmetikai összetevők | Beauty by Ildy","Retinol, PDRN, ceramidok, peptidek és más kozmetikai összetevők érthetően, bizonyítékokra építve."],
    "beauty-tech-guide":["Beauty Tech útmutató | Beauty by Ildy","RF, LED, lézer, mikroáram és más otthoni beauty technológiák előnyei, korlátai és biztonsági szempontjai."],
    wellness:["Wellness & női jóllét | Beauty by Ildy","Wellness, menopauza, healthy aging, mikrotápanyagok és mindennapi jóllét túlzó ígéretek nélkül."],
    longevity:["Longevity | Beauty by Ildy","Longevity, skin longevity és healthy aging témák tudományos háttérrel és reális értelmezéssel."],
    products:["Válogatott termékek | Beauty by Ildy","Gondosan válogatott bőrápolási, hajápolási és beauty termékek formula- és evidenciaszemlélettel."],
    "beauty-finder":["Beauty Útvonal | Beauty by Ildy","Személyre szabott Beauty Útvonal bőrápolási, hajápolási és beauty tech lehetőségek áttekintéséhez."],
    olylife:["OlyLife készülékek | Beauty by Ildy","Az OlyLife wellness- és szépségápolási készülékeinek bemutatása."],
    nuskin:["Nu Skin válogatás | Beauty by Ildy","Beauty by Ildy Nu Skin és Pharmanex válogatás közvetlen hivatalos My Site vásárlási útvonalakkal."],
    doterra:["Illóolajok & aromás wellness | Beauty by Ildy","Illóolajok, aromás wellness és otthoni rituálék független szerkesztői válogatásban, hivatalos partneri vásárlási útvonallal."],
    magazine:["Beauty Magazin | Beauty by Ildy","Friss beauty, beauty tech, menopauza és longevity kutatások értelmezve, forrásokkal."]
  },
  en:{
    home:["Beauty by Ildy — Beauty, Technology & Wellness","Curated skincare, beauty tech, wellness, longevity and evidence-led beauty guidance."],
    ingredients:["Cosmetic Ingredients | Beauty by Ildy","Retinol, PDRN, ceramides, peptides and other cosmetic ingredients explained with an evidence-led approach."],
    "beauty-tech-guide":["Beauty Tech Guide | Beauty by Ildy","RF, LED, laser, microcurrent and other at-home beauty technologies: benefits, limits and safety considerations."],
    wellness:["Wellness & Women's Wellbeing | Beauty by Ildy","Wellness, menopause, healthy aging, micronutrients and everyday wellbeing without exaggerated promises."],
    longevity:["Longevity | Beauty by Ildy","Longevity, skin longevity and healthy aging with scientific context and realistic interpretation."],
    products:["Curated Products | Beauty by Ildy","Curated skincare, haircare and beauty products reviewed through formulation and evidence."],
    "beauty-finder":["Beauty Finder | Beauty by Ildy","A personalised Beauty Finder for organising relevant skincare, haircare and beauty-tech options."],
    olylife:["OlyLife Devices | Beauty by Ildy","OlyLife wellness and beauty device collection."],
    nuskin:["Nu Skin Edit | Beauty by Ildy","Beauty by Ildy Nu Skin and Pharmanex edit with direct official My Site purchase routes."],
    doterra:["Essential Oils & Aromatic Wellness | Beauty by Ildy","An independent editorial edit of essential oils, aromatic wellness and at-home rituals with an official partner purchase route."],
    magazine:["Beauty Magazine | Beauty by Ildy","Fresh beauty, beauty-tech, menopause and longevity research interpreted with sources."]
  },
  de:{
    home:["Beauty by Ildy — Beauty, Technology & Wellness","Kuratierte Hautpflege, Beauty Tech, Wellness, Longevity und evidenzbasierte Beauty-Guides."],
    solutions:["Lösungen | Beauty by Ildy","Gezielte Beauty-, Beauty-Tech- und Wellness-Lösungen für Haut, Haar und Wohlbefinden."],
    ingredients:["Kosmetische Inhaltsstoffe | Beauty by Ildy","Retinol, PDRN, Ceramide, Peptide und weitere kosmetische Inhaltsstoffe verständlich und evidenzbasiert erklärt."],
    "beauty-tech-guide":["Beauty-Tech-Guide | Beauty by Ildy","RF, LED, Laser, Mikrostrom und weitere Home-Beauty-Technologien: Nutzen, Grenzen und Sicherheit."],
    wellness:["Wellness & Wohlbefinden von Frauen | Beauty by Ildy","Wellness, Menopause, Healthy Aging, Mikronährstoffe und tägliches Wohlbefinden ohne übertriebene Versprechen."],
    longevity:["Longevity | Beauty by Ildy","Longevity, Skin Longevity und Healthy Aging mit wissenschaftlichem Kontext und realistischer Einordnung."],
    products:["Ausgewählte Produkte | Beauty by Ildy","Kuratierte Hautpflege-, Haarpflege- und Beauty-Produkte mit Fokus auf Formulierung und Evidenz."],
    "beauty-finder":["Beauty Finder | Beauty by Ildy","Ein personalisierter Beauty Finder zur Orientierung bei Hautpflege, Haarpflege und Beauty Tech."],
    olylife:["OlyLife Geräte | Beauty by Ildy","OlyLife Wellness- und Beauty-Geräte."],
    nuskin:["Nu Skin Auswahl | Beauty by Ildy","Beauty by Ildy Nu Skin und Pharmanex Auswahl mit direkten offiziellen My-Site-Kaufwegen."],
    doterra:["Ätherische Öle & aromatisches Wellness | Beauty by Ildy","Eine unabhängige redaktionelle Auswahl zu ätherischen Ölen, aromatischem Wellness und Ritualen für zu Hause mit offiziellem Partner-Kaufweg."],
    magazine:["Beauty Magazin | Beauty by Ildy","Aktuelle Beauty-, Beauty-Tech-, Menopause- und Longevity-Forschung eingeordnet und mit Quellen."]
  }
};

function App() {
  const [lang, setLang] = useState("hu");
  const [open, setOpen] = useState(false);
  const [legal, setLegal] = useState(currentLegal());
  const [page, setPage] = useState(currentPage());
  const t = copy[lang];
  const labels = legalLabels[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    const key=page&&page.startsWith("product-")?"products":(page||"home");
    const [title,description]=(seoCopy[lang]?.[key]||seoCopy[lang]?.home||seoCopy.hu.home);
    document.title=title;
    const setMeta=(selector,attr,value)=>{
      const node=document.querySelector(selector);
      if(node)node.setAttribute(attr,value);
    };
    setMeta('meta[name="description"]',"content",description);
    setMeta('meta[property="og:title"]',"content",title);
    setMeta('meta[property="og:description"]',"content",description);
    setMeta('meta[name="twitter:title"]',"content",title);
    setMeta('meta[name="twitter:description"]',"content",description);
  }, [lang,page]);
  useEffect(() => {
    const fn = () => {
      const nextLegal = currentLegal();
      const nextPage = currentPage();
      const hash = window.location.hash.replace("#", "");
      setLegal(nextLegal);
      setPage(nextPage);
      setOpen(false);
      if (nextLegal || hash === "top" || !hash) {
        window.scrollTo(0, 0);
        return;
      }
      const subTarget = nextPage && hash.includes("/") ? hash.split("/").slice(1).join("/") : null;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const targetId = subTarget || hash;
          const target = document.getElementById(targetId);
          if (target) target.scrollIntoView({ block: "start" });
          else if (nextPage) window.scrollTo(0, 0);
        }),
      );
    };
    window.addEventListener("hashchange", fn);
    fn();
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  let content;
  if (legal) content = <LegalPage lang={lang} type={legal} />;
  else if (page === "solutions") content = (
    <main id="solutionsPage" className="solutionsPage">
      <h1 className="visuallyHidden">{t.solutionsTitle}</h1>
      <SolutionsVisualNav lang={lang} />
      <section className="needs">
        <p>{t.choose}</p>
        <div>
          {t.needs.map((n, i) => (
            <a className="needLink" href={`#solutions/${needTargets[i]}`} key={n}>{n}</a>
          ))}
        </div>
      </section>
      <section className="pillars">
        <article id="beauty">
          <p className="label">{t.pillars[0][0]}</p>
          <h2>{t.pillars[0][1]}</h2>
          <p>{t.pillars[0][2]}</p>
          <a href="#ingredients">{t.discover}<ArrowRight size={15} /></a>
        </article>
        <article id="tech">
          <p className="label">{t.pillars[1][0]}</p>
          <h2>{t.pillars[1][1]}</h2>
          <p>{t.pillars[1][2]}</p>
          <a href="#beauty-tech-guide">{t.discover}<ArrowRight size={15} /></a>
        </article>
        <article id="wellness">
          <p className="label">{t.pillars[2][0]}</p>
          <h2>{t.pillars[2][1]}</h2>
          <p>{t.pillars[2][2]}</p>
          <a href="#wellness">{t.discover}<ArrowRight size={15} /></a>
        </article>
      </section>
      <section id="hair" className="featureBand">
        <div><h2>{t.hairTitle}</h2><p>{t.hairText}</p><a href="#products/hair">{t.discover}<ArrowRight size={14} /></a></div>
      </section>
      <section id="routines" className="routines">
        <h2>{t.routines}</h2><p className="sectionIntro">{t.routineSub}</p>
        <div className="routineGrid">{t.routineCards.map((r)=><article key={r[0]}><h3>{r[0]}</h3><p>{r[1]}</p><a href="#products">{t.explore}<ArrowRight size={14}/></a></article>)}</div>
      </section>
      <section className="standards">
        <h2>{t.standards}</h2>
        <div className="standardGrid">{t.standardCards.map((s)=><article key={s[0]}><h3>{s[0]}</h3><p>{s[1]}</p></article>)}</div>
      </section>
      <section id="brands" className="brands">
        <h2>{t.brands}</h2><p className="brandIntro">{t.brandSub}</p>
        <div className="brandGrid">
          {brands[lang].map((b)=>{
            const target=b[0]==="Nu Skin"?"#nuskin":b[0]==="OlyLife"?"#olylife":b[0]==="doTERRA"?"#doterra":null;
            const card=<><strong>{b[0]}</strong><small>{b[1]}</small><em>{b[2]}</em></>;
            return target?<a className="brandCardLink" href={target} key={b[0]}>{card}</a>:<div key={b[0]}>{card}</div>;
          })}
        </div>
      </section>
    </main>
  );
  else if (page === "longevity") content = <LongevityPage lang={lang} />;
  else if (page === "wellness") content = <WellnessPage lang={lang} />;
  else if (page === "wellness-women") content = <WellnessPage lang={lang} topic="women" />;
  else if (page === "wellness-menopause") content = <WellnessPage lang={lang} topic="menopause" />;
  else if (page === "wellness-healthy-aging") content = <WellnessPage lang={lang} topic="healthy-aging" />;
  else if (page === "beauty-tech-guide")
    content = <BeautyTechPage lang={lang} />;
  else if (page === "ingredients") content = <IngredientsPage lang={lang} />;
  else if (page === "products") content = <ProductsPage lang={lang} />;
  else if (page === "beauty-finder") content = <BeautyFinder lang={lang} />;
  else if (page === "nuskin") content = <NuSkinPage lang={lang} />;
  else if (page === "olylife") content = <OlyLifePage lang={lang} />;
  else if (page === "doterra") content = <DoterraPage lang={lang} />;
  else if (page === "magazine") content = <MagazinePage lang={lang} />;
  else if (page === "promotions") content = <Promotions lang={lang} />;
  else if (page === "product-medicube-pdrn")
    content = <MedicubePdrnProduct lang={lang} />;
  else if (page && page.startsWith("product-"))
    content = <ProductDetail lang={lang} slug={page.slice(8)} />;
  else
    content = (
      <main id="top">
        <section className="hero homeVideoHero">
          <video className="homeHeroVideo" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
            <source src="/redhair-hero.mp4" type="video/mp4" />
          </video>
          <div className="homeHeroVideoShade"></div>
          <div className="heroContent">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1><span className="heroTitleDesktop">{t.title}</span><span className="heroTitleMobile">{t.title.split(" / ").map((part,i)=><span key={i}>{part}</span>)}</span></h1>
            <p className="lead">{t.sub}</p>
            {t.kbeautyOffer && (
              <p className="heroOffer">
                <small>{t.kbeautyOffer.label}</small>
                <span>
                  {t.kbeautyOffer.before}
                  <a href={t.kbeautyOffer.url} target="_blank" rel="noopener noreferrer nofollow sponsored">{t.kbeautyOffer.shop}</a>
                  {t.kbeautyOffer.after} <strong>{t.kbeautyOffer.code}</strong>
                </span>
              </p>
            )}
            <nav className="heroTopicNav" aria-label="Fő témák">
              {t.nav.map(([label,target]) => (
                <a key={target} href={`#${target}`}>{label}</a>
              ))}
            </nav>
            <div className="heroActions">
              <a className="primary" href="#products">
                {t.cta}
                <ArrowRight size={17} />
              </a>
              <a className="primary finderHeroCta" href="#beauty-finder">
                {t.finderCta}
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <Promotions lang={lang} compact />
        <section id="magazine" className="magazine">
          <h2>{t.magTitle}</h2>
          <div className="magGrid">
            {t.magCards.map((m, i) => (
              <article key={m[0]}>
                <small>{t.editorial}</small>
                <h3>{m[0]}</h3>
                <p>{m[1]}</p>
                <a
                  href="#magazine"
                >
                  {t.readGuide}
                  <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    );
  return (
    <>
      <header className="topbar">
        <a className="logo" href="#top">
          <span>BEAUTY BY ILDY</span>
          <small>BEAUTY. TECHNOLOGY. WELLNESS.</small>
        </a>
        <nav>
          {t.nav.map((n) => (
            <a key={n[0]} href={`#${n[1]}`} onClick={() => setOpen(false)}>
              {n[0]}
            </a>
          ))}
        </nav>
        <div className="langs">
          {["hu", "en", "de"].map((l) => (
            <button
              key={l}
              className={lang === l ? "active" : ""}
              onClick={() => setLang(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="menuBtn"
          onClick={() => setOpen(!open)}
          aria-label={open ? (lang==="hu"?"Menü bezárása":lang==="de"?"Menü schließen":"Close menu") : (lang==="hu"?"Menü megnyitása":lang==="de"?"Menü öffnen":"Open menu")}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <div className="mobileMenu">
          {t.nav.map((n) => (
            <a key={n[0]} href={`#${n[1]}`} onClick={() => setOpen(false)}>
              {n[0]}
            </a>
          ))}
          <div className="mobileLangs">
            {["hu", "en", "de"].map((l) => (
              <button
                key={l}
                className={lang === l ? "active" : ""}
                onClick={() => { setLang(l); setOpen(false); }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      )}
      {content}
      <footer>
        <div>
          <a className="logo inverse" href="#top">
            <span>BEAUTY BY ILDY</span>
            <small>{t.footer}</small>
          </a>
          <div className="footerLangs">
            {["hu", "en", "de"].map((l, i) => (
              <React.Fragment key={l}>
                <button
                  className={lang === l ? "active" : ""}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
                {i < 2 && <span className="footerLangSep">•</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div className="legalLinks">
          {legalTypes.map((x) => (
            <a key={x} href={`#legal-${x}`}>
              {labels[x]}
            </a>
          ))}
        </div>
        <div className="footerContact">
          <a href="mailto:beauty@beautybyildy.com">beauty@beautybyildy.com</a>
        </div>
        <p className="fineprint">{t.disclaimer}</p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
