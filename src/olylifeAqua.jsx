import React, { useEffect, useRef } from "react";

// 2027 launch reels in the Aqua Splash colour. The reels' own text is Hungarian, so they are shown on the Hungarian pages only.
export const AQUA_REELS = {
  "galaxy-g1-max": {
    src: "/media/olylife/olylife-galaxy-aqua-2027.mp4", poster: "/media/olylife/olylife-galaxy-aqua-2027-poster.jpg",
    title: "Galaxy G1-MAX", sub: "2027 újdonsága · szemmasszírozó",
    text: "Melegítés és hűtés, légpárnás és vibrációs masszázs, 7,8 Hz-es PEMF, valamint esti, reggeli és meditációs programok egyetlen eszközben.",
    date: "Rendelhető 2027. január 1-től.",
  },
  "sw-max": {
    src: "/media/olylife/olylife-swmax-aqua-2027.mp4", poster: "/media/olylife/olylife-swmax-aqua-2027-poster.jpg",
    title: "SW-MAX", sub: "2027 újdonsága · intelligens vízrendszer",
    text: "Víztisztítás, ásványianyag-dúsítás, hidrogénben gazdag víz, azonnali melegítés és intelligens, appos adagolás egyetlen készülékben.",
    date: "Rendelhető 2027. március 1-től.",
  },
};
export function OlyAquaReel({ slug = "galaxy-g1-max", withLink = true, flip = false }) {
  const r = AQUA_REELS[slug];
  const ref = useRef(null);
  // muted must be set on the element itself for mobile autoplay; start it explicitly after mount
  useEffect(() => { const v = ref.current; if (!v) return; v.muted = true; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); }, []);
  if (!r) return null;
  const id = "olyAquaTitle-" + slug;
  return <section className={"olyAqua" + (flip ? " olyAquaFlip" : "")} aria-labelledby={id}>
    <figure className="olyAquaVideo"><video ref={ref} controls autoPlay muted loop playsInline preload="metadata" poster={r.poster} aria-label={"Videó: OlyLife " + r.title + " – Aqua Splash, 2027"}><source src={r.src} type="video/mp4" /></video><figcaption>A hang bekapcsolásához koppints a hangszóró ikonra.</figcaption></figure>
    <div className="olyAquaText"><p className="olyAquaKicker">2027 SZÍNE · AQUA SPLASH</p><h2 id={id}>{r.title}</h2><p className="olyAquaSub">{r.sub}</p><p>{r.text}</p><p className="olyAquaDate">{r.date}</p>{withLink && <a className="olyAquaBtn" href={"#olylife/" + slug}>Részletek és ár</a>}</div>
  </section>;
}
