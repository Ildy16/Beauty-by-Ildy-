import React from "react";
import "./kbeautyOffer.css";

// Korean skincare discount code at The Box and Beauty (Hungarian shop only).
// One source for the homepage hero and the Products page hero.
const offer = {
  hu: {
    label: "KOREAI BŐRÁPOLÁS · 5% KEDVEZMÉNY",
    before: "Rendelj a ",
    shop: "The Box and Beauty",
    after: " oldalán, és fizetés előtt írd be a kódot:",
    code: "Beautyby5",
  },
};
const shopUrl = "https://theboxandbeauty.hu/";

export function KbeautyOffer({ lang }) {
  const o = offer[lang];
  if (!o) return null;
  return (
    <p className="heroOffer">
      <small>{o.label}</small>
      <span>
        {o.before}
        <a href={shopUrl} target="_blank" rel="noopener noreferrer nofollow sponsored">{o.shop}</a>
        {o.after} <strong>{o.code}</strong>
      </span>
    </p>
  );
}
