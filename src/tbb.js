// The Box and Beauty (theboxandbeauty.hu) affiliate partner data.
// The partner gives a discount code only (no tracking link), so every route
// shows the code next to the link. All URLs were checked on the live shop.

export const TBB_CODE = "Beautyby5";
export const TBB_HOME = "https://theboxandbeauty.hu/";
export const TBB_REL = "sponsored noopener noreferrer nofollow";

export const tbbSearchUrl = (term) =>
  "https://theboxandbeauty.hu/shop_search.php?search=" + encodeURIComponent(term.trim());

const B = (name, slug) => ({ name, url: "https://theboxandbeauty.hu/" + slug });

// Highlighted brands (HUBISLAB first, as requested).
export const tbbFeaturedBrands = [
  B("HUBISLAB", "HUBISLAB"),
  B("ANUA", "anua"),
  B("BEAUTY OF JOSEON", "beauty-of-joseon"),
  B("COSRX", "cosrx"),
  B("SKIN1004", "skin1004"),
  B("MEDICUBE", "medicube"),
  B("MEDI-PEEL", "medi-peel"),
  B("ROUND LAB", "round-lab"),
  B("TERRAZEN", "terrazen"),
  B("COSCELL", "COSCELL"),
  B("JIGOTT", "jigott"),
  B("IPSE PREMIUM", "IPSE-PREMIUM"),
  B("BIODANCE", "biodance"),
  B("NUMBUZIN", "numbuzin"),
  B("PYUNKANG YUL", "pyunkang-yul"),
  B("MIZON", "MIZON"),
];

// Every brand listed on theboxandbeauty.hu/Markak (A–Z).
export const tbbAllBrands = [
  B("ALPHA OPTRON", "alpha-optron"), B("AMILL", "amill"), B("ANACIS", "anacis"), B("ANUA", "anua"),
  B("AROCELL", "AROCELL"), B("ARODA", "ARODA"), B("AXIS-Y", "axis-y"), B("BEAUTY OF JOSEON", "beauty-of-joseon"),
  B("BERGAMO", "bergamo"), B("BERRISOM", "berrisom"), B("BIODANCE", "biodance"), B("COSCELL", "COSCELL"),
  B("COSRX", "cosrx"), B("DERMATO COSMETOLOGY", "dermato-cosmetology"), B("DODODOTS", "dododots"),
  B("DR. GRAFT", "dr-graft"), B("ELLE LHOTSE", "elle-lhotse"), B("EYENLIP", "eyenlip"), B("FARMSTAY", "FARMSTAY"),
  B("FLOLAND", "floland"), B("G9SKIN", "g9skin"), B("GESKE", "geske"), B("HEALSLAB", "HEALSLAB"),
  B("HIDEHERE", "hidehere"), B("HUBISLAB", "HUBISLAB"), B("IPSE PREMIUM", "IPSE-PREMIUM"), B("IT'S SKIN", "its-skin"),
  B("JIGOTT", "jigott"), B("KUNDAL", "KUNDAL"), B("LACTOMORE", "lactomore"), B("LIVAURA RETINOL", "retinol"),
  B("LOABLANC", "loablanc"), B("MAXCLINIC", "maxclinic"), B("MEDI-PEEL", "medi-peel"), B("MEDICUBE", "medicube"),
  B("MIDHA", "MIDHA"), B("MISSHA", "missha-marka"), B("MIZON", "MIZON"), B("MOODMATCHER", "moodmatcher"),
  B("MY DERMATOLOGIST'S VACATION", "my-dermatologists-vacation"), B("NAEXY", "naexy"),
  B("NATURE REPUBLIC", "NATURE-REPUBLIC"), B("NUGGELA & SULÉ", "nuggela-sule"), B("NUMBUZIN", "numbuzin"),
  B("OTTIE", "ottie"), B("PERCENT SCIENCE", "percent-science"), B("PETITFÉE", "petitfee"), B("PURITO", "purito"),
  B("PYUNKANG YUL", "pyunkang-yul"), B("QURET", "quret"), B("ROUND LAB", "round-lab"), B("SALTRAIN", "saltrain"),
  B("SKIN1004", "skin1004"), B("SKINFOOD", "SKINFOOD"), B("SKINUA", "skinua"), B("SOQU", "soqu"),
  B("STALEKS", "staleks"), B("TERRAZEN", "terrazen"), B("THE SAEM", "the-saem"), B("TIARA GOLD", "tiara-gold"),
  B("TOCOBO", "tocobo"), B("VEGREEN", "vegreen"), B("VELLA", "vella"), B("WOOSHIN LABOTTACH", "wooshin-labottach"),
  B("YELLOHANA", "yellohana"), B("YEZIHU", "yezihu"),
];

// Winter skincare categories (no sunscreen for now).
export const tbbCategories = [
  { key: "serums", url: "https://theboxandbeauty.hu/beauty-arcapolas-szerumok-ampullak" },
  { key: "creams", url: "https://theboxandbeauty.hu/beauty-arcapolas-arckremek-hidratalok" },
  { key: "night", url: "https://theboxandbeauty.hu/ejszakai-kremek" },
  { key: "masks", url: "https://theboxandbeauty.hu/beauty-arcapolas-arcmaszkok" },
  { key: "essences", url: "https://theboxandbeauty.hu/beauty-arcapolas-esszenciak" },
  { key: "toners", url: "https://theboxandbeauty.hu/beauty-arcapolas-tonikok" },
  { key: "cleansers", url: "https://theboxandbeauty.hu/beauty-arcapolas-arctisztitok" },
];

// Beauty Route goal -> The Box and Beauty search word (Hungarian shop).
export const tbbGoalSearch = {
  lines: "ránctalanító",
  firmness: "feszesítő",
  hydration: "hidratáló",
  barrier: "barrier",
  pigmentation: "pigment",
  glow: "ragyogás",
  texture: "hámlasztó",
  eye: "szemkörnyék",
  soothing: "nyugtató",
  dry_hair: "száraz haj",
  smoothing: "hajápoló",
  shine: "hajolaj",
  scalp_care: "fejbőr",
};

// Curated products that The Box and Beauty sells (exact product pages).
export const tbbProductUrls = {
  "hubislab-eternal": "https://theboxandbeauty.hu/HUBISLAB-Premium-Active-Eternal-professzionalis",
  "medicube-pdrn": "https://theboxandbeauty.hu/MEDICUBE-PDRN-Pink-Hyaluronic-Moisturizing-Cream",
  "axis-y-panthenol-10": "https://theboxandbeauty.hu/AXIS-Y-Panthenol-10-Skin-Smoothing-Shield-Cream",
  "axis-y-dark-spot": "https://theboxandbeauty.hu/AXIS-Y-Dark-Spot-Correcting-Glow-Serum",
  "skin1004-centella-ampoule": "https://theboxandbeauty.hu/SKIN1004-Madagascar-Centella-Ampoule",
  "skin1004-probio-cica": "https://theboxandbeauty.hu/SKIN1004-Centella-Probio-Cica-Intensive-Ampoule",
  "medipeel-phyto-ex-pdrn-eye": "https://theboxandbeauty.hu/MEDI-PEEL-Phyto-Ex-PDRN-Lifting-Shot-Eye-Cream",
  "thesaem-aloe-99": "https://theboxandbeauty.hu/THE-SAEM-Jeju-Fresh-Aloe-bornyugtato-gel-99-Aloe-v",
  "floland-eyelash-serum": "https://theboxandbeauty.hu/FLOLAND-Nutrition-szempilla-taplalo-szerum",
};

export const tbbAllUrls = () => [
  TBB_HOME,
  ...tbbFeaturedBrands.map((b) => b.url),
  ...tbbAllBrands.map((b) => b.url),
  ...tbbCategories.map((c) => c.url),
  ...Object.values(tbbProductUrls),
  ...Object.values(tbbGoalSearch).map(tbbSearchUrl),
];
