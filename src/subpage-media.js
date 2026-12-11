/* Media registry for rebuilt pages. Do not replace approved homepage media.
   Empty video values intentionally preserve the existing image fallback until
   user-supplied photos have been cleared and assembled into licensed videos. */
export const subpageMedia = Object.freeze({
  beautytech: { video: null, poster: null, status: "awaiting-photos" },
  wellness: { video: null, poster: null, status: "awaiting-photos" },
  longevity: { video: null, poster: null, status: "awaiting-photos" },
  // Current video is hosted on the Lovable CDN; replace before detaching Lovable.
  ingredients: { video: "https://d2ol7oe51mr4n9.cloudfront.net/user_3IAvy8LbGnFWbZ9I7IYXDS4wsOc/371a20fb-4453-4d2f-8256-952842b2db99.mp4", poster: null, status: "current-lovable-cdn" },
  products: { video: "/media/products/products-hero.mp4", poster: "/media/products/products-hero-poster.jpg", videoMobile: "/media/products/products-hero-mobile.mp4", posterMobile: "/media/products/products-hero-mobile-poster.jpg", status: "partner-product-photos" },
  beautyFinder: { video: "/media/finder/finder-hero.mp4", poster: "/media/finder/finder-hero-poster.jpg", videoMobile: "/media/finder/finder-hero-mobile.mp4", posterMobile: "/media/finder/finder-hero-mobile-poster.jpg", status: "partner-product-photos" },
  nuskin: { video: "/media/nuskin/nuskin-hero.mp4", poster: "/media/nuskin/nuskin-hero-poster.jpg", videoMobile: "/media/nuskin/nuskin-hero-mobile.mp4", posterMobile: "/media/nuskin/nuskin-hero-mobile-poster.jpg", status: "official-nuskin-product-photos" },
  doterra: { video: "/media/doterra/doterra-hero.mp4", poster: "/media/doterra/doterra-hero-poster.jpg", status: "user-supplied-video" },
  magazine: { video: "/media/olylife/olylife-tech-hero.mp4", poster: "/media/olylife/olylife-tech-hero-poster.jpg", status: "user-supplied-video" }
});
