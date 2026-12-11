import React, { useState } from "react";
import { ArrowRight, Check, Copy, Search } from "lucide-react";
import "./tbbShop.css";
import {
  TBB_CODE, TBB_HOME, TBB_REL, tbbSearchUrl, tbbFeaturedBrands, tbbAllBrands,
  tbbCategories, tbbGoalSearch,
} from "./tbb.js";

const L = {
  hu: {
    bannerTitle: "Vásárolj olcsóbban! 5% kedvezmény",
    bannerText: "Fizetés előtt mindenképp írd be a kódot:",
    copy: "Kód másolása",
    copied: "Kód kimásolva",
    eyebrow: "KOREAI BŐRÁPOLÁS · THE BOX AND BEAUTY",
    title: "Válogass a The Box and Beauty teljes kínálatából",
    lead: "A partnerünk, a The Box and Beauty több száz koreai bőrápolási terméket kínál. Keress rá bármelyikre, vagy indulj a márkák és kategóriák felől. A Beautyby5 kóddal minden vásárlásnál 5% kedvezményt kapsz.",
    steps: [
      "Válaszd ki a terméket a The Box and Beauty oldalán.",
      "A kosárban írd be a Beautyby5 kódot.",
      "Így 5%-kal olcsóbban vásárolsz.",
    ],
    searchLabel: "Keresés a The Box and Beauty kínálatában",
    searchPlaceholder: "Például: HUBISLAB, PDRN, hidratáló szérum…",
    searchButton: "Keresés",
    searchCode: "A kosárban ne felejtsd el beírni a kódot:",
    categoriesTitle: "Kategóriák",
    categories: {
      serums: "Szérumok és ampullák",
      creams: "Arckrémek és hidratálók",
      night: "Éjszakai krémek és alvómaszkok",
      masks: "Arcmaszkok",
      essences: "Esszenciák",
      toners: "Tonikok",
      cleansers: "Arctisztítók",
    },
    featuredTitle: "Kiemelt márkák",
    allTitle: "Az összes márka A–Z",
    allCode: "Bármelyik márkát választod, fizetés előtt írd be a kódot:",
    partner: "Partnerlinkek: a vásárlás a The Box and Beauty oldalán történik, a kedvezményt a kód adja.",
    buyTitle: "Kapható a The Box and Beauty oldalán",
    buyButton: "Megnézem a The Box and Beauty-n",
    buyCode: "5% kedvezmény a kóddal:",
    finderTitle: "Ezekre a célokra a The Box and Beauty-n is kereshetsz",
    finderLead: "Egy kattintással a céljaidnak megfelelő termékekhez jutsz a partnerünk oldalán.",
  },
  en: {
    bannerTitle: "Shop for less! 5% off",
    bannerText: "Be sure to enter the code before checkout:",
    copy: "Copy code",
    copied: "Code copied",
    eyebrow: "KOREAN SKINCARE · THE BOX AND BEAUTY",
    title: "Browse the full The Box and Beauty range",
    lead: "Our partner The Box and Beauty, a Hungarian online shop, offers hundreds of Korean skincare products. Search for any of them or start from brands and categories. The code Beautyby5 gives you 5% off every order.",
    steps: [
      "Choose your product on The Box and Beauty.",
      "Enter the code Beautyby5 in the basket.",
      "You save 5% on your order.",
    ],
    searchLabel: "Search The Box and Beauty",
    searchPlaceholder: "For example: HUBISLAB, PDRN, hydrating serum…",
    searchButton: "Search",
    searchCode: "Remember to enter the code in the basket:",
    categoriesTitle: "Categories",
    categories: {
      serums: "Serums and ampoules",
      creams: "Face creams and moisturisers",
      night: "Night creams and sleeping masks",
      masks: "Face masks",
      essences: "Essences",
      toners: "Toners",
      cleansers: "Cleansers",
    },
    featuredTitle: "Featured brands",
    allTitle: "All brands A–Z",
    allCode: "Whichever brand you choose, enter the code before checkout:",
    partner: "Partner links: purchases take place on The Box and Beauty (Hungarian-language shop); the code gives the discount.",
    buyTitle: "Available at The Box and Beauty",
    buyButton: "View at The Box and Beauty",
    buyCode: "5% off with the code:",
    finderTitle: "Search The Box and Beauty for these goals",
    finderLead: "One click takes you to matching products on our partner's shop (search words are in Hungarian).",
  },
  de: {
    bannerTitle: "Günstiger einkaufen! 5 % Rabatt",
    bannerText: "Gib den Code unbedingt vor dem Bezahlen ein:",
    copy: "Code kopieren",
    copied: "Code kopiert",
    eyebrow: "KOREANISCHE HAUTPFLEGE · THE BOX AND BEAUTY",
    title: "Das gesamte Sortiment von The Box and Beauty entdecken",
    lead: "Unser Partner The Box and Beauty, ein ungarischer Onlineshop, bietet Hunderte koreanische Hautpflegeprodukte. Suche nach einem beliebigen Produkt oder starte bei Marken und Kategorien. Mit dem Code Beautyby5 erhältst du 5 % Rabatt auf jede Bestellung.",
    steps: [
      "Wähle dein Produkt bei The Box and Beauty.",
      "Gib im Warenkorb den Code Beautyby5 ein.",
      "So sparst du 5 % bei deiner Bestellung.",
    ],
    searchLabel: "Bei The Box and Beauty suchen",
    searchPlaceholder: "Zum Beispiel: HUBISLAB, PDRN, Feuchtigkeitsserum…",
    searchButton: "Suchen",
    searchCode: "Vergiss nicht, den Code im Warenkorb einzugeben:",
    categoriesTitle: "Kategorien",
    categories: {
      serums: "Seren und Ampullen",
      creams: "Gesichtscremes und Feuchtigkeitspflege",
      night: "Nachtcremes und Sleeping Masks",
      masks: "Gesichtsmasken",
      essences: "Essenzen",
      toners: "Toner",
      cleansers: "Reinigung",
    },
    featuredTitle: "Ausgewählte Marken",
    allTitle: "Alle Marken A–Z",
    allCode: "Egal welche Marke du wählst, gib vor dem Bezahlen den Code ein:",
    partner: "Partnerlinks: Der Kauf erfolgt bei The Box and Beauty (ungarischsprachiger Shop); der Rabatt gilt mit dem Code.",
    buyTitle: "Erhältlich bei The Box and Beauty",
    buyButton: "Bei The Box and Beauty ansehen",
    buyCode: "5 % Rabatt mit dem Code:",
    finderTitle: "Für diese Ziele auch bei The Box and Beauty suchen",
    finderLead: "Ein Klick führt dich zu passenden Produkten im Shop unseres Partners (Suchbegriffe auf Ungarisch).",
  },
};

const tx = (lang) => L[lang] || L.hu;

function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  } catch {}
  return new Promise((resolve) => {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "absolute";
    el.style.left = "-9999px";
    document.body.appendChild(el);
    el.select();
    try { document.execCommand("copy"); } catch {}
    document.body.removeChild(el);
    resolve();
  });
}

export function TbbCode({ lang }) {
  const t = tx(lang);
  const [done, setDone] = useState(false);
  const onCopy = () => {
    Promise.resolve(copyText(TBB_CODE)).finally(() => {
      setDone(true);
      setTimeout(() => setDone(false), 2200);
    });
  };
  return (
    <span className="tbbCode">
      <strong>{TBB_CODE}</strong>
      <button type="button" onClick={onCopy} aria-live="polite">
        {done ? <Check size={13} /> : <Copy size={13} />}
        {done ? t.copied : t.copy}
      </button>
    </span>
  );
}

export function TbbCodeBanner({ lang }) {
  const t = tx(lang);
  return (
    <div className="tbbBanner">
      <div>
        <p className="tbbBannerTitle">{t.bannerTitle}</p>
        <p className="tbbBannerText">{t.bannerText}</p>
      </div>
      <TbbCode lang={lang} />
    </div>
  );
}

export function TbbShopSection({ lang }) {
  const t = tx(lang);
  const [q, setQ] = useState("");
  const onSubmit = (e) => {
    e.preventDefault();
    const url = q.trim() ? tbbSearchUrl(q) : TBB_HOME;
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <section className="tbbShop" id="the-box-and-beauty" aria-labelledby="tbb-title">
      <p className="tbbEyebrow">{t.eyebrow}</p>
      <h2 id="tbb-title">{t.title}</h2>
      <p className="tbbLead">{t.lead}</p>
      <TbbCodeBanner lang={lang} />
      <ol className="tbbSteps">
        {t.steps.map((s, i) => (
          <li key={i}><span>{i + 1}</span>{s}</li>
        ))}
      </ol>

      <form className="tbbSearch" role="search" onSubmit={onSubmit}>
        <label htmlFor="tbb-search">{t.searchLabel}</label>
        <div className="tbbSearchRow">
          <Search size={16} aria-hidden="true" />
          <input id="tbb-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder} />
          <button type="submit">{t.searchButton}<ArrowRight size={14} /></button>
        </div>
        <p className="tbbInlineCode">{t.searchCode} <strong>{TBB_CODE}</strong></p>
      </form>

      <h3 className="tbbSubTitle">{t.categoriesTitle}</h3>
      <div className="tbbCategories">
        {tbbCategories.map((c) => (
          <a key={c.key} href={c.url} target="_blank" rel={TBB_REL}>{t.categories[c.key]}<ArrowRight size={13} /></a>
        ))}
      </div>

      <h3 className="tbbSubTitle">{t.featuredTitle}</h3>
      <div className="tbbFeatured">
        {tbbFeaturedBrands.map((b) => (
          <a key={b.name} href={b.url} target="_blank" rel={TBB_REL} className={b.name === "HUBISLAB" ? "tbbHubis" : undefined}>
            <span>{b.name}</span><ArrowRight size={14} />
          </a>
        ))}
      </div>

      <h3 className="tbbSubTitle">{t.allTitle}</h3>
      <div className="tbbAllBrands">
        {tbbAllBrands.map((b) => (
          <a key={b.name} href={b.url} target="_blank" rel={TBB_REL}>{b.name}</a>
        ))}
      </div>
      <p className="tbbInlineCode tbbAllCode">{t.allCode} <strong>{TBB_CODE}</strong></p>
      <p className="tbbPartnerNote">{t.partner}</p>
    </section>
  );
}

// Purchase route for a single curated product (product page, Beauty Route).
export function TbbBuy({ lang, url, compact = false }) {
  const t = tx(lang);
  return (
    <div className={"tbbBuy" + (compact ? " compact" : "")}>
      {!compact && <p className="tbbBuyTitle">{t.buyTitle}</p>}
      <a href={url} target="_blank" rel={TBB_REL}>{t.buyButton}<ArrowRight size={14} /></a>
      <p className="tbbInlineCode">{t.buyCode} <strong>{TBB_CODE}</strong></p>
    </div>
  );
}

// Beauty Route: goal-based search buttons on the partner shop.
export function TbbFinderGoals({ lang, goals, labels }) {
  const t = tx(lang);
  const list = [...new Set(goals)].filter((g) => tbbGoalSearch[g]);
  if (!list.length) return null;
  return (
    <section className="tbbFinder">
      <h2>{t.finderTitle}</h2>
      <p>{t.finderLead}</p>
      <div className="tbbCategories">
        {list.map((g) => (
          <a key={g} href={tbbSearchUrl(tbbGoalSearch[g])} target="_blank" rel={TBB_REL}>
            {labels?.[g] || g}<ArrowRight size={13} />
          </a>
        ))}
      </div>
      <TbbCodeBanner lang={lang} />
    </section>
  );
}
