// Product photos for the curated Korean products (official brand stores or
// The Box and Beauty product pages), stored locally in public/media/products/items.
// "<slug>-card.webp" is the 16:10 card image, "<slug>.webp" the square one.
const SLUGS = new Set([
  "hubislab-eternal",
  "medicube-pdrn",
  "iope-xmd-stem-iii",
  "iope-retinol-rx-2",
  "aestura-atobarrier365-cream",
  "aestura-hydro-soothing-cream",
  "aestura-cera-ha-serum",
  "biodance-caviar-pdrn-capsule-cream",
  "biodance-caviar-pdrn-bubble-booster",
  "biodance-caviar-pdrn-toner-pad",
  "biodance-caviar-pdrn-eye-patch",
  "sulwhasoo-ginseng-cream",
  "sulwhasoo-ginseng-serum",
  "genabelle-pdrn-cream",
  "genabelle-pdrn-hyper-boost",
  "axis-y-triple-pdrn",
  "axis-y-panthenol-10",
  "axis-y-dark-spot",
  "skin1004-centella-ampoule",
  "skin1004-probio-cica",
  "anua-pdrn-ha-serum",
  "haruharu-rose-pdrn",
  "haruharu-nad-mist",
  "medipeel-phyto-ex-pdrn-eye",
  "thesaem-aloe-99",
  "nature-republic-argan-hair",
  "floland-eyelash-serum",
  "labo-h-scalp-strengthening",
  "mise-en-scene-perfect-serum",
  "abib-pdrn-retinal-eye-patch",
]);

export const productCardImage = (slug) => (SLUGS.has(slug) ? `/media/products/items/${slug}-card.webp` : null);
export const productImage = (slug) => (SLUGS.has(slug) ? `/media/products/items/${slug}.webp` : null);
